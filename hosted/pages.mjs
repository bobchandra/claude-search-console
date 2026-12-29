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

export const privacy = () => layout("Privacy policy | Search Console Chat", "What Search Console Chat reads, stores and shares.", `
<h1>Privacy policy</h1><p class="note">Effective 29 December 2026</p>
<p>Search Console Chat is run by Bob Chandra. It lets Claude answer questions using your Google Search Console data. This policy covers the hosted service at searchconsolechat.com.</p>
<h2>What the service reads from Google</h2>
<ul><li><strong>Search Console data, read-only:</strong> your list of sites, search performance reports, page indexing results and sitemaps. The service reads them only when you ask Claude something that needs them.</li></ul>
<p>The service doesn't ask Google for your name, email address or account ID.</p>
<h2>What the service stores</h2>
<ul><li>Your Google sign-in token, encrypted.</li><li>A random number that identifies the connection.</li><li>Technical details of the app you connected, such as its name and return address.</li></ul>
<p>Search Console reports are not stored, and request logging is turned off. Stored connections are deleted after 90 days without use.</p>
<h2>Who receives your data</h2>
<ul><li><strong>The app you connect,</strong> normally Claude, made by Anthropic, receives the results you ask for. Its own privacy policy applies from there.</li>
<li><strong>Cloudflare</strong> hosts the service and its encrypted storage.</li></ul>
<p>Your data is never sold, used for advertising, or used by this service to train AI models. Nobody reads it, unless you ask for help and agree, or the law requires it.</p>
<h2>Google's user data policy</h2>
<p>Search Console Chat's use and transfer to any other app of information received from Google APIs will adhere to the <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>, including the Limited Use requirements.</p>
<h2>How to remove access</h2>
<p>Remove Search Console Chat from your <a href="https://myaccount.google.com/connections">Google account connections</a>. The service can no longer read your data after that. The stored connection is deleted the next time the connected app tries to renew it, or after 90 days without use.</p>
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
