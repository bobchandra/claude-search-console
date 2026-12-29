# Claude Search Console

**Bring your Google Search Console data into Claude, then ask questions about it.** Free, open source and read-only.

## Why this exists

Google Search Console shows which Google searches bring people to your website, where you rank, and which pages aren't indexed. Claude can't see any of that on its own. Google offers official AI connectors (known as MCP servers) for products such as Google Analytics, but as of December 2026 it doesn't have one for Search Console.

Without one, you end up exporting spreadsheets by hand or paying for a service in the middle. This project fills that gap with a free connector that you run yourself. Once it's added, Claude reads your live Search Console data whenever you ask.

## What you can ask

*These examples use made-up sites and numbers. Claude words its answers differently each time.*

### "How are my sites doing this month?"

| Site | Clicks | Change | Impressions | Click rate | Average position |
| --- | ---: | ---: | ---: | ---: | ---: |
| sunrisebakery.example | 1,240 | +26.5% | 48,200 | 2.57% | 11.2 |
| sunriserecipes.example | 610 | -27.8% | 39,500 | 1.54% | 14.6 |

> The bakery site is growing. The recipe site lost 235 clicks compared with the previous 28 days, so that's the one to look into.

### "Why did the recipe site drop?"

| Page | Clicks before | Clicks now | Position before | Position now |
| --- | ---: | ---: | ---: | ---: |
| /sourdough-starter | 268 | 96 | 3.9 | 7.8 |
| /banana-bread | 118 | 71 | 3.6 | 4.9 |

> Two pages lost 219 clicks between them. The sourdough guide slipped from around 4th to around 8th, so start there.

### "What are my easiest wins on the bakery site?"

| Search | Position | Impressions | Clicks | What stands out |
| --- | ---: | ---: | ---: | --- |
| custom birthday cakes | 8.4 | 2,900 | 21 | Close to the top results, with plenty of searches |
| gluten free bakery | 11.6 | 1,850 | 12 | Just off the first page |
| sourdough delivery | 2.9 | 640 | 9 | Ranks well, but gets 1.4% of clicks where this site usually gets 8.1% |

> Improve the birthday cake page first. For "sourdough delivery" the ranking is fine, so try a clearer page title.

### "Is my wedding cakes page on Google?"

> No. Google crawled it on 3 March but chose not to index it. Nothing is blocking it, so the next thing to check is whether the page has enough useful content of its own.

## Two ways to use it

| | [Search Console Chat](https://searchconsolechat.com) (hosted) | Your own copy |
| --- | --- | --- |
| Setup | Add `https://searchconsolechat.com/mcp` to Claude as a custom connector and sign in with Google | About 15 minutes, once |
| Where your data goes | From Google, through Search Console Chat, to Claude. Reports aren't stored, and your Google sign-in is stored encrypted. | From Google to your computer or Cloudflare account, then to Claude |
| Best for | Starting right away | Keeping everything in your own accounts |

Both are completely free, with no paid version. Both are read-only and give Claude the same tools. The rest of this page covers running your own copy. The hosted version's code is in [`hosted`](hosted).

## Is it a normal Claude connector?

Yes. Once it's set up, it works like any other connector: you ask in a normal chat and Claude fetches the data. The difference is how you add it. It isn't in Claude's connector directory, so there is no one-click Connect button. You set up your own private copy once. The [setup prompt](#set-up-with-one-prompt) below gets Claude Code to do most of that for you. You don't need the prompt again afterwards.

## What's included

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
| Setup | About 15 minutes, once ([why](#why-is-there-a-google-setup-step)) | Sign in with Google | Sign in with Google |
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
4. When I have downloaded the client file, run the login command. It finds the
   file in my Downloads folder and opens the Google sign-in page. Do not print the contents of the client file or any saved credentials.
5. Connect it to the Claude app I chose, following the guide. For the web and phone, set up
   the Cloudflare part, and treat the finished connector address like a password.
6. Finish by asking for a sites overview and showing me the result.
```

Prefer to do it by hand? Follow the [setup guide](docs/setup.md).

### Why is there a Google setup step?

Google only shares Search Console data with apps that are registered with it. Paid services have registered their own app, so you just sign in to theirs. Here, you register a private app of your own: five short steps in Google's free console that end with a file to download. It's similar to getting an API key, and you do it once. In return, your data doesn't pass through anyone else's service.

## Privacy and limits

- **Read-only.** It asks Google only for permission to view Search Console data. It can't change anything.
- **Your sign-in stays with you.** It is saved in a private file on your computer and, if you use the web setup, as an encrypted secret in your Cloudflare account.
- **Google hides rare searches.** Query lists add up to less than your site's total clicks. That is true of every tool that uses Google's data.
- **Built-in speed limit.** Each running copy makes at most 300 Google requests a minute. Beyond that it waits, so a runaway loop can't flood Google.
- **Recent days are incomplete.** Reports end 3 days ago unless you ask for fresh data.

## For developers

There are no dependencies. Run `npm test` for the tests, or call any tool directly:

```sh
node bin/cli.mjs call compare_periods '{"site":"example.com","dimension":"query"}'
```

[`examples/github-actions.yml`](examples/github-actions.yml) runs the same tools from GitHub with no stored Google key.

This project is independent and isn't affiliated with Google, Anthropic, Windsor.ai or GSC Wizard. Available under the [MIT license](LICENSE).

Built by [Bob Chandra](https://bobchandra.com).
