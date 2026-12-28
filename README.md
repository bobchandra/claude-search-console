# Claude Search Console

Ask Claude about your Google Search Console data in plain language. Free, open source and read-only.

> *How are my sites doing this month?*
> *Which pages lost the most clicks, and for which searches?*
> *What am I close to ranking for?*
> *Is this page indexed? If not, why not?*

You run it yourself, and it reads Google live. There is no subscription, no limit on how many sites you connect, and no company in the middle storing your data. It's a free option if all you need from a tool like Windsor.ai or GSC Wizard is Search Console inside Claude.

## What Claude can do with it

| Tool | What you get |
| --- | --- |
| `sites_overview` | Every site side by side, compared with the period before |
| `search_analytics` | Any report by query, page, country, device, date or hour, with filters |
| `compare_periods` | What gained and lost clicks, against the previous period or last year |
| `find_opportunities` | Searches just below the top results, and searches that get fewer clicks than your site usually gets at that position |
| `find_competing_pages` | Searches where your own pages compete with each other |
| `inspect_url` | Whether pages are indexed, why not, and when Google last crawled them |
| `list_sitemaps` | Submitted sitemaps, errors and last read dates |
| `list_sites` | Every property you can read |

The math happens in the connector, so Claude reads finished comparisons instead of adding up raw rows.

## How it compares

| | This project | [Windsor.ai](https://windsor.ai/documentation/reference/pricing/) | [GSC Wizard](https://www.gscwizard.com/google-search-console-mcp.html) |
| --- | --- | --- | --- |
| Price | Free | Free for 1 source and 1 account, paid from $19 a month | From €17 a month after a 7-day trial |
| Search Console history | Everything Google keeps, about 16 months | 30 days on the free plan | Stores your data, so it can go further back |
| Setup | About 15 minutes, with your own Google project | Sign in with Google | Sign in with Google |
| Other data | Search Console only | 350+ sources | Also Google Analytics, Bing and Merchant Center |
| Where your data goes | From Google to your computer or Cloudflare account, then to Claude | Through Windsor.ai | Through GSC Wizard |

Prices checked in December 2026. Choose one of the paid tools if you want a hosted service, data beyond Search Console, or alerts and scheduled reports.

## Where it works

| I use… | Set up |
| --- | --- |
| **Claude Code or Claude Desktop** | Runs on your computer. Needs [Node.js](https://nodejs.org) 20 or later. |
| **Claude on the web or phone** | Runs in your own Cloudflare account, which can be a free one. Do the computer setup first. |

Other apps that support MCP, the open standard for connecting tools to AI assistants, should work too. It has been tested with the official MCP clients.

## Set up with one prompt

Copy this whole block into **Claude Code**. It does most of the work and stops when you need to click something in Google.

```text
Help me connect my Google Search Console to Claude with this free open-source tool:

Repository: https://github.com/bobchandra/claude-search-console
Exact steps: https://github.com/bobchandra/claude-search-console/blob/main/docs/setup.md

1. Ask whether I want it in Claude Code, Claude Desktop, or Claude on the web and phone.
2. Check that Node.js 20 or later and Git are installed. Clone the repository into a
   permanent folder and run npm test.
3. Walk me through the Google part of docs/setup.md one step at a time, with the exact
   page address and button for each step. Wait for me after each one.
4. When I have downloaded the client file, run the login command and give me the address
   to open. Do not print the contents of the client file or any saved credentials.
5. Connect it to the Claude app I chose, following the guide. For the web and phone, set up
   the Cloudflare part, and treat the finished connector address like a password.
6. Finish by asking for a sites overview and showing me the result.
```

Prefer to do it by hand? Follow the [setup guide](docs/setup.md).

## Privacy and limits

- **Read-only.** It asks Google only for permission to view Search Console data. It can't change anything.
- **Your sign-in stays with you.** It is saved in a private file on your computer and, if you use the web setup, as an encrypted secret in your Cloudflare account.
- **Google hides rare searches.** Query lists add up to less than your site's total clicks. That is true of every tool that uses Google's data.
- **Recent days are incomplete.** Reports end 3 days ago unless you ask for fresh data.

## For developers

There are no dependencies. Run `npm test` for the tests, or call any tool directly:

```sh
node bin/cli.mjs call compare_periods '{"site":"example.com","dimension":"query"}'
```

[`examples/github-actions.yml`](examples/github-actions.yml) runs the same tools from GitHub with no stored Google key.

This project is independent and isn't affiliated with Google, Anthropic, Windsor.ai or GSC Wizard. Available under the [MIT license](LICENSE).
