const REPO = "https://github.com/bobchandra/claude-search-console";
const EMAIL = "bobchandra@gmail.com";
const escape = (value) => String(value).replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

const CSS = `
:root{--paper:#f3f6f1;--card:#fbfcf7;--ink:#1d3a34;--soft:#4b655e;--line:#cfdacf;--go:#0b6b53;--up:#0b6b53;--down:#a8432b;--sun:#f4c95d}
*{box-sizing:border-box}
body{margin:0;background:var(--paper);color:var(--ink);font:17px/1.6 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}
main,header,footer{max-width:940px;margin:0 auto;padding:0 22px}
header{display:flex;justify-content:space-between;align-items:center;padding-top:22px;font-size:15px}
header a.name{font-weight:700;color:var(--ink);text-decoration:none}
a{color:var(--go)}
h1{font-size:clamp(34px,6vw,58px);line-height:1.06;letter-spacing:-.025em;margin:56px 0 18px;max-width:14ch;text-wrap:balance}
h2{font-size:26px;line-height:1.2;letter-spacing:-.01em;margin:60px 0 14px}
p,li{max-width:66ch}
.lead{font-size:20px;color:var(--soft)}
.free{display:inline-block;background:var(--sun);font-weight:700;font-size:19px;padding:8px 16px;border-radius:9px;margin:6px 0 0}
.address{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:26px 0 8px}
.address code{background:var(--ink);color:#e6f0df;padding:13px 18px;border-radius:9px;font-size:17px;overflow-wrap:anywhere}
button{font:inherit;font-weight:600;border:0;border-radius:9px;padding:12px 20px;background:var(--sun);color:var(--ink);cursor:pointer}
.button{display:inline-block;font-weight:600;text-decoration:none;border-radius:9px;padding:12px 20px;background:var(--ink);color:#e6f0df}
button.plain{background:none;border:1px solid var(--line)}
button:focus-visible,a:focus-visible{outline:3px solid var(--go);outline-offset:2px}
.note{font-size:15px;color:var(--soft)}
.answer{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:22px;margin-top:18px;overflow-x:auto}
.ask{font-weight:650;font-size:19px;margin:0 0 12px}
table{border-collapse:collapse;width:100%;min-width:430px;font-variant-numeric:tabular-nums}
th{font-size:14px;color:var(--soft);font-weight:600}
th,td{text-align:right;padding:9px 8px;border-bottom:1px solid var(--line)}
th:first-child,td:first-child{text-align:left}
.up{color:var(--up)}.down{color:var(--down)}
.wrap{overflow-wrap:anywhere}#connect{scroll-margin-top:20px}
ol{padding-left:22px}li{margin:8px 0}
footer{margin-top:70px;padding-top:20px;padding-bottom:40px;border-top:1px solid var(--line);font-size:15px;color:var(--soft)}
@media(max-width:560px){.answer{padding:18px 14px}table{min-width:0;font-size:15px}th{font-size:13px}th,td{padding:8px 4px}.address code{font-size:15px;padding:13px 14px}}
.small{max-width:560px}.small h1{font-size:34px;max-width:none}
`;

const layout = (title, description, body, small = false) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${description}"><style>${CSS}</style></head><body>
<header><a class="name" href="/">Search Console Chat</a><a href="${REPO}">Open source on GitHub</a></header>
<main${small ? ' class="small"' : ""}>${body}</main>
<footer><p><a href="/privacy">Privacy</a> &nbsp; <a href="/terms">Terms</a> &nbsp; <a href="mailto:${EMAIL}">Contact</a></p>
<p>Completely free. Built by <a href="https://bobchandra.com">Bob Chandra</a>. Search Console Chat is an independent project and isn't affiliated with Google or Anthropic.</p></footer>
</body></html>`;

export const home = () => layout("Search Console Chat: ask Claude about your Google Search data",
  "Connect Google Search Console to Claude and ask which searches bring people to your site. Completely free, with no paid version.", `
<h1>Ask Claude how your site is doing on Google</h1>
<p class="lead">Search Console Chat connects your Google Search Console account to Claude. Ask a question in plain words and Claude answers from your own search data.</p>
<p class="free">Completely free. There is no paid version.</p>
<div class="address"><code id="address">https://searchconsolechat.com/mcp</code><button id="copy" type="button">Copy address</button></div>
<p class="note">Paste this address into Claude as a custom connector. <a href="#connect">How to connect</a></p>
<p class="note">Rather run it yourself? <a href="${REPO}">Get the code on GitHub</a></p>

<h2>What you can ask</h2>
<div class="answer"><p class="ask">Why did my recipe site drop?</p>
<table><thead><tr><th>Page</th><th>Clicks before</th><th>Clicks now</th><th>Position now</th></tr></thead><tbody>
<tr><td>/sourdough-starter</td><td>268</td><td class="down">96</td><td>7.8</td></tr>
<tr><td>/banana-bread</td><td>118</td><td class="down">71</td><td>4.9</td></tr></tbody></table>
<p>Two pages lost 219 clicks between them. The sourdough guide slipped from around 4th to around 8th, so start there.</p></div>
<div class="answer"><p class="ask">What are my easiest wins?</p>
<table><thead><tr><th>Search</th><th>Position</th><th>Impressions</th><th>Clicks</th></tr></thead><tbody>
<tr><td>custom birthday cakes</td><td>8.4</td><td>2,900</td><td>21</td></tr>
<tr><td>gluten free bakery</td><td>11.6</td><td>1,850</td><td>12</td></tr></tbody></table>
<p>Both searches sit just below the top results, with plenty of people looking.</p></div>
<p class="note">These examples use made-up sites and numbers. You can also ask whether a page is on Google, which pages compete with each other, and what changed since last year.</p>

<h2 id="connect">Connect Search Console to Claude</h2>
<ol>
<li>In Claude, open <a href="https://claude.ai/customize/connectors">Customize → Connectors</a> and add a custom connector.</li>
<li>Paste this address: <strong class="wrap">https://searchconsolechat.com/mcp</strong></li>
<li>Sign in with the Google account that can see your sites in Search Console.</li>
<li>Ask Claude: “How are my sites doing on Google this month?”</li>
</ol>
<p>Search Console Chat never asks for a card or payment, because there is nothing to buy.</p>
<p class="note">On a Claude Team or Enterprise plan, an owner adds the connector first.</p>

<h2>What does Search Console Chat cost?</h2>
<p><strong>Nothing. Search Console Chat is completely free.</strong> There is no paid version, no trial that runs out and no feature held back for paying customers. Everyone gets everything. All you need is a Claude account and a Google account with access to Search Console.</p>

<h2>What happens to your data</h2>
<ul>
<li><strong>Read-only.</strong> Search Console Chat asks Google only for permission to view Search Console data. It can't change anything.</li>
<li><strong>Reports aren't stored.</strong> Your numbers go from Google, through this service, to Claude.</li>
<li><strong>Your Google sign-in is stored encrypted,</strong> so you don't have to sign in for every question. You can <a href="https://myaccount.google.com/connections">remove access</a> at any time.</li>
</ul>

<h2>Open source: take the code and run it yourself</h2>
<p>All of the code is on GitHub under the MIT license, so you can read it, change it or build on it for free. Your own copy keeps your Google sign-in and search data in your own accounts. The GitHub page has a setup guide, and a prompt that gets Claude Code to do most of the setup for you.</p>
<p><a class="button" href="${REPO}">View Search Console Chat on GitHub</a></p>
<script>
const button=document.getElementById("copy");
button.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(document.getElementById("address").textContent);button.textContent="Copied"}catch{button.textContent="Select and copy it"}setTimeout(()=>button.textContent="Copy address",2000)});
</script>`);

export const privacy = () => layout("Privacy policy | Search Console Chat", "What Search Console Chat reads, stores and shares.", `
<h1>Privacy policy</h1><p class="note">Effective 29 December 2026</p>
<p>Search Console Chat is run by Bob Chandra. It lets Claude answer questions using your Google Search Console data. This policy covers the hosted service at searchconsolechat.com.</p>
<h2>What the service reads from Google</h2>
<ul><li><strong>Search Console data, read-only:</strong> your list of sites, search performance reports, page indexing results and sitemaps. The service reads them only when you ask Claude something that needs them.</li>
<li><strong>Your Google account ID:</strong> a number that tells one person's connection from another's. The service doesn't ask for your name or email address.</li></ul>
<h2>What the service stores</h2>
<ul><li>Your Google sign-in token, encrypted.</li><li>Your Google account ID.</li><li>Technical details of the app you connected, such as its name and return address.</li></ul>
<p>Search Console reports are not stored, and request logging is turned off. Stored connections are deleted after 90 days without use.</p>
<h2>Who receives your data</h2>
<ul><li><strong>The app you connect,</strong> normally Claude, made by Anthropic, receives the results you ask for. Its own privacy policy applies from there.</li>
<li><strong>Cloudflare</strong> hosts the service and its encrypted storage.</li></ul>
<p>Your data is never sold, used for advertising, or used by this service to train AI models. Nobody reads it, unless you ask for help and agree, or the law requires it.</p>
<h2>Google's user data policy</h2>
<p>Search Console Chat's use and transfer to any other app of information received from Google APIs will adhere to the <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>, including the Limited Use requirements.</p>
<h2>How to remove access</h2>
<p>Remove Search Console Chat from your <a href="https://myaccount.google.com/connections">Google account connections</a>. The service can no longer read your data after that. To have the stored connection deleted right away, email <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>
<h2>Changes and questions</h2><p>Changes to this policy will be posted here with a new date. For questions, email <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>`);

export const terms = () => layout("Terms of use | Search Console Chat", "Terms for using Search Console Chat.", `
<h1>Terms of use</h1><p class="note">Effective 29 December 2026</p>
<ul><li>Search Console Chat is completely free, and there is no paid version. Connect only Google accounts and sites you're allowed to use.</li>
<li>Don't try to disrupt the service, get around its limits, or reach other people's data.</li>
<li>The service is provided as is, without a guarantee that it will always be available or that every answer is right. Check important decisions in Search Console itself.</li>
<li>To the extent the law allows, Bob Chandra isn't liable for losses that come from using the service.</li>
<li>The service may change or end. You can stop using it at any time by <a href="https://myaccount.google.com/connections">removing its access</a>.</li>
<li>The <a href="${REPO}">source code</a> is available under the MIT license.</li></ul>
<p>For questions, email <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>`);

export const messagePage = (title, text) =>
  layout(title, title, `<h1>${escape(title)}</h1><p>${escape(text)}</p>`, true);

// Names and addresses here come from the connecting app, so everything is escaped.
export const consentPage = (details, handle) => layout("Connect Search Console", "Approve a connection", `
<h1>Let ${escape(details.clientName)} read your Search Console data?</h1>
<p>${details.clientDomain ? `The app is published by <strong>${escape(details.clientDomain)}</strong>.` : "The app gave this name itself, so check the address below."} Access will be sent to <strong>${escape(details.redirectHost)}</strong>.</p>
${details.redirectIsLoopback ? "<p><strong>That address is an app on your own computer.</strong> Continue only if you just started connecting from it.</p>" : ""}
<p>Access is read-only. Next, you'll sign in with Google.</p>
<form method="post"><input type="hidden" name="handle" value="${escape(handle)}">
<button name="decision" value="approve">Continue to Google</button> <button class="plain" name="decision" value="deny">Cancel</button></form>`, true);
