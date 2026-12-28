#!/usr/bin/env node
// login            sign in with Google once
// (no command)     run as a local connector for Claude Code or Claude Desktop
// call <tool> ...  run one tool and print the result
// worker-secrets   write the secrets file for the Cloudflare setup
import { spawn } from "node:child_process";
import { createHash, randomBytes } from "node:crypto";
import { chmodSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { createInterface } from "node:readline";
import { createGoogle, SCOPE } from "../src/google.mjs";
import { handleMessage } from "../src/mcp.mjs";
import { callTool, TOOLS } from "../src/tools.mjs";

const STORE = process.env.GSC_CREDENTIALS_FILE || join(homedir(), ".config", "claude-search-console", "credentials.json");

function savePrivate(path, data) {
  mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
  writeFileSync(path, `${JSON.stringify(data, null, 2)}\n`, { mode: 0o600 });
  chmodSync(path, 0o600);
}

function credentials() {
  if (process.env.GSC_ACCESS_TOKEN) return { access_token: process.env.GSC_ACCESS_TOKEN };
  if (!existsSync(STORE)) throw new Error("Not signed in yet. Run: node bin/cli.mjs login");
  return JSON.parse(readFileSync(STORE, "utf8"));
}

// Google names the download client_secret_<id>.json, so look for the newest one.
function newestClientFile() {
  const folder = join(homedir(), "Downloads");
  const files = existsSync(folder)
    ? readdirSync(folder).filter((name) => /^client_secret.*\.json$/.test(name)).map((name) => join(folder, name))
    : [];
  return files.sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs)[0];
}

function openBrowser(url) {
  const [program, args] = {
    darwin: ["open", [url]],
    win32: ["rundll32", ["url.dll,FileProtocolHandler", url]],
  }[process.platform] || ["xdg-open", [url]];
  const child = spawn(program, args, { stdio: "ignore", detached: true });
  child.on("error", () => {}); // the address is printed as well
  child.unref();
}

async function login(chosen) {
  const file = chosen || newestClientFile();
  if (!file) throw new Error("No client_secret file found in your Downloads folder. Run: node bin/cli.mjs login /path/to/client_secret.json");
  console.log(`Using ${file}`);
  const data = JSON.parse(readFileSync(resolve(file), "utf8"));
  if (data.type === "service_account") {
    savePrivate(STORE, { client_email: data.client_email, private_key: data.private_key });
  } else {
    const client = data.installed;
    if (!client?.client_id) throw new Error("That file is not a Desktop app client or a service account key.");
    const verifier = randomBytes(48).toString("base64url");
    const state = randomBytes(24).toString("base64url");
    const { code, redirect } = await new Promise((done, failed) => {
      let redirect;
      const server = createServer((request, response) => {
        const url = new URL(request.url, "http://127.0.0.1");
        if (url.pathname !== "/" || url.searchParams.get("state") !== state) return response.writeHead(404).end();
        const code = url.searchParams.get("code");
        response.writeHead(200, { "Content-Type": "text/plain; charset=utf-8", Connection: "close" })
          .end(code ? "Signed in. You can close this tab." : "Sign-in was cancelled. You can close this tab.");
        server.close();
        if (code) done({ code, redirect });
        else failed(new Error(`Google sign-in was not completed: ${url.searchParams.get("error")}`));
      });
      server.on("error", failed);
      server.listen(0, "127.0.0.1", () => {
        redirect = `http://127.0.0.1:${server.address().port}`;
        const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
        url.search = new URLSearchParams({
          client_id: client.client_id, redirect_uri: redirect, response_type: "code", scope: SCOPE,
          access_type: "offline", prompt: "consent", state,
          code_challenge: createHash("sha256").update(verifier).digest("base64url"), code_challenge_method: "S256",
        });
        console.log(`Your browser should open so you can sign in. If it doesn't, open this address on this computer:\n\n${url}\n`);
        openBrowser(url.href);
      });
    });
    const response = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      body: new URLSearchParams({
        grant_type: "authorization_code", code, redirect_uri: redirect, code_verifier: verifier,
        client_id: client.client_id, client_secret: client.client_secret,
      }),
    });
    const token = await response.json();
    if (!token.refresh_token) throw new Error(`Google did not return a sign-in: ${token.error_description || token.error || response.status}`);
    savePrivate(STORE, {
      client_id: client.client_id, client_secret: client.client_secret, refresh_token: token.refresh_token,
    });
  }
  console.log(`Saved to ${STORE}\n\nSites you can now ask about:`);
  console.log(await callTool(createGoogle(credentials()), "list_sites"));
}

function serve() {
  let google = null;
  const lazy = new Proxy({}, { // signing in is only needed once a tool runs
    get: (_, name) => (...args) => (google ||= createGoogle(credentials()))[name](...args),
  });
  createInterface({ input: process.stdin }).on("line", async (line) => {
    if (!line.trim()) return;
    let reply;
    try {
      reply = await handleMessage(JSON.parse(line), lazy);
    } catch {
      reply = { jsonrpc: "2.0", id: null, error: { code: -32700, message: "Invalid JSON" } };
    }
    if (reply) process.stdout.write(`${JSON.stringify(reply)}\n`);
  });
}

const [command, ...rest] = process.argv.slice(2);
try {
  if (!command) serve();
  else if (command === "login") await login(rest[0]);
  else if (command === "call") {
    if (!rest[0]) throw new Error(`Usage: node bin/cli.mjs call <tool> '<json>'\nTools: ${TOOLS.map((tool) => tool.name).join(", ")}`);
    console.log(await callTool(createGoogle(credentials()), rest[0], JSON.parse(rest[1] || "{}")));
  } else if (command === "worker-secrets") {
    const file = resolve("worker-secrets.json");
    if (existsSync(file)) throw new Error(`${file} already exists. Delete it first if you want a new secret address.`);
    savePrivate(file, { MCP_SECRET: randomBytes(32).toString("hex"), GOOGLE_CREDENTIALS: JSON.stringify(credentials()) });
    console.log(`Wrote ${file}. Keep it private; Git ignores it.`);
  } else throw new Error(`Unknown command: ${command}. Use login, call or worker-secrets.`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
