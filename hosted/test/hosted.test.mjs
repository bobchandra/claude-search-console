// Runs the built Worker with a stand-in for Google and walks through a whole connection.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createHash, randomBytes } from "node:crypto";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Miniflare, Response } from "miniflare";

const ORIGIN = "https://searchconsolechat.com";
const BACK = "https://claude.ai/api/mcp/auth_callback";
const SCOPE = "https://www.googleapis.com/auth/webmasters.readonly";
let mf;
let revoked = false;
let granted = `openid ${SCOPE}`;

const google = async (request) => {
  const url = new URL(request.url);
  if (url.hostname === "oauth2.googleapis.com") {
    const form = new URLSearchParams(await request.text());
    assert.equal(form.get("client_secret"), "test-secret");
    if (form.get("grant_type") === "authorization_code") {
      const person = form.get("code");
      assert.ok(form.get("code_verifier"));
      const claims = Buffer.from(JSON.stringify({ sub: person })).toString("base64url");
      return Response.json({ access_token: `at-${person}`, refresh_token: `rt-${person}`, id_token: `x.${claims}.x`, scope: granted, expires_in: 3600 });
    }
    if (revoked) return Response.json({ error: "invalid_grant" }, { status: 400 });
    return Response.json({ access_token: form.get("refresh_token").replace("rt", "at"), expires_in: 3600 });
  }
  if (url.pathname === "/webmasters/v3/sites") {
    const person = request.headers.get("authorization").replace("Bearer at-", "");
    return Response.json({ siteEntry: [{ siteUrl: `sc-domain:${person}.example`, permissionLevel: "siteOwner" }] });
  }
  return new Response("unexpected", { status: 500 });
};

before(() => {
  const out = mkdtempSync(join(tmpdir(), "scc-"));
  execFileSync("npx", ["wrangler", "deploy", "--dry-run", "--outdir", out], { stdio: "ignore" });
  mf = new Miniflare({
    modules: [{ type: "ESModule", path: "worker.js", contents: readFileSync(join(out, "worker.js"), "utf8") }], compatibilityDate: "2026-07-01",
    compatibilityFlags: ["global_fetch_strictly_public"], kvNamespaces: ["OAUTH_KV"],
    bindings: { GOOGLE_CLIENT_ID: "test-id", GOOGLE_CLIENT_SECRET: "test-secret" }, outboundService: google,
  });
});
after(() => mf.dispose());

const send = (path, options = {}) => mf.dispatchFetch(path.startsWith("http") ? path : ORIGIN + path, { redirect: "manual", ...options });
const cookies = (response) => response.headers.getSetCookie().map((line) => line.split(";")[0]).join("; ");
const post = (fields) => ({ method: "POST", body: new URLSearchParams(fields).toString(), headers: { "Content-Type": "application/x-www-form-urlencoded" } });

async function openConsent(name = "Claude") {
  const client = await (await send("/register", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ client_name: name, redirect_uris: [BACK], token_endpoint_auth_method: "none" }),
  })).json();
  const verifier = randomBytes(32).toString("base64url");
  const query = new URLSearchParams({
    response_type: "code", client_id: client.client_id, redirect_uri: BACK, state: "claude-state",
    code_challenge: createHash("sha256").update(verifier).digest("base64url"), code_challenge_method: "S256", resource: `${ORIGIN}/mcp`,
  });
  const response = await send(`/authorize?${query}`);
  const html = await response.text();
  return { client, verifier, response, html, handle: html.match(/name="handle" value="([^"]+)"/)?.[1], cookie: cookies(response) };
}
async function toGoogle(flow) {
  const options = post({ handle: flow.handle, decision: "approve" });
  options.headers.Cookie = flow.cookie;
  const response = await send("/authorize", options);
  return { url: new URL(response.headers.get("location")), cookie: cookies(response) };
}
async function connect(person) {
  const flow = await openConsent();
  const step = await toGoogle(flow);
  const back = await send(`/callback?code=${person}&state=${encodeURIComponent(step.url.searchParams.get("state"))}`, { headers: { Cookie: step.cookie } });
  const location = new URL(back.headers.get("location"));
  assert.equal(location.origin + location.pathname, BACK);
  assert.equal(location.searchParams.get("state"), "claude-state");
  const tokens = await (await send("/token", post({
    grant_type: "authorization_code", code: location.searchParams.get("code"), redirect_uri: BACK,
    client_id: flow.client.client_id, code_verifier: flow.verifier,
  }))).json();
  return { ...tokens, clientId: flow.client.client_id };
}
const ask = (token, message = { jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: "list_sites", arguments: {} } }) =>
  send("/mcp", { method: "POST", body: JSON.stringify(message), headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" } });

test("pages load and unknown addresses give 404", async () => {
  for (const path of ["/", "/privacy", "/terms", "/health"]) assert.equal((await send(path)).status, 200, path);
  assert.equal((await send("/nope")).status, 404);
  assert.equal((await send("https://www.searchconsolechat.com/privacy")).headers.get("location"), `${ORIGIN}/privacy`);
});

test("the connector refuses anyone who hasn't signed in and says where to", async () => {
  const response = await send("/mcp", { method: "POST", body: "{}" });
  assert.equal(response.status, 401);
  assert.match(response.headers.get("www-authenticate"), /resource_metadata/);
  assert.equal((await ask("made-up")).status, 401);
  const metadata = await (await send("/.well-known/oauth-authorization-server")).json();
  assert.equal(metadata.registration_endpoint, `${ORIGIN}/register`);
});

test("Google is asked for read-only access only", async () => {
  const { url } = await toGoogle(await openConsent());
  assert.equal(url.hostname, "accounts.google.com");
  assert.equal(url.searchParams.get("scope"), `openid ${SCOPE}`);
  assert.equal(url.searchParams.get("redirect_uri"), `${ORIGIN}/callback`);
});

test("two people connect and each sees only their own sites", async () => {
  const [first, second] = [await connect("ann"), await connect("ben")];
  const one = await (await ask(first.access_token)).text();
  const two = await (await ask(second.access_token)).text();
  assert.match(one, /ann\.example/);
  assert.doesNotMatch(one, /ben\.example/);
  assert.match(two, /ben\.example/);
  assert.doesNotMatch(two, /ann\.example/);
});

test("the Google sign-in is never stored readable", async () => {
  await connect("cara");
  const kv = await mf.getKVNamespace("OAUTH_KV");
  for (const { name } of (await kv.list()).keys) assert.doesNotMatch(`${name}${await kv.get(name)}`, /rt-cara|at-cara/);
});

test("another browser can't finish someone's sign-in, and Cancel goes back to Claude", async () => {
  const step = await toGoogle(await openConsent());
  assert.equal((await send(`/callback?code=eve&state=${encodeURIComponent(step.url.searchParams.get("state"))}`)).status, 400);
  const flow = await openConsent();
  assert.equal((await send("/authorize", post({ handle: flow.handle, decision: "approve" }))).status, 400);
  const options = post({ handle: flow.handle, decision: "deny" });
  options.headers.Cookie = flow.cookie;
  assert.match((await send("/authorize", options)).headers.get("location"), /error=access_denied/);
});

test("an app's name can't inject code into the approval page", async () => {
  const { html, response } = await openConsent("<script>alert(1)</script>");
  assert.doesNotMatch(html, /<script>alert/);
  assert.match(html, /claude\.ai/);
  assert.equal(response.headers.get("x-frame-options"), "DENY");
});

test("leaving the Search Console box unticked gives a clear message", async () => {
  granted = "openid";
  const step = await toGoogle(await openConsent());
  const response = await send(`/callback?code=dan&state=${encodeURIComponent(step.url.searchParams.get("state"))}`, { headers: { Cookie: step.cookie } });
  granted = `openid ${SCOPE}`;
  assert.equal(response.status, 400);
  assert.match(await response.text(), /tick the box/);
});

test("removing access at Google ends the connection", async () => {
  const tokens = await connect("fay");
  const renew = (token) => send("/token", post({ grant_type: "refresh_token", refresh_token: token, client_id: tokens.clientId }));
  const renewed = await (await renew(tokens.refresh_token)).json();
  assert.equal((await ask(renewed.access_token)).status, 200);
  revoked = true;
  const refused = await renew(renewed.refresh_token);
  revoked = false;
  assert.equal(refused.status, 400);
  assert.equal((await refused.json()).error, "invalid_grant");
});
