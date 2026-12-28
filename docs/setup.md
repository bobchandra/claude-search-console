# Setup guide

Do parts 1 and 2 first. Then follow part 3 for the Claude app you use.

## 1. Register your private app with Google

This is a one-time step, similar to getting an API key. It's free and doesn't need a payment card. Use the Google account that can see your sites in Search Console.

1. Create a project at [console.cloud.google.com/projectcreate](https://console.cloud.google.com/projectcreate). Any name works. Keep it selected at the top of the page for the next steps.
2. Open the [Search Console API page](https://console.cloud.google.com/apis/library/searchconsole.googleapis.com) and select **Enable**.
3. Open [Google Auth Platform](https://console.cloud.google.com/auth/overview) and select **Get started**. Enter an app name and your email. For the audience, choose **External**. If you use Google Workspace and your sites are on that account, choose **Internal** and skip step 4.
4. Open [Audience](https://console.cloud.google.com/auth/audience) and select **Publish app**. The status should say **In production**. While it says Testing, Google signs you out every 7 days. You don't need to submit the app for verification for your own use.
5. Open [Clients](https://console.cloud.google.com/auth/clients), select **Create client**, choose **Desktop app**, and create it. Download the JSON file.

## 2. Sign in

You need [Node.js](https://nodejs.org) 20 or later. Put the project in a folder you'll keep, because Claude runs it from there.

```sh
git clone https://github.com/bobchandra/claude-search-console
cd claude-search-console
node bin/cli.mjs login
```

It finds the file in your Downloads folder and opens Google's sign-in page. If you saved the file somewhere else, add its path to the end of the command. Google warns that it hasn't verified the app. That's expected, because the app is yours: select **Advanced**, then continue. When it works, the terminal lists your sites. You can now delete the downloaded JSON file.

## 3. Connect Claude

### Claude Code

Run this inside the `claude-search-console` folder:

```sh
claude mcp add --scope user search-console -- node "$PWD/bin/cli.mjs"
```

Start a new session and ask: *Use Search Console to show me how all my sites are doing.*

### Claude Desktop

Open **Settings → Developer → Edit Config** and add this, using the full path to your folder. If the file already lists other servers, add only the `search-console` part to them.

```json
{
  "mcpServers": {
    "search-console": {
      "command": "node",
      "args": ["/full/path/to/claude-search-console/bin/cli.mjs"]
    }
  }
}
```

Quit Claude Desktop completely and open it again.

### Claude on the web and phone

These need an address on the internet, so you put a copy in your own [Cloudflare](https://dash.cloudflare.com/sign-up) account. Run these inside the `claude-search-console` folder:

```sh
npx wrangler@4 login
node bin/cli.mjs worker-secrets
npx wrangler@4 deploy --secrets-file worker-secrets.json
```

1. The last command prints an address ending in `workers.dev`. Add `/health` to it and open it. You should see `{"ok":true}`.
2. Your connector address is `https://YOUR-WORKER.workers.dev/mcp/YOUR_MCP_SECRET`. The secret is the `MCP_SECRET` value in `worker-secrets.json`.
3. In Claude, open [Customize → Connectors](https://claude.ai/customize/connectors), add a custom connector, and paste the address. Leave the sign-in fields empty. On a Team or Enterprise plan, an owner adds it first.
4. Save the address in your password manager and delete `worker-secrets.json`.

**Treat this address like a password.** Anyone who has it can read your Search Console data. On a Team or Enterprise plan, members you share the connector with see the same sites you do. To change the address, delete `worker-secrets.json` if it still exists, run the last two commands again, and update the connector in Claude.

## Using a service account instead

If you already have a Google service account with access to your properties, run `login` with its JSON key file. No browser sign-in is needed.

## If something goes wrong

| What you see | What to do |
| --- | --- |
| `Not signed in yet` | Run the login command from part 2. |
| `Your Google sign-in has expired or was revoked` | Run login again. If it happens weekly, check that the app says **In production** (part 1, step 4), then sign in once more. |
| `Search Console API has not been used in project…` | Enable the API (part 1, step 2) and wait a few minutes. |
| `is not a property this Google account can read` | The message lists the sites you can read. Sign in with the account that has access. |
| Claude Desktop doesn't show the tools | Check the full path in the config, and use the full path to `node` if needed (`which node`, or `where node` on Windows). |

After signing in again, web and phone users also need to run `worker-secrets` and `deploy` again, then update the address in Claude.

To remove access completely, delete `~/.config/claude-search-console`, run `npx wrangler@4 delete` if you used Cloudflare, and remove the app at [myaccount.google.com/connections](https://myaccount.google.com/connections).
