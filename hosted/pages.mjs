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
<main${small ? ` class="${small === true ? "small" : small}"` : ""}>${body}</main>
<footer><p><a href="/privacy">Privacy</a> &nbsp; <a href="/terms">Terms</a> &nbsp; <a href="mailto:${EMAIL}">Contact</a></p>
<p>Completely free. Built by <a href="https://bobchandra.com">Bob Chandra</a>. Search Console Chat is an independent project and isn't affiliated with Google or Anthropic.</p></footer>
</body></html>`;

const ADDRESS = "https://searchconsolechat.com/mcp";

const HOME_CSS = `
.wide{max-width:none;padding:0;margin:0}.wide>section{padding:64px 22px}.in{max-width:1080px;margin:0 auto}
.wide h2{font-size:clamp(28px,4vw,40px);letter-spacing:-.02em;margin:0 0 26px;text-wrap:balance}
.hero{padding-top:34px!important}.hero .in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.02fr);gap:52px;align-items:center}
.hero h1{margin:0 0 16px;font-size:clamp(36px,5vw,56px)}.hero .lead{margin:0 0 14px}
.chat{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:20px;box-shadow:0 22px 50px #1d3a3426}
.you{background:var(--go);color:#eef6e6;border-radius:16px 16px 4px 16px;padding:11px 16px;margin:0 0 16px auto;width:fit-content;max-width:88%}
.reply p{margin:0 0 14px}.bar{display:grid;grid-template-columns:118px minmax(0,1fr) 74px;gap:10px;align-items:center;font-size:15px;margin:9px 0}
.bar i{display:block;height:13px;border-radius:7px;background:var(--go)}.bar i+i{margin-top:3px;background:var(--sun)}.bar b{text-align:right}
.key{font-size:14px;color:var(--soft)}.sw{display:inline-block;width:11px;height:11px;border-radius:3px;margin-right:5px;background:var(--go)}.sw+.sw,.sw.now{background:var(--sun)}
.asks{background:#e2ecdf}.grid{display:grid;gap:18px}.g3{grid-template-columns:repeat(3,minmax(0,1fr))}.g4{grid-template-columns:repeat(4,minmax(0,1fr))}
.tile{background:var(--card);border-radius:18px;padding:22px;display:flex;flex-direction:column}.tile h3{font-size:19px;line-height:1.3;margin:0 0 8px}.tile p{margin:0;font-size:16px}
.tile .big{font-size:42px;font-weight:750;letter-spacing:-.03em;line-height:1;margin:8px 0 12px;color:var(--go);font-variant-numeric:tabular-nums}.tile .big.bad{color:var(--down)}
.tile .why{margin-top:12px;padding-top:12px;border-top:1px solid var(--line);color:var(--soft);font-size:15px}
.step{border:1px solid var(--line)}.num{width:38px;height:38px;border-radius:50%;background:var(--sun);display:grid;place-items:center;font-weight:750;margin-bottom:14px}
.step code{font-size:14px;background:#e2ecdf;border-radius:7px;padding:7px 9px;margin:10px 0;overflow-wrap:anywhere}.step button{padding:9px 14px;font-size:15px;align-self:flex-start}
.cost{background:var(--sun)}.cost .in{display:grid;grid-template-columns:auto minmax(0,1fr);gap:54px;align-items:center}
.zero{font-size:clamp(110px,19vw,210px);line-height:.85;font-weight:800;letter-spacing:-.06em}.cost h2{margin-bottom:18px}
.no{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.no div{background:#fbe3a4;border-radius:14px;padding:15px 16px;font-weight:650;line-height:1.35}
.data .tile{border-top:0;background:#e2ecdf}.code{background:var(--ink);color:#e6f0df}.code .in{display:flex;justify-content:space-between;align-items:center;gap:34px;flex-wrap:wrap}
.code h2{margin:0 0 8px}.code p{margin:0;max-width:52ch}.code .button{background:var(--sun);color:var(--ink)}
.wide+footer{margin-top:0;border:0;padding-top:30px;max-width:1124px}header:has(+.wide){max-width:1124px}
@media(max-width:860px){.wide>section{padding:46px 20px}.hero .in,.cost .in{grid-template-columns:minmax(0,1fr);gap:32px}.g3{grid-template-columns:minmax(0,1fr)}.g4{grid-template-columns:repeat(2,minmax(0,1fr))}.cost .in{gap:18px}}
@media(max-width:560px){.g4,.no{grid-template-columns:minmax(0,1fr)}.bar{grid-template-columns:92px minmax(0,1fr) 62px}}
`;

const bar = (name, before, now) => `<div class="bar"><span>${name}</span><span><i style="width:${before / 2.68}%"></i><i style="width:${now / 2.68}%"></i></span><b class="down">${now - before}</b></div>`;

export const home = () => layout("Search Console Chat: ask Claude about your Google Search data",
  "Connect Google Search Console to Claude and ask which searches bring people to your site. Completely free, with no paid version.", `<style>${HOME_CSS}</style>
<section class="hero"><div class="in"><div>
<h1>Ask Claude how your site is doing on Google</h1>
<p class="lead">Search Console Chat connects your Google Search Console account to Claude. Ask a question in plain words and Claude answers from your own search data.</p>
<p class="free">Completely free. There is no paid version.</p>
<div class="address"><code>${ADDRESS}</code><button class="copy" type="button">Copy address</button></div>
<p class="note">Paste this address into Claude as a custom connector. <a href="#connect">How to connect</a></p>
<p class="note">Rather run it yourself? <a href="${REPO}">Get the code on GitHub</a></p>
</div>
<div class="chat"><p class="you">Why did my recipe site drop this month?</p>
<div class="reply"><p><strong>Two pages lost 219 clicks between them.</strong> The sourdough guide slipped from around 4th to around 8th on Google, so start there.</p>
${bar("Sourdough", 268, 96)}${bar("Banana bread", 118, 71)}
<p class="key"><span class="sw"></span>Clicks last month &nbsp; <span class="sw now"></span>Clicks this month</p></div>
<p class="note" style="margin:0">Example with a made-up site and numbers.</p></div>
</div></section>

<section class="asks"><div class="in"><h2>What you can ask</h2><div class="grid g3">
<div class="tile"><h3>“What are my easiest wins?”</h3><p class="big">8.4</p><p>Average position for “custom birthday cakes”, just below the top results, with 2,900 impressions.</p><p class="why">Improve that page first.</p></div>
<div class="tile"><h3>“How are my sites doing this month?”</h3><p class="big">+26.5%</p><p>The bakery site grew to 1,240 clicks. The recipe site fell by 27.8%.</p><p class="why">See every site side by side.</p></div>
<div class="tile"><h3>“Is my wedding cakes page on Google?”</h3><p class="big bad">No</p><p>Google read the page on 3 March and chose not to list it.</p><p class="why">Find out why a page is missing.</p></div>
</div><p class="note">These examples use made-up sites and numbers.</p></div></section>

<section id="connect"><div class="in"><h2>Connect Search Console to Claude</h2><div class="grid g4">
<div class="tile step"><span class="num">1</span><h3>Open Connectors</h3><p>In Claude, open <a href="https://claude.ai/customize/connectors">Customize → Connectors</a> and add a custom connector.</p></div>
<div class="tile step"><span class="num">2</span><h3>Paste the address</h3><code>${ADDRESS}</code><button class="copy" type="button">Copy address</button></div>
<div class="tile step"><span class="num">3</span><h3>Sign in with Google</h3><p>Use the Google account that can see your sites in Search Console.</p></div>
<div class="tile step"><span class="num">4</span><h3>Ask Claude</h3><p>Try “How are my sites doing on Google this month?”</p></div>
</div><p class="note">On a Claude Team or Enterprise plan, an owner adds the connector first.</p></div></section>

<section class="cost"><div class="in"><div class="zero">$0</div><div><h2>Search Console Chat is completely free</h2>
<div class="no"><div>No paid version</div><div>No trial that runs out</div><div>No card or payment asked for</div></div>
<p>Everyone gets every feature. You need a Claude account, and a Google account with access to Search Console.</p></div></div></section>

<section class="data"><div class="in"><h2>What happens to your data</h2><div class="grid g3">
<div class="tile"><h3>Read-only</h3><p>Search Console Chat can view your Search Console data. It can't change anything.</p></div>
<div class="tile"><h3>Reports aren't stored</h3><p>Your numbers go from Google, through Search Console Chat, to Claude.</p></div>
<div class="tile"><h3>Google sign-in is encrypted</h3><p>Your sign-in is stored encrypted, so you don't sign in for every question. <a href="https://myaccount.google.com/connections">Remove access</a> at any time.</p></div>
</div></div></section>

<section class="code"><div class="in"><div><h2>Open source: take the code and run it yourself</h2>
<p>The code is on GitHub under the MIT license, with a setup guide.</p></div>
<a class="button" href="${REPO}">View on GitHub</a></div></section>
<script>
for(const button of document.querySelectorAll(".copy"))button.addEventListener("click",async()=>{try{await navigator.clipboard.writeText("${ADDRESS}");button.textContent="Copied"}catch{button.textContent="Select and copy it"}setTimeout(()=>button.textContent="Copy address",2000)});
</script>`, "wide");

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
