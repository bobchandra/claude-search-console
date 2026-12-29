// Hosted Search Console connector: each person signs in with their own Google account.
// The OAuth library encrypts each Google sign-in with a key only that person's Claude connection holds.
import {
  OAuthProvider, OAuthError, AuthorizationError, CimdFetchError, authorizationErrorRedirect,
} from "@cloudflare/workers-oauth-provider";
import { createGoogle, SCOPE } from "../src/google.mjs";
import { handleMessage } from "../src/mcp.mjs";
import { privacy, terms, consentPage, messagePage } from "./pages.mjs";
import { landing } from "./home.mjs";

const GOOGLE_OWNER_FILE = "google9e5079764427c852.html";
const ORIGIN = "https://searchconsolechat.com";
const CALLBACK = `${ORIGIN}/callback`;
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const DAY = 86_400;

const PAGE_HEADERS = {
  "Content-Type": "text/html; charset=utf-8",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "X-Frame-Options": "DENY",
};
const page = (html, status = 200, headers = new Headers()) => {
  for (const [name, value] of Object.entries(PAGE_HEADERS)) headers.set(name, value);
  return new Response(html, { status, headers });
};
const redirect = (location, headers = new Headers()) => {
  headers.set("Location", location);
  return new Response(null, { status: 302, headers });
};
const json = (body, status = 200, headers = {}) =>
  new Response(body === null ? null : JSON.stringify(body), {
    status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...headers },
  });

const base64url = (bytes) =>
  btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

async function googleToken(env, fields) {
  const response = await fetch(TOKEN_URL, {
    method: "POST",
    body: new URLSearchParams({
      client_id: env.GOOGLE_CLIENT_ID, client_secret: env.GOOGLE_CLIENT_SECRET, ...fields,
    }),
  });
  return { ok: response.ok, data: await response.json().catch(() => ({})) };
}

async function startGoogle(request, env) {
  const oauth = env.OAUTH_PROVIDER;
  const form = await request.formData();
  const handle = String(form.get("handle"));
  if (form.get("decision") !== "approve") {
    const denied = await oauth.denyConsent(request, handle);
    return redirect(denied.redirectTo, denied.headers);
  }
  const approved = await oauth.approveConsent(request, handle);
  const verifier = base64url(crypto.getRandomValues(new Uint8Array(32)));
  const challenge = base64url(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier))));
  const { state, headers } = await oauth.beginUpstream(approved.request, { data: { verifier }, headers: approved.headers });
  const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  url.search = new URLSearchParams({
    client_id: env.GOOGLE_CLIENT_ID, redirect_uri: CALLBACK, response_type: "code", scope: SCOPE,
    access_type: "offline", prompt: "consent select_account", state,
    code_challenge: challenge, code_challenge_method: "S256",
  });
  return redirect(url.href, headers);
}

async function finishGoogle(request, env) {
  const oauth = env.OAUTH_PROVIDER;
  const { request: original, data, headers } = await oauth.finishUpstream(request);
  const query = new URL(request.url).searchParams;
  if (query.get("error") || !query.get("code")) return redirect(authorizationErrorRedirect(original, "access_denied"), headers);

  const { ok, data: token } = await googleToken(env, {
    grant_type: "authorization_code", code: query.get("code"), code_verifier: data.verifier, redirect_uri: CALLBACK,
  });
  if (!ok || !token.refresh_token) {
    return page(messagePage("Google sign-in didn't finish", "Go back to Claude and connect again."), 502, headers);
  }
  if (!String(token.scope).split(" ").includes(SCOPE)) {
    return page(messagePage("Search Console permission is missing",
      "On Google's page, tick the box that lets the app view your Search Console data. Go back to Claude and connect again."), 400, headers);
  }
  // A random number stands for the connection. Asking Google who the person is would add a second
  // permission screen with a box that is unticked by default, and the connector doesn't need to know.
  const { redirectTo } = await oauth.completeAuthorization({
    request: original, userId: crypto.randomUUID(), metadata: {}, scope: original.scope,
    props: { refreshToken: token.refresh_token },
  });
  return redirect(redirectTo, headers);
}

const site = {
  async fetch(request, env) {
    const { hostname, pathname } = new URL(request.url);
    if (hostname.startsWith("www.")) return Response.redirect(ORIGIN + pathname, 301);
    const get = request.method === "GET" || request.method === "HEAD";
    try {
      if (get && pathname === "/") return page(landing);
      // Proves to Google Search Console who owns the domain. Google's brand check needs it to stay.
      if (get && pathname === `/${GOOGLE_OWNER_FILE}`) return new Response(`google-site-verification: ${GOOGLE_OWNER_FILE}`, { headers: { "Content-Type": "text/html" } });
      if (get && pathname === "/preview") return redirect(ORIGIN + "/");
      if (get && pathname === "/privacy") return page(privacy());
      if (get && pathname === "/terms") return page(terms());
      if (pathname === "/health") return json({ ok: true });
      if (pathname === "/authorize" && request.method === "GET") {
        const asked = await env.OAUTH_PROVIDER.parseAuthRequest(request);
        const details = await env.OAUTH_PROVIDER.describeConsent(asked);
        const consent = await env.OAUTH_PROVIDER.beginConsent(asked);
        return page(consentPage(details, consent.handle), 200, consent.headers);
      }
      if (pathname === "/authorize" && request.method === "POST") return await startGoogle(request, env);
      if (pathname === "/callback" && request.method === "GET") return await finishGoogle(request, env);
    } catch (error) {
      if (error instanceof AuthorizationError && error.redirectTo) return redirect(error.redirectTo);
      if (error instanceof AuthorizationError || error instanceof CimdFetchError) {
        return page(messagePage("This sign-in link has expired", "Go back to Claude and connect again."), 400);
      }
      throw error;
    }
    return page(messagePage("Page not found", "The address may be mistyped."), 404);
  },
};

// Keeps short-lived Google access tokens in memory between requests. Nothing here is written to storage.
const recent = new Map();
function googleFor(env, refreshToken) {
  let google = recent.get(refreshToken);
  if (!google) {
    google = createGoogle({
      client_id: env.GOOGLE_CLIENT_ID, client_secret: env.GOOGLE_CLIENT_SECRET, refresh_token: refreshToken,
    });
    if (recent.size >= 200) recent.delete(recent.keys().next().value);
    recent.set(refreshToken, google);
  }
  return google;
}

const connector = {
  async fetch(request, env, ctx) {
    if (new URL(request.url).pathname !== "/mcp") return json({ error: "Not found" }, 404);
    if (request.method !== "POST") return json({ error: "Use POST" }, 405, { Allow: "POST" });
    let message;
    try {
      message = await request.json();
    } catch {
      return json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Invalid JSON" } }, 400);
    }
    const reply = await handleMessage(message, googleFor(env, ctx.props.refreshToken));
    return reply ? json(reply) : json(null, 202);
  },
};

// When Claude renews its access, confirm Google still allows ours. If the person removed the app, their
// stored sign-in is deleted and Claude asks them to connect again.
async function renew({ grantType, props, env }) {
  if (grantType !== "refresh_token") return;
  const { ok, data } = await googleToken(env, { grant_type: "refresh_token", refresh_token: props.refreshToken });
  if (ok) return;
  if (data.error === "invalid_grant") throw new OAuthError("invalid_grant", { description: "Google access was removed" });
  throw new OAuthError("temporarily_unavailable", { description: "Google is unavailable", statusCode: 503 });
}

export default new OAuthProvider({
  apiRoute: "/mcp",
  apiHandler: connector,
  defaultHandler: site,
  authorizeEndpoint: "/authorize",
  tokenEndpoint: "/token",
  clientRegistrationEndpoint: "/register",
  clientIdMetadataDocumentEnabled: true,
  resourceMetadata: { resource: `${ORIGIN}/mcp`, resource_name: "Search Console Chat" },
  refreshTokenTTL: 90 * DAY,
  refreshTokenIdleTTL: 90 * DAY,
  tokenExchangeCallback: renew,
});
