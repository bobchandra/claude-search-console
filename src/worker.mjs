// Cloudflare Worker: makes the connector available to Claude on the web, desktop and phone.
// The address contains a long random secret, so only someone with the full address can use it.
import { createGoogle } from "./google.mjs";
import { handleMessage } from "./mcp.mjs";

const encoder = new TextEncoder();
async function same(a, b) {
  const [x, y] = await Promise.all([a, b].map((text) => crypto.subtle.digest("SHA-256", encoder.encode(text))));
  const left = new Uint8Array(x);
  const right = new Uint8Array(y);
  let difference = 0;
  for (let i = 0; i < left.length; i += 1) difference |= left[i] ^ right[i];
  return difference === 0;
}

const json = (body, status = 200, headers = {}) =>
  new Response(body === null ? null : JSON.stringify(body), {
    status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...headers },
  });

let cached = null; // keeps the Google access token between requests
function googleFor(env) {
  if (cached?.secret !== env.GOOGLE_CREDENTIALS) {
    cached = { secret: env.GOOGLE_CREDENTIALS, google: createGoogle(JSON.parse(env.GOOGLE_CREDENTIALS)) };
  }
  return cached.google;
}

export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    if (path === "/health") return json({ ok: true });
    const secret = path.match(/^\/mcp\/([^/]+)$/)?.[1];
    if (!secret || !env.MCP_SECRET || env.MCP_SECRET.length < 32 || !(await same(secret, env.MCP_SECRET))) {
      return json({ error: "Not found" }, 404);
    }
    if (request.method !== "POST") return json({ error: "Use POST" }, 405, { Allow: "POST" });
    let message;
    try {
      message = await request.json();
    } catch {
      return json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Invalid JSON" } }, 400);
    }
    const reply = await handleMessage(message, googleFor(env));
    return reply ? json(reply) : json(null, 202);
  },
};
