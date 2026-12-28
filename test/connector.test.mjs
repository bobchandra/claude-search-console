import assert from "node:assert/strict";
import { generateKeyPairSync } from "node:crypto";
import test from "node:test";
import { createGoogle } from "../src/google.mjs";
import { handleMessage } from "../src/mcp.mjs";
import { callTool, ctrByPosition, dateRange } from "../src/tools.mjs";
import worker from "../src/worker.mjs";

const NOW = Date.parse("2026-06-15T12:00:00Z");
const row = (keys, clicks, impressions, position) => ({ keys, clicks, impressions, ctr: clicks / impressions, position });

function fake(answer, sites = ["sc-domain:example.com", "https://www.shop.test/"]) {
  const calls = [];
  const fetcher = async (url, options) => {
    const body = typeof options.body === "string" ? JSON.parse(options.body) : null;
    calls.push({ url, body });
    if (url.endsWith("/v3/sites")) return Response.json({ siteEntry: sites.map((siteUrl) => ({ siteUrl, permissionLevel: "siteOwner" })) });
    return answer(url, body, options);
  };
  return { calls, google: createGoogle({ access_token: "t" }, { fetch: fetcher, retryDelay: 0 }) };
}

test("date ranges end 3 days ago and the previous period touches without overlapping", () => {
  assert.deepEqual(dateRange({}, NOW), { start: "2026-05-16", end: "2026-06-12", days: 28, previous: { start: "2026-04-18", end: "2026-05-15" } });
  assert.equal(dateRange({ start_date: "2026-01-01", days: 7 }, NOW).end, "2026-01-07");
  assert.throws(() => dateRange({ start_date: "2026-02-30" }, NOW), /real date/);
  assert.throws(() => dateRange({ start_date: "2026-03-02", end_date: "2026-03-01" }, NOW), /after/);
});

test("a plain domain finds the right property", async () => {
  const { google } = fake();
  assert.equal(await google.resolveSite("example.com"), "sc-domain:example.com");
  assert.equal(await google.resolveSite("https://www.example.com/page"), "sc-domain:example.com");
  assert.equal(await google.resolveSite("shop.test"), "https://www.shop.test/");
  await assert.rejects(google.resolveSite("other.com"), /not a property/);
});

test("large reports are fetched page by page", async () => {
  const { google, calls } = fake((url, body) =>
    Response.json({ rows: Array.from({ length: body.startRow ? 10 : body.rowLimit }, (_, i) => row([`q${i}`], 1, 2, 3)) }));
  assert.equal((await google.query("sc-domain:example.com", {}, 50000)).rows.length, 25010);
  assert.deepEqual(calls.map((call) => call.body.startRow), [0, 25000]);
});

test("busy responses are retried, permission errors are not", async () => {
  let tries = 0;
  const busy = fake(() => (++tries < 3 ? Response.json({}, { status: 429 }) : Response.json({ rows: [] })));
  await busy.google.query("sc-domain:example.com", {}, 1);
  assert.equal(tries, 3);
  tries = 0;
  const denied = fake(() => { tries += 1; return Response.json({ error: { message: "no access" } }, { status: 403 }); });
  await assert.rejects(denied.google.query("sc-domain:example.com", {}, 1), /403: no access/);
  assert.equal(tries, 1);
});

test("too many requests in a minute wait their turn, and none are dropped", async () => {
  const times = [];
  const google = createGoogle({ access_token: "t" }, {
    perMinute: 5, windowMs: 200,
    fetch: async () => { times.push(Date.now()); return Response.json({ rows: [] }); },
  });
  await Promise.all(Array.from({ length: 12 }, () => google.query("x", {}, 1)));
  assert.equal(times.length, 12);
  for (let i = 5; i < times.length; i += 1) assert.ok(times[i] - times[i - 5] >= 190);
});

test("compare_periods counts lost and new pages", async () => {
  const { google } = fake((url, body) => Response.json({
    rows: body.startDate === "2026-05-16"
      ? [row(["/a"], 10, 100, 2), row(["/new"], 5, 50, 4)]
      : [row(["/a"], 30, 100, 1), row(["/gone"], 7, 70, 3)],
  }));
  const text = await callTool(google, "compare_periods", { site: "example.com" }, NOW);
  const [losses, gains] = text.split("Biggest gains");
  assert.match(losses, /\/a\t-20\t10\t30/);
  assert.match(losses, /\/gone\t-7\t0\t7\t0\t70\t-\t3/);
  assert.match(gains, /\/new\t\+5\t5\t0/);
});

test("find_opportunities compares click rate with the site's own average", async () => {
  const rows = [row(["good", "/g"], 90, 300, 3), row(["weak", "/w"], 1, 300, 3), row(["close", "/c"], 2, 500, 11)];
  assert.equal(ctrByPosition(rows)(3), 91 / 600);
  const { google } = fake(() => Response.json({ rows }));
  const [near, weak] = (await callTool(google, "find_opportunities", { site: "example.com" }, NOW)).split("Fewer clicks");
  assert.match(near, /close\t\/c/);
  assert.doesNotMatch(near, /weak/);
  assert.match(weak, /weak\t\/w\t1\t300\t0.33%\t3\t15.17%\t45/);
  assert.doesNotMatch(weak, /good/);
});

test("find_competing_pages needs two pages with a real share", async () => {
  const { google } = fake(() => Response.json({
    rows: [row(["split", "/1"], 1, 60, 5), row(["split", "/2"], 1, 40, 6), row(["single", "/1"], 1, 99, 5), row(["single", "/2"], 0, 1, 50)],
  }));
  const text = await callTool(google, "find_competing_pages", { site: "example.com" }, NOW);
  assert.match(text, /split\t\/1\t60%/);
  assert.doesNotMatch(text, /single/);
});

test("one unreadable site does not hide the others", async () => {
  const { google } = fake((url) => (url.includes("shop")
    ? Response.json({ error: { message: "nope" } }, { status: 403 })
    : Response.json({ rows: [row([], 5, 50, 2)] })));
  const text = await callTool(google, "sites_overview", {}, NOW);
  assert.match(text, /sc-domain:example.com\t5\t50\t10%\t2/);
  assert.match(text, /Could not read:\nhttps:\/\/www.shop.test\//);
});

test("bad inputs are refused before Google is called", async () => {
  const { google, calls } = fake();
  await assert.rejects(callTool(google, "search_analytics", {}), /site is required/);
  await assert.rejects(callTool(google, "search_analytics", { site: "example.com", dimensions: ["nope"] }), /must be one of/);
  await assert.rejects(callTool(google, "search_analytics", { site: "example.com", constructor: 1 }), /Unknown input/);
  await assert.rejects(callTool(google, "search_analytics", { site: "example.com", row_limit: 9e9 }), /out of range/);
  assert.equal(calls.length, 0);
});

test("service account keys and refresh tokens are exchanged once and reused", async () => {
  const { privateKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
  for (const credentials of [
    { client_email: "a@b.test", private_key: privateKey.export({ type: "pkcs8", format: "pem" }) },
    { client_id: "i", client_secret: "s", refresh_token: "r" },
  ]) {
    let exchanges = 0;
    const google = createGoogle(credentials, {
      fetch: async (url, options) => {
        if (url.includes("oauth2")) { exchanges += 1; return Response.json({ access_token: "fresh", expires_in: 3600 }); }
        assert.equal(options.headers.Authorization, "Bearer fresh");
        return Response.json({ rows: [] });
      },
    });
    await google.query("x", {}, 1);
    await google.query("x", {}, 1);
    assert.equal(exchanges, 1);
  }
});

test("MCP: handshake, notifications, unknown methods and tool errors", async () => {
  const ask = (method, params, id = 1) => handleMessage({ jsonrpc: "2.0", id, method, params }, fake().google);
  assert.equal((await ask("initialize", { protocolVersion: "2025-06-18" })).result.protocolVersion, "2025-06-18");
  assert.equal((await ask("initialize", { protocolVersion: "1999-01-01" })).result.protocolVersion, "2025-11-25");
  assert.equal(await handleMessage({ jsonrpc: "2.0", method: "notifications/initialized" }), null);
  assert.equal((await ask("nope")).error.code, -32601);
  assert.equal((await ask("tools/call", { name: "nope" })).result.isError, true);
  assert.ok((await ask("tools/list")).result.tools.every((tool) => tool.annotations.readOnlyHint));
});

test("the Worker only answers at its secret address", async () => {
  const env = { MCP_SECRET: "s".repeat(64), GOOGLE_CREDENTIALS: '{"access_token":"t"}' };
  const post = (path, body = '{"jsonrpc":"2.0","id":1,"method":"ping"}', settings = env) =>
    worker.fetch(new Request(`https://w.test${path}`, { method: "POST", body }), settings);
  assert.equal((await post("/mcp/wrong")).status, 404);
  assert.equal((await post("/mcp")).status, 404);
  assert.equal((await post("/mcp/short", undefined, { ...env, MCP_SECRET: "short" })).status, 404);
  assert.equal((await post(`/mcp/${env.MCP_SECRET}`)).status, 200);
  assert.equal((await post(`/mcp/${env.MCP_SECRET}`, "{")).status, 400);
  assert.equal((await post(`/mcp/${env.MCP_SECRET}`, '{"jsonrpc":"2.0","method":"notifications/initialized"}')).status, 202);
  assert.equal((await worker.fetch(new Request(`https://w.test/mcp/${env.MCP_SECRET}`), env)).status, 405);
  assert.equal((await worker.fetch(new Request("https://w.test/.well-known/oauth-protected-resource"), env)).status, 404);
});
