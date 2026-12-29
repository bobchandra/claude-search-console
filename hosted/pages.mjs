const REPO = "https://github.com/bobchandra/claude-search-console";
const EMAIL = "bobchandra@gmail.com";
const escape = (value) => String(value).replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

const CSS = `
@font-face{font-family:Outfit;src:url(/fonts/outfit.woff2) format("woff2");font-weight:100 900;font-display:swap}
@font-face{font-family:Figtree;src:url(/fonts/figtree.woff2) format("woff2");font-weight:300 900;font-display:swap}
*{box-sizing:border-box}
body{margin:0;background:#fdf7ee;color:#2b211d;font:18px/1.65 Figtree,system-ui,sans-serif}
body::before{content:"";display:block;height:10px;background:linear-gradient(90deg,#1a66d9 25%,#ea4335 0 50%,#fbbc05 0 75%,#34a853 0)}
main,header,footer{max-width:820px;margin:0 auto;padding:0 24px}
header{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;padding-top:24px}
.name{display:flex;align-items:center;gap:11px;font:700 21px Outfit,sans-serif;color:#2b211d;text-decoration:none}
.git{font-weight:600;color:#2b211d;border:2px solid #2b211d;border-radius:99px;padding:8px 18px;text-decoration:none}
a{color:#174ea6}a:hover{color:#0b3578}
h1{font:800 clamp(38px,6vw,60px)/1.05 Outfit,sans-serif;letter-spacing:-.03em;margin:64px 0 16px;text-wrap:balance}
h2{font:700 28px/1.2 Outfit,sans-serif;letter-spacing:-.015em;margin:48px 0 12px}
p,li{max-width:66ch}li{margin:8px 0}ul{padding-left:24px}
.note{font-size:16px;color:#56443c}
button{font:700 18px Figtree,sans-serif;border:0;border-radius:99px;min-height:52px;padding:0 28px;margin:10px 8px 0 0;background:#d97757;color:#2b140b;cursor:pointer}
button.plain{background:none;border:2px solid #2b211d;color:#2b211d}
button:focus-visible,a:focus-visible{outline:3px solid #174ea6;outline-offset:3px}
footer{margin-top:72px;padding-top:24px;padding-bottom:44px;border-top:2px solid #efdfcd;font-size:16px;color:#56443c}
.small{max-width:640px}.small h1{font-size:clamp(32px,5vw,44px)}
`;

const layout = (title, description, body, small = false) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><link rel="icon" href="/icon.svg" type="image/svg+xml"><meta name="description" content="${description}"><style>${CSS}</style></head><body>
<header><a class="name" href="/"><svg aria-hidden="true" width="38" height="34" viewBox="0 0 38 34"><path fill="#d97757" d="M8 0h22a8 8 0 0 1 8 8v11a8 8 0 0 1-8 8H17l-9 7v-7a8 8 0 0 1-8-8V8a8 8 0 0 1 8-8Z"></path><path fill="#fff8ee" d="M9 14h4v7H9zM17 10h4v11h-4zM25 6h4v15h-4z"></path></svg>Search Console Chat</a><a class="git" href="${REPO}">Open source on GitHub</a></header>
<main${small ? ' class="small"' : ""}>${body}</main>
<footer><p><a href="/privacy">Privacy</a> &nbsp; <a href="/terms">Terms</a> &nbsp; <a href="mailto:${EMAIL}">Contact</a></p>
<p>Completely free. Built by <a href="https://bobchandra.com">Bob Chandra</a>. Search Console Chat is an independent project and isn't affiliated with Google or Anthropic.</p></footer>
</body></html>`;

export const privacy = () => layout("Privacy policy | Search Console Chat", "What Google user data Search Console Chat accesses, and how it is used, stored, shared and deleted.", `
<h1>Privacy policy</h1><p class="note">Effective 29 December 2026</p>
<p>Search Console Chat is a free service run by Bob Chandra. It connects your Google Search Console account to Claude, the AI assistant made by Anthropic, so Claude can answer questions about how your websites do on Google Search.</p>
<p>This policy explains what data the service at searchconsolechat.com accesses, how that data is used, stored, shared and protected, and how you can delete it. If you run your own copy of the open source code, your copy uses your own Google app and this policy doesn't cover it.</p>
<h2>Google user data we access</h2>
<p>When you sign in with Google, you are asked for one permission: to view Search Console data for your verified sites (<code>webmasters.readonly</code>). It is read-only. The service can't change, add or delete anything in your Search Console account.</p>
<p>With that permission, the service can read:</p>
<ul><li><strong>Your list of sites:</strong> the websites in your Search Console account and your permission level for each one.</li>
<li><strong>Search performance reports:</strong> searches, page addresses, countries, devices, dates, clicks, impressions, click rates and average positions.</li>
<li><strong>Page indexing results:</strong> whether a page you ask about is on Google, when Google last read it, and any problem Google reports.</li>
<li><strong>Sitemaps:</strong> their addresses, when Google last read them, and any errors or warnings.</li></ul>
<p>The service doesn't ask Google for your name, email address, profile picture, contacts, Gmail, Drive files or any other Google data. Google gives the service a sign-in token, which lets it make these requests for you. The service never sees your Google password.</p>
<h2>How we use Google user data</h2>
<p>Search Console data is used for one purpose: to answer the questions you ask in the app you connected. When you ask a question that needs your data, the connected app sends a request to the service. The service gets the matching report from Google, works out totals or comparisons where needed, and returns the result to the app.</p>
<p>Your sign-in token is used only to make those requests and to check that you still allow access. The service doesn't use your data for advertising, profiling, market research or credit decisions, and doesn't use it to develop, improve or train AI models.</p>
<h2>What we store, and for how long</h2>
<ul><li><strong>Your Google sign-in token:</strong> stored encrypted, so you don't have to sign in for every question. It is deleted when the connection ends.</li>
<li><strong>A random number</strong> that identifies the connection. It isn't linked to your name or email address.</li>
<li><strong>Technical details of the app you connected,</strong> such as its name and return address.</li></ul>
<p>A connection ends after 90 days without use, and its stored token is then deleted. Search Console reports are not saved to storage: they are held in memory only while your request is being answered. The service keeps no log of your questions or of the results.</p>
<h2>Who we share data with</h2>
<ul><li><strong>The app you connect,</strong> normally Claude, made by Anthropic, receives the results of the questions you ask. The app's own privacy policy covers what happens to them there. See <a href="https://www.anthropic.com/legal/privacy">Anthropic's privacy policy</a>.</li>
<li><strong>Cloudflare</strong> hosts the service and its encrypted storage, and processes data only to run them.</li></ul>
<p>Your data is never sold, rented or given to advertisers or data brokers. Nobody reads your Google user data, unless you ask for help and agree to it, it is needed for a security investigation, or the law requires it.</p>
<h2>How we protect data</h2>
<ul><li>All connections to the service, to Google and to the connected app use encrypted HTTPS.</li>
<li>Your Google sign-in token is encrypted before it is stored, with a key that belongs to your connection.</li>
<li>The service asks Google for read-only access and nothing more.</li>
<li>The code is <a href="${REPO}">open source</a>, so anyone can check how it works.</li></ul>
<h2>How to remove access and delete your data</h2>
<ul><li><strong>Stop access:</strong> remove Search Console Chat from your <a href="https://myaccount.google.com/connections">Google account connections</a>. The service can no longer read your data after that. You can also remove the connector in Claude.</li>
<li><strong>Automatic deletion:</strong> once access is removed at Google, the stored token is deleted the next time the connected app tries to renew the connection, or after 90 days without use.</li></ul>
<p>For any question about deleting your data, email <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>
<h2>Google API Services User Data Policy</h2>
<p>Search Console Chat's use and transfer to any other app of information received from Google APIs will adhere to the <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>, including the Limited Use requirements.</p>
<h2>Cookies and website visitors</h2>
<p>This website has no advertising and no visitor tracking. Cookies are set only while you connect an app, to keep the sign-in secure, and they expire shortly after. Cloudflare handles technical details such as your IP address in order to deliver the pages and block attacks.</p>
<h2>Children</h2>
<p>The service is meant for people who manage websites. It isn't directed at children under 13.</p>
<h2>Changes to this policy</h2><p>Changes will be posted on this page with a new date. If the service ever needs to use Google user data in a new way, you will be asked to agree first.</p>
<h2>Contact</h2><p>Search Console Chat is run by Bob Chandra. For privacy questions or requests, email <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>`);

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
