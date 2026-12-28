// Google sign-in and Search Console API calls. Uses only fetch and Web Crypto,
// so the same file runs in Node.js and in Cloudflare Workers.

export const SCOPE = "https://www.googleapis.com/auth/webmasters.readonly";
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const API = "https://www.googleapis.com/webmasters/v3";
const INSPECT_URL = "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect";
export const PAGE_SIZE = 25000;

const MAX_PER_MINUTE = 300; // a quarter of Google's own limit per person

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const base64url = (input) => {
  const bytes = typeof input === "string" ? new TextEncoder().encode(input) : new Uint8Array(input);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};

async function serviceAccountAssertion(account, now) {
  const pem = account.private_key.replace(/-----[^-]+-----/g, "").replace(/\s/g, "");
  const der = Uint8Array.from(atob(pem), (char) => char.charCodeAt(0));
  const key = await crypto.subtle.importKey(
    "pkcs8", der, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"],
  );
  const issued = Math.floor(now / 1000);
  const head = base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = base64url(JSON.stringify({
    iss: account.client_email, scope: SCOPE, aud: TOKEN_URL, iat: issued, exp: issued + 3600,
  }));
  const signature = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(`${head}.${claims}`),
  );
  return `${head}.${claims}.${base64url(signature)}`;
}

// credentials is one of:
//   { access_token }                                a short-lived token, e.g. from GitHub Actions
//   { client_id, client_secret, refresh_token }     your own Google sign-in
//   { client_email, private_key }                   a service account key
export function createGoogle(credentials, { fetch: fetcher = (...args) => fetch(...args), retryDelay = 2000, perMinute = MAX_PER_MINUTE, windowMs = 60_000 } = {}) {
  let token = null;
  let sites = null;
  const recent = []; // start times of the latest requests

  // Waits when too many requests were made in the last minute, so a runaway
  // loop slows down instead of using up the shared Google allowance.
  async function takeTurn() {
    for (;;) {
      const now = Date.now();
      while (recent.length && recent[0] <= now - windowMs) recent.shift();
      if (recent.length < perMinute) {
        recent.push(now);
        return;
      }
      await sleep(recent[0] + windowMs - now);
    }
  }

  async function accessToken() {
    if (credentials.access_token) return credentials.access_token;
    if (token && token.expires > Date.now() + 60_000) return token.value;
    const body = credentials.private_key
      ? {
          grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
          assertion: await serviceAccountAssertion(credentials, Date.now()),
        }
      : {
          grant_type: "refresh_token",
          client_id: credentials.client_id,
          client_secret: credentials.client_secret,
          refresh_token: credentials.refresh_token,
        };
    const response = await fetcher(TOKEN_URL, { method: "POST", body: new URLSearchParams(body) });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const hint = data.error === "invalid_grant"
        ? " Your Google sign-in has expired or was revoked. Run the login command again. If this happens every 7 days, set your Google app's publishing status to In production."
        : "";
      throw new Error(`Google sign-in failed: ${data.error_description || data.error || response.status}.${hint}`);
    }
    token = { value: data.access_token, expires: Date.now() + data.expires_in * 1000 };
    return token.value;
  }

  async function request(url, body) {
    for (let attempt = 0; ; attempt += 1) {
      await takeTurn();
      const response = await fetcher(url, {
        method: body ? "POST" : "GET",
        headers: { Authorization: `Bearer ${await accessToken()}`, "Content-Type": "application/json" },
        body: body ? JSON.stringify(body) : undefined,
      });
      if (response.ok) return response.json();
      const data = await response.json().catch(() => ({}));
      if ((response.status === 429 || response.status >= 500) && attempt < 2) {
        await sleep(retryDelay * (attempt + 1));
        continue;
      }
      throw new Error(`Search Console returned ${response.status}: ${data.error?.message || "no details"}`);
    }
  }

  async function listSites() {
    if (!sites || sites.expires < Date.now()) {
      const data = await request(`${API}/sites`);
      sites = {
        list: (data.siteEntry || []).filter((site) => site.permissionLevel !== "siteUnverifiedUser"),
        expires: Date.now() + 300_000,
      };
    }
    return sites.list;
  }

  // Accepts "example.com", "sc-domain:example.com" or "https://www.example.com/".
  async function resolveSite(input) {
    const list = await listSites();
    const wanted = String(input).trim();
    const names = list.map((site) => site.siteUrl);
    if (names.includes(wanted)) return wanted;
    const host = wanted.replace(/^sc-domain:/, "").replace(/^https?:\/\//, "").replace(/\/.*$/, "").toLowerCase();
    const bare = host.replace(/^www\./, "");
    const candidates = [
      `sc-domain:${host}`, `sc-domain:${bare}`,
      `https://${host}/`, `https://www.${bare}/`, `https://${bare}/`,
      `http://${host}/`, `http://www.${bare}/`, `http://${bare}/`,
    ];
    const match = candidates.find((name) => names.includes(name));
    if (match) return match;
    throw new Error(`"${wanted}" is not a property this Google account can read. Available: ${names.join(", ") || "none"}`);
  }

  // Returns up to maxRows rows, fetching further pages when needed.
  async function query(siteUrl, body, maxRows) {
    const rows = [];
    let aggregation = null;
    while (rows.length < maxRows) {
      const rowLimit = Math.min(PAGE_SIZE, maxRows - rows.length);
      const data = await request(
        `${API}/sites/${encodeURIComponent(siteUrl)}/searchAnalytics/query`,
        { ...body, rowLimit, startRow: rows.length },
      );
      const page = data.rows || [];
      aggregation = data.responseAggregationType || aggregation;
      rows.push(...page);
      if (page.length < rowLimit) break;
    }
    return { rows, aggregation };
  }

  return {
    listSites,
    resolveSite,
    query,
    listSitemaps: async (siteUrl) =>
      (await request(`${API}/sites/${encodeURIComponent(siteUrl)}/sitemaps`)).sitemap || [],
    inspect: async (siteUrl, inspectionUrl) =>
      (await request(INSPECT_URL, { siteUrl, inspectionUrl })).inspectionResult || {},
  };
}
