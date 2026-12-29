// The home page, made from the Claude Design file "Search Console Chat home page".
export const landing = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Search Console Chat: ask Claude about your Google Search data</title>
<meta name="description" content="Connect Google Search Console to Claude and ask which searches bring people to your site. Completely free, with no paid version.">
<link rel="canonical" href="https://searchconsolechat.com/"><link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/outfit.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/fonts/figtree.woff2" as="font" type="font/woff2" crossorigin>
<style>
@font-face{font-family:Outfit;src:url(/fonts/outfit.woff2) format("woff2");font-weight:100 900;font-display:swap}
@font-face{font-family:Figtree;src:url(/fonts/figtree.woff2) format("woff2");font-weight:300 900;font-display:swap}
html{scroll-behavior:smooth}body{margin:0;background:#fdf7ee}a{color:#174ea6}a:hover{color:#0b3578}[hidden]{display:none!important}
.panel{display:flex;flex-direction:column;gap:26px}
.pill{background:#1a66d9;color:#fff}.pill[aria-pressed=true]{background:#fbbc05;color:#2b211d}
button:focus-visible,a:focus-visible{outline:3px solid #174ea6;outline-offset:3px}
@keyframes rise{from{transform:translateY(60px)}}@keyframes glow{50%{opacity:.35}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}html{scroll-behavior:auto}}
</style></head><body>
<div style="font-family: Figtree, system-ui, sans-serif; color: #2b211d; background: #fdf7ee; font-size: 18px; line-height: 1.55; overflow-x: clip">
<section style="position: relative; background: #fdf7ee; padding: 0 0 440px; overflow: hidden">
<svg aria-hidden="true" width="3200" height="1040" viewBox="0 0 3200 1040" style="position: absolute; left: 50%; top: 0; margin-left: -1600px; max-width: none">
<rect x="0" y="0" width="80" height="80" fill="#d9efdf"></rect>
<rect x="160" y="0" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="320" y="0" width="80" height="80" fill="#d9efdf"></rect>
<rect x="480" y="0" width="80" height="80" fill="#fde4e0"></rect>
<rect x="640" y="0" width="80" height="80" fill="#fdeebf"></rect>
<rect x="800" y="0" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="960" y="0" width="80" height="80" fill="#fde4e0"></rect>
<rect x="1120" y="0" width="80" height="80" fill="#dfeafb"></rect>
<rect x="1280" y="0" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="1440" y="0" width="80" height="80" fill="#fdeebf"></rect>
<rect x="1600" y="0" width="80" height="80" fill="#fde4e0"></rect>
<rect x="1760" y="0" width="80" height="80" fill="#dfeafb"></rect>
<rect x="1920" y="0" width="80" height="80" fill="#fde4e0"></rect>
<rect x="2080" y="0" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="2240" y="0" width="80" height="80" fill="#d9efdf"></rect>
<rect x="2400" y="0" width="80" height="80" fill="#fde4e0"></rect>
<rect x="2560" y="0" width="80" height="80" fill="#dfeafb"></rect>
<rect x="2720" y="0" width="80" height="80" fill="#fde4e0"></rect>
<rect x="2880" y="0" width="80" height="80" fill="#dfeafb"></rect>
<rect x="3040" y="0" width="80" height="80" fill="#fde4e0"></rect>
<rect x="80" y="80" width="80" height="80" fill="#dfeafb"></rect>
<rect x="240" y="80" width="80" height="80" fill="#fde4e0"></rect>
<rect x="400" y="80" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="560" y="80" width="80" height="80" fill="#dfeafb"></rect>
<rect x="720" y="80" width="80" height="80" fill="#d9efdf"></rect>
<rect x="880" y="80" width="80" height="80" fill="#fdeebf"></rect>
<rect x="1040" y="80" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="1200" y="80" width="80" height="80" fill="#d9efdf"></rect>
<rect x="1360" y="80" width="80" height="80" fill="#dfeafb"></rect>
<rect x="1520" y="80" width="80" height="80" fill="#d9efdf"></rect>
<rect x="1680" y="80" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="1840" y="80" width="80" height="80" fill="#d9efdf"></rect>
<rect x="2000" y="80" width="80" height="80" fill="#dfeafb"></rect>
<rect x="2160" y="80" width="80" height="80" fill="#fde4e0"></rect>
<rect x="2320" y="80" width="80" height="80" fill="#fdeebf"></rect>
<rect x="2480" y="80" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="2640" y="80" width="80" height="80" fill="#d9efdf"></rect>
<rect x="2800" y="80" width="80" height="80" fill="#fdeebf"></rect>
<rect x="2960" y="80" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="3120" y="80" width="80" height="80" fill="#fdeebf"></rect>
<rect x="0" y="160" width="80" height="80" fill="#fdeebf"></rect>
<rect x="160" y="160" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="320" y="160" width="80" height="80" fill="#dfeafb"></rect>
<rect x="480" y="160" width="80" height="80" fill="#fde4e0"></rect>
<rect x="640" y="160" width="80" height="80" fill="#fdeebf"></rect>
<rect x="800" y="160" width="80" height="80" fill="#fde4e0"></rect>
<rect x="960" y="160" width="80" height="80" fill="#dfeafb"></rect>
<rect x="1120" y="160" width="80" height="80" fill="#fdeebf"></rect>
<rect x="1280" y="160" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="1440" y="160" width="80" height="80" fill="#fde4e0"></rect>
<rect x="1600" y="160" width="80" height="80" fill="#dfeafb"></rect>
<rect x="1760" y="160" width="80" height="80" fill="#fde4e0"></rect>
<rect x="1920" y="160" width="80" height="80" fill="#fdeebf"></rect>
<rect x="2080" y="160" width="80" height="80" fill="#d9efdf"></rect>
<rect x="2240" y="160" width="80" height="80" fill="#dfeafb"></rect>
<rect x="2400" y="160" width="80" height="80" fill="#d9efdf"></rect>
<rect x="2560" y="160" width="80" height="80" fill="#fde4e0"></rect>
<rect x="2720" y="160" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="2880" y="160" width="80" height="80" fill="#fde4e0"></rect>
<rect x="3040" y="160" width="80" height="80" fill="#dfeafb"></rect>
<rect x="80" y="240" width="80" height="80" fill="#d9efdf"></rect>
<rect x="240" y="240" width="80" height="80" fill="#fde4e0"></rect>
<rect x="400" y="240" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="560" y="240" width="80" height="80" fill="#d9efdf"></rect>
<rect x="720" y="240" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="880" y="240" width="80" height="80" fill="#fdeebf"></rect>
<rect x="1040" y="240" width="80" height="80" fill="#d9efdf"></rect>
<rect x="1200" y="240" width="80" height="80" fill="#fde4e0"></rect>
<rect x="1360" y="240" width="80" height="80" fill="#dfeafb"></rect>
<rect x="1520" y="240" width="80" height="80" fill="#d9efdf"></rect>
<rect x="1680" y="240" width="80" height="80" fill="#fdeebf"></rect>
<rect x="1840" y="240" width="80" height="80" fill="#dfeafb"></rect>
<rect x="2000" y="240" width="80" height="80" fill="#fde4e0"></rect>
<rect x="2160" y="240" width="80" height="80" fill="#fdeebf"></rect>
<rect x="2320" y="240" width="80" height="80" fill="#fde4e0"></rect>
<rect x="2480" y="240" width="80" height="80" fill="#dfeafb"></rect>
<rect x="2640" y="240" width="80" height="80" fill="#d9efdf"></rect>
<rect x="2800" y="240" width="80" height="80" fill="#fdeebf"></rect>
<rect x="2960" y="240" width="80" height="80" fill="#d9efdf"></rect>
<rect x="3120" y="240" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="0" y="320" width="80" height="80" fill="#fde4e0"></rect>
<rect x="160" y="320" width="80" height="80" fill="#fdeebf"></rect>
<rect x="320" y="320" width="80" height="80" fill="#dfeafb"></rect>
<rect x="480" y="320" width="80" height="80" fill="#fde4e0"></rect>
<rect x="640" y="320" width="80" height="80" fill="#fdeebf"></rect>
<rect x="800" y="320" width="80" height="80" fill="#d9efdf"></rect>
<rect x="960" y="320" width="80" height="80" fill="#fde4e0"></rect>
<rect x="1120" y="320" width="80" height="80" fill="#dfeafb"></rect>
<rect x="1280" y="320" width="80" height="80" fill="#d9efdf"></rect>
<rect x="1440" y="320" width="80" height="80" fill="#fdeebf"></rect>
<rect x="1600" y="320" width="80" height="80" fill="#dfeafb"></rect>
<rect x="1760" y="320" width="80" height="80" fill="#fde4e0"></rect>
<rect x="1920" y="320" width="80" height="80" fill="#d9efdf"></rect>
<rect x="2080" y="320" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="2240" y="320" width="80" height="80" fill="#dfeafb"></rect>
<rect x="2400" y="320" width="80" height="80" fill="#fdeebf"></rect>
<rect x="2560" y="320" width="80" height="80" fill="#fde4e0"></rect>
<rect x="2720" y="320" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="2880" y="320" width="80" height="80" fill="#dfeafb"></rect>
<rect x="3040" y="320" width="80" height="80" fill="#fde4e0"></rect>
<rect x="80" y="400" width="80" height="80" fill="#dfeafb"></rect>
<rect x="240" y="400" width="80" height="80" fill="#fde4e0"></rect>
<rect x="400" y="400" width="80" height="80" fill="#d9efdf"></rect>
<rect x="560" y="400" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="720" y="400" width="80" height="80" fill="#dfeafb"></rect>
<rect x="880" y="400" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="1040" y="400" width="80" height="80" fill="#d9efdf"></rect>
<rect x="1200" y="400" width="80" height="80" fill="#fdeebf"></rect>
<rect x="1360" y="400" width="80" height="80" fill="#dfeafb"></rect>
<rect x="1520" y="400" width="80" height="80" fill="#fde4e0"></rect>
<rect x="1680" y="400" width="80" height="80" fill="#fdeebf"></rect>
<rect x="1840" y="400" width="80" height="80" fill="#dfeafb"></rect>
<rect x="2000" y="400" width="80" height="80" fill="#fde4e0"></rect>
<rect x="2160" y="400" width="80" height="80" fill="#fdeebf"></rect>
<rect x="2320" y="400" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="2480" y="400" width="80" height="80" fill="#d9efdf"></rect>
<rect x="2640" y="400" width="80" height="80" fill="#fdeebf"></rect>
<rect x="2800" y="400" width="80" height="80" fill="#d9efdf"></rect>
<rect x="2960" y="400" width="80" height="80" fill="#fdeebf"></rect>
<rect x="3120" y="400" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="0" y="480" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="160" y="480" width="80" height="80" fill="#fdeebf"></rect>
<rect x="320" y="480" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="480" y="480" width="80" height="80" fill="#dfeafb"></rect>
<rect x="640" y="480" width="80" height="80" fill="#d9efdf"></rect>
<rect x="800" y="480" width="80" height="80" fill="#fde4e0"></rect>
<rect x="960" y="480" width="80" height="80" fill="#fdeebf"></rect>
<rect x="1120" y="480" width="80" height="80" fill="#dfeafb"></rect>
<rect x="1280" y="480" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="1440" y="480" width="80" height="80" fill="#fdeebf"></rect>
<rect x="1600" y="480" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="1760" y="480" width="80" height="80" fill="#fde4e0"></rect>
<rect x="1920" y="480" width="80" height="80" fill="#fdeebf"></rect>
<rect x="2080" y="480" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="2240" y="480" width="80" height="80" fill="#d9efdf"></rect>
<rect x="2400" y="480" width="80" height="80" fill="#fdeebf"></rect>
<rect x="2560" y="480" width="80" height="80" fill="#dfeafb"></rect>
<rect x="2720" y="480" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="2880" y="480" width="80" height="80" fill="#fde4e0"></rect>
<rect x="3040" y="480" width="80" height="80" fill="#dfeafb"></rect>
<rect x="80" y="560" width="80" height="80" fill="#fde4e0"></rect>
<rect x="240" y="560" width="80" height="80" fill="#dfeafb"></rect>
<rect x="400" y="560" width="80" height="80" fill="#fde4e0"></rect>
<rect x="560" y="560" width="80" height="80" fill="#fdeebf"></rect>
<rect x="720" y="560" width="80" height="80" fill="#dfeafb"></rect>
<rect x="880" y="560" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="1040" y="560" width="80" height="80" fill="#fde4e0"></rect>
<rect x="1200" y="560" width="80" height="80" fill="#d9efdf"></rect>
<rect x="1360" y="560" width="80" height="80" fill="#fde4e0"></rect>
<rect x="1520" y="560" width="80" height="80" fill="#d9efdf"></rect>
<rect x="1680" y="560" width="80" height="80" fill="#fdeebf"></rect>
<rect x="1840" y="560" width="80" height="80" fill="#d9efdf"></rect>
<rect x="2000" y="560" width="80" height="80" fill="#dfeafb"></rect>
<rect x="2160" y="560" width="80" height="80" fill="#fde4e0"></rect>
<rect x="2320" y="560" width="80" height="80" fill="#dfeafb"></rect>
<rect x="2480" y="560" width="80" height="80" fill="#fde4e0"></rect>
<rect x="2640" y="560" width="80" height="80" fill="#d9efdf"></rect>
<rect x="2800" y="560" width="80" height="80" fill="#dfeafb"></rect>
<rect x="2960" y="560" width="80" height="80" fill="#d9efdf"></rect>
<rect x="3120" y="560" width="80" height="80" fill="#fde4e0"></rect>
<rect x="0" y="640" width="80" height="80" fill="#fdeebf"></rect>
<rect x="160" y="640" width="80" height="80" fill="#d9efdf"></rect>
<rect x="320" y="640" width="80" height="80" fill="#fdeebf"></rect>
<rect x="480" y="640" width="80" height="80" fill="#d9efdf"></rect>
<rect x="640" y="640" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="800" y="640" width="80" height="80" fill="#fdeebf"></rect>
<rect x="960" y="640" width="80" height="80" fill="#dfeafb"></rect>
<rect x="1120" y="640" width="80" height="80" fill="#fdeebf"></rect>
<rect x="1280" y="640" width="80" height="80" fill="#dfeafb"></rect>
<rect x="1440" y="640" width="80" height="80" fill="#fdeebf"></rect>
<rect x="1600" y="640" width="80" height="80" fill="#fde4e0"></rect>
<rect x="1760" y="640" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="1920" y="640" width="80" height="80" fill="#fde4e0"></rect>
<rect x="2080" y="640" width="80" height="80" fill="#fdeebf"></rect>
<rect x="2240" y="640" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="2400" y="640" width="80" height="80" fill="#fdeebf"></rect>
<rect x="2560" y="640" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="2720" y="640" width="80" height="80" fill="#fdeebf"></rect>
<rect x="2880" y="640" width="80" height="80" fill="#fde4e0"></rect>
<rect x="3040" y="640" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="80" y="720" width="80" height="80" fill="#dfeafb"></rect>
<rect x="240" y="720" width="80" height="80" fill="#fde4e0"></rect>
<rect x="400" y="720" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="560" y="720" width="80" height="80" fill="#fde4e0"></rect>
<rect x="720" y="720" width="80" height="80" fill="#d9efdf"></rect>
<rect x="880" y="720" width="80" height="80" fill="#fde4e0"></rect>
<rect x="1040" y="720" width="80" height="80" fill="#d9efdf"></rect>
<rect x="1200" y="720" width="80" height="80" fill="#fde4e0"></rect>
<rect x="1360" y="720" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="1520" y="720" width="80" height="80" fill="#dfeafb"></rect>
<rect x="1680" y="720" width="80" height="80" fill="#d9efdf"></rect>
<rect x="1840" y="720" width="80" height="80" fill="#fdeebf"></rect>
<rect x="2000" y="720" width="80" height="80" fill="#dfeafb"></rect>
<rect x="2160" y="720" width="80" height="80" fill="#fde4e0"></rect>
<rect x="2320" y="720" width="80" height="80" fill="#dfeafb"></rect>
<rect x="2480" y="720" width="80" height="80" fill="#d9efdf"></rect>
<rect x="2640" y="720" width="80" height="80" fill="#fde4e0"></rect>
<rect x="2800" y="720" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="2960" y="720" width="80" height="80" fill="#dfeafb"></rect>
<rect x="3120" y="720" width="80" height="80" fill="#d9efdf"></rect>
<rect x="0" y="800" width="80" height="80" fill="#fdeebf"></rect>
<rect x="160" y="800" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="320" y="800" width="80" height="80" fill="#fdeebf"></rect>
<rect x="480" y="800" width="80" height="80" fill="#dfeafb"></rect>
<rect x="640" y="800" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="800" y="800" width="80" height="80" fill="#dfeafb"></rect>
<rect x="960" y="800" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="1120" y="800" width="80" height="80" fill="#dfeafb"></rect>
<rect x="1280" y="800" width="80" height="80" fill="#d9efdf"></rect>
<rect x="1440" y="800" width="80" height="80" fill="#fde4e0"></rect>
<rect x="1600" y="800" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="1760" y="800" width="80" height="80" fill="#fde4e0"></rect>
<rect x="1920" y="800" width="80" height="80" fill="#d9efdf"></rect>
<rect x="2080" y="800" width="80" height="80" fill="#fdeebf"></rect>
<rect x="2240" y="800" width="80" height="80" fill="#d9efdf"></rect>
<rect x="2400" y="800" width="80" height="80" fill="#fde4e0"></rect>
<rect x="2560" y="800" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="2720" y="800" width="80" height="80" fill="#dfeafb"></rect>
<rect x="2880" y="800" width="80" height="80" fill="#fdeebf"></rect>
<rect x="3040" y="800" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="80" y="880" width="80" height="80" fill="#d9efdf"></rect>
<rect x="240" y="880" width="80" height="80" fill="#fde4e0"></rect>
<rect x="400" y="880" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="560" y="880" width="80" height="80" fill="#d9efdf"></rect>
<rect x="720" y="880" width="80" height="80" fill="#fdeebf"></rect>
<rect x="880" y="880" width="80" height="80" fill="#d9efdf"></rect>
<rect x="1040" y="880" width="80" height="80" fill="#fdeebf"></rect>
<rect x="1200" y="880" width="80" height="80" fill="#fde4e0"></rect>
<rect x="1360" y="880" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="1520" y="880" width="80" height="80" fill="#d9efdf"></rect>
<rect x="1680" y="880" width="80" height="80" fill="#dfeafb"></rect>
<rect x="1840" y="880" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="2000" y="880" width="80" height="80" fill="#dfeafb"></rect>
<rect x="2160" y="880" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="2320" y="880" width="80" height="80" fill="#dfeafb"></rect>
<rect x="2480" y="880" width="80" height="80" fill="#fdeebf"></rect>
<rect x="2640" y="880" width="80" height="80" fill="#fde4e0"></rect>
<rect x="2800" y="880" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="2960" y="880" width="80" height="80" fill="#d9efdf"></rect>
<rect x="3120" y="880" width="80" height="80" fill="#fdeebf"></rect>
<rect x="0" y="960" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="160" y="960" width="80" height="80" fill="#fdeebf"></rect>
<rect x="320" y="960" width="80" height="80" fill="#dfeafb"></rect>
<rect x="480" y="960" width="80" height="80" fill="#fdeebf"></rect>
<rect x="640" y="960" width="80" height="80" fill="#fde4e0"></rect>
<rect x="800" y="960" width="80" height="80" fill="#dfeafb"></rect>
<rect x="960" y="960" width="80" height="80" fill="#fde4e0"></rect>
<rect x="1120" y="960" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="1280" y="960" width="80" height="80" fill="#dfeafb"></rect>
<rect x="1440" y="960" width="80" height="80" fill="#fdeebf"></rect>
<rect x="1600" y="960" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="1760" y="960" width="80" height="80" fill="#fdeebf"></rect>
<rect x="1920" y="960" width="80" height="80" fill="#fde4e0"></rect>
<rect x="2080" y="960" width="80" height="80" fill="#d9efdf"></rect>
<rect x="2240" y="960" width="80" height="80" fill="#fdeebf"></rect>
<rect x="2400" y="960" width="80" height="80" fill="#f9e1d5"></rect>
<rect x="2560" y="960" width="80" height="80" fill="#d9efdf"></rect>
<rect x="2720" y="960" width="80" height="80" fill="#dfeafb"></rect>
<rect x="2880" y="960" width="80" height="80" fill="#fdeebf"></rect>
<rect x="3040" y="960" width="80" height="80" fill="#dfeafb"></rect>
<g transform="translate(960 80)"><rect width="80" height="80" fill="#1a66d9"></rect><circle cx="35" cy="35" r="15" fill="none" stroke="#fff" stroke-width="7"></circle><path d="M46 46l15 15" stroke="#fff" stroke-width="8" stroke-linecap="round"></path></g>
<g transform="translate(1040 160)"><rect width="80" height="80" fill="#fbbc05"></rect><path fill="none" stroke="#2b211d" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" d="M18 56l16-17 11 10 18-25M47 22h17v17"></path></g>
<g transform="translate(960 240)" style="animation: glow 7s ease-in-out 3.4s infinite"><rect width="80" height="80" fill="#ea4335"></rect></g>
<g transform="translate(1040 320)"><rect width="80" height="80" fill="#34a853"></rect><path fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" d="M20 42l14 14 27-31"></path></g>
<g transform="translate(960 400)"><rect width="80" height="80" fill="#d97757"></rect><path fill="#fff" d="M22 18h36a8 8 0 0 1 8 8v18a8 8 0 0 1-8 8H38L26 63V52h-4a8 8 0 0 1-8-8V26a8 8 0 0 1 8-8Z"></path></g>
<g transform="translate(1040 480)" style="animation: glow 6s ease-in-out 5.5s infinite"><rect width="80" height="80" fill="#1a66d9"></rect></g>
<g transform="translate(2160 80)"><rect width="80" height="80" fill="#fbbc05"></rect><path fill="none" stroke="#2b211d" stroke-width="8" stroke-linecap="round" d="M28 31a12 12 0 1 1 18 10c-5 3-6 5-6 9"></path><circle cx="40" cy="62" r="5" fill="#2b211d"></circle></g>
<g transform="translate(2080 160)" style="animation: glow 8s ease-in-out 2.9s infinite"><rect width="80" height="80" fill="#34a853"></rect></g>
<g transform="translate(2160 240)"><rect width="80" height="80" fill="#1a66d9"></rect><path fill="#fff" d="M18 44h11v18H18zM35 32h11v30H35zM52 18h11v44H52z"></path></g>
<g transform="translate(2080 320)"><rect width="80" height="80" fill="#ea4335"></rect><path fill="#fff" d="M22 18h36a8 8 0 0 1 8 8v18a8 8 0 0 1-8 8H38L26 63V52h-4a8 8 0 0 1-8-8V26a8 8 0 0 1 8-8Z"></path></g>
<g transform="translate(2160 400)" style="animation: glow 7s ease-in-out 5.0s infinite"><rect width="80" height="80" fill="#fbbc05"></rect></g>
<g transform="translate(2080 480)"><rect width="80" height="80" fill="#d97757"></rect><circle cx="35" cy="35" r="15" fill="none" stroke="#fff" stroke-width="7"></circle><path d="M46 46l15 15" stroke="#fff" stroke-width="8" stroke-linecap="round"></path></g>
<g transform="translate(880 160)" style="animation: glow 5s ease-in-out 2.4s infinite"><rect width="80" height="80" fill="#d97757"></rect></g>
<g transform="translate(880 320)"><rect width="80" height="80" fill="#fbbc05"></rect><path fill="none" stroke="#2b211d" stroke-width="8" stroke-linecap="round" d="M28 31a12 12 0 1 1 18 10c-5 3-6 5-6 9"></path><circle cx="40" cy="62" r="5" fill="#2b211d"></circle></g>
<g transform="translate(800 80)" style="animation: glow 7s ease-in-out 5.8s infinite"><rect width="80" height="80" fill="#34a853"></rect></g>
<g transform="translate(800 240)"><rect width="80" height="80" fill="#1a66d9"></rect><path fill="#fff" d="M18 44h11v18H18zM35 32h11v30H35zM52 18h11v44H52z"></path></g>
<g transform="translate(800 400)" style="animation: glow 5s ease-in-out 3.2s infinite"><rect width="80" height="80" fill="#ea4335"></rect></g>
<g transform="translate(880 480)" style="animation: glow 6s ease-in-out 1.9s infinite"><rect width="80" height="80" fill="#34a853"></rect></g>
<g transform="translate(720 160)"><rect width="80" height="80" fill="#ea4335"></rect><path fill="#fff" d="M22 18h36a8 8 0 0 1 8 8v18a8 8 0 0 1-8 8H38L26 63V52h-4a8 8 0 0 1-8-8V26a8 8 0 0 1 8-8Z"></path></g>
<g transform="translate(720 320)" style="animation: glow 8s ease-in-out 5.3s infinite"><rect width="80" height="80" fill="#1a66d9"></rect></g>
<g transform="translate(640 240)" style="animation: glow 5s ease-in-out 4.0s infinite"><rect width="80" height="80" fill="#fbbc05"></rect></g>
<g transform="translate(640 400)"><rect width="80" height="80" fill="#34a853"></rect><path fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" d="M20 42l14 14 27-31"></path></g>
<g transform="translate(2240 160)"><rect width="80" height="80" fill="#ea4335"></rect><path fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" d="M18 56l16-17 11 10 18-25M47 22h17v17"></path></g>
<g transform="translate(2240 320)"><rect width="80" height="80" fill="#34a853"></rect><path fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" d="M20 42l14 14 27-31"></path></g>
<g transform="translate(2320 80)" style="animation: glow 5s ease-in-out 4.8s infinite"><rect width="80" height="80" fill="#1a66d9"></rect></g>
<g transform="translate(2320 240)"><rect width="80" height="80" fill="#d97757"></rect><path fill="#fff" d="M22 18h36a8 8 0 0 1 8 8v18a8 8 0 0 1-8 8H38L26 63V52h-4a8 8 0 0 1-8-8V26a8 8 0 0 1 8-8Z"></path></g>
<g transform="translate(2320 400)" style="animation: glow 7s ease-in-out 2.2s infinite"><rect width="80" height="80" fill="#1a66d9"></rect></g>
<g transform="translate(2240 480)" style="animation: glow 8s ease-in-out 0.9s infinite"><rect width="80" height="80" fill="#ea4335"></rect></g>
<g transform="translate(2400 160)" style="animation: glow 5s ease-in-out 5.6s infinite"><rect width="80" height="80" fill="#fbbc05"></rect></g>
<g transform="translate(2400 320)"><rect width="80" height="80" fill="#1a66d9"></rect><circle cx="35" cy="35" r="15" fill="none" stroke="#fff" stroke-width="7"></circle><path d="M46 46l15 15" stroke="#fff" stroke-width="8" stroke-linecap="round"></path></g>
<g transform="translate(2480 240)" style="animation: glow 7s ease-in-out 3.0s infinite"><rect width="80" height="80" fill="#34a853"></rect></g>
<g transform="translate(2480 400)" style="animation: glow 8s ease-in-out 1.7s infinite"><rect width="80" height="80" fill="#ea4335"></rect></g>
</svg>
<div aria-hidden="true" style="position: absolute; left: 50%; top: 80px; width: 1000px; height: 760px; margin-left: -500px; background: radial-gradient(closest-side, #fdf7eee6 0, #fdf7eecc 62%, #fdf7ee00 100%)"></div>
<svg aria-hidden="true" viewBox="0 0 1360 520" preserveAspectRatio="none" style="position: absolute; left: 0; bottom: 0; width: 100%; height: 520px">
<path style="animation: rise 1.1s ease-out" fill="#fbbc05" d="M0 250 C110 230 150 120 270 130 S430 260 540 220 S700 70 820 96 S1010 230 1110 170 S1280 20 1360 40 V520 H0Z"></path>
<path style="animation: rise 1.3s ease-out" fill="#ea4335" d="M0 330 C120 350 190 230 310 236 S500 350 610 316 S780 190 900 204 S1100 330 1190 280 S1310 170 1360 164 V520 H0Z"></path>
<path style="animation: rise 1.5s ease-out" fill="#34a853" d="M0 396 C140 330 220 330 330 356 S540 430 660 384 S860 296 960 316 S1160 410 1240 360 S1330 300 1360 290 V520 H0Z"></path>
<path style="animation: rise 1.7s ease-out" fill="#1a66d9" d="M0 452 C130 410 240 420 370 440 S600 470 730 440 S930 384 1040 400 S1230 450 1360 392 V520 H0Z"></path>
</svg>
<div style="position: relative; max-width: 1180px; margin: 0 auto; padding: 24px 24px 0">
<header style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px">
<a href="#top" style="display: flex; align-items: center; gap: 11px; font-family: Outfit, sans-serif; font-weight: 700; font-size: 21px; color: #2b211d; text-decoration: none">
<svg aria-hidden="true" width="38" height="34" viewBox="0 0 38 34"><path fill="#d97757" d="M8 0h22a8 8 0 0 1 8 8v11a8 8 0 0 1-8 8H17l-9 7v-7a8 8 0 0 1-8-8V8a8 8 0 0 1 8-8Z"></path><path fill="#fff8ee" d="M9 14h4v7H9zM17 10h4v11h-4zM25 6h4v15h-4z"></path></svg>
Search Console Chat</a>
<a href="https://github.com/bobchandra/claude-search-console" style="font-weight: 600; color: #2b211d; border: 2px solid #2b211d; border-radius: 99px; padding: 8px 18px; text-decoration: none">Open source on GitHub</a>
</header>
<div id="top" style="text-align: center; padding-top: clamp(16px, 3.4vh, 44px); display: flex; flex-direction: column; align-items: center; gap: clamp(12px, 2.2vh, 20px)">
<p style="margin: 0; background: #2b211d; color: #fff3dc; border-radius: 34px; padding: clamp(6px, 1.3vh, 12px) 30px clamp(8px, 1.5vh, 14px) 24px; display: flex; align-items: center; gap: 18px; text-align: left; box-shadow: 0 12px 30px #6b3a2433"><span style="font-family: Outfit, sans-serif; font-weight: 800; font-size: clamp(50px, min(7vw, 9.5vh), 84px); line-height: 1; letter-spacing: -0.05em; color: #fbbc05">$0</span><span style="font-weight: 700; font-size: clamp(18px, 2vw, 22px); line-height: 1.25">Completely free.<br>There is no paid version.</span></p>
<h1 style="margin: 0; font-family: Outfit, sans-serif; font-weight: 800; font-size: clamp(44px, min(7.4vw, 11.4vh), 96px); line-height: 1; letter-spacing: -0.035em; max-width: 900px; text-wrap: balance">Ask Claude how your site is doing on Google</h1>
<p style="margin: 0; font-size: clamp(18px, 2vw, 22px); max-width: 54ch; color: #43342d; font-weight: 500; text-wrap: balance">Search Console Chat connects your Google Search Console account to Claude. Ask a question in plain words and Claude answers from your own search data.</p>
<div style="display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 8px; background: #ffffff; border-radius: 40px; padding: 9px 9px 9px 28px; box-shadow: 0 14px 44px #6b3a2433; max-width: 100%; box-sizing: border-box">
<span style="font-weight: 600; font-size: clamp(15px, 2vw, 20px); overflow-wrap: anywhere; padding: 8px 12px 8px 0">https://searchconsolechat.com/mcp</span>
<button type="button" id="copy" style="font: 700 18px Figtree, sans-serif; border: 0; border-radius: 99px; background: #d97757; color: #2b140b; min-height: 52px; padding: 0 28px; cursor: pointer">Copy address</button>
</div>
<p style="margin: 0; font-weight: 500">Paste this address into Claude. <a href="#connect">How to connect</a></p>
</div>
</div>
</section>
<section id="plans" style="background: #1a66d9; padding: 20px 24px 76px">
<div style="max-width: 1180px; margin: 0 auto; display: flex; flex-direction: column; gap: 26px">
<h2 style="margin: 0; font-family: Outfit, sans-serif; font-weight: 700; font-size: clamp(34px, 5vw, 60px); line-height: 1.05; letter-spacing: -0.025em; color: #fff8ee">Works with every Claude plan</h2>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: 16px">
<div style="background: #fdf7ee; border-radius: 26px; padding: 26px; display: flex; flex-direction: column; gap: 12px">
<h3 style="margin: 0; font-family: Outfit, sans-serif; font-size: 26px; line-height: 1.15; border-left: 10px solid #34a853; border-radius: 4px; padding-left: 14px">Free</h3>
<p style="margin: 0">Claude lets you add one custom connector. If you already have one, remove it first.</p>
</div>
<div style="background: #fdf7ee; border-radius: 26px; padding: 26px; display: flex; flex-direction: column; gap: 12px">
<h3 style="margin: 0; font-family: Outfit, sans-serif; font-size: 26px; line-height: 1.15; border-left: 10px solid #fbbc05; border-radius: 4px; padding-left: 14px">Pro, Max and Ultra</h3>
<p style="margin: 0">Add it yourself and start asking.</p>
</div>
<div style="background: #fdf7ee; border-radius: 26px; padding: 26px; display: flex; flex-direction: column; gap: 12px">
<h3 style="margin: 0; font-family: Outfit, sans-serif; font-size: 26px; line-height: 1.15; border-left: 10px solid #ea4335; border-radius: 4px; padding-left: 14px">Team and Enterprise</h3>
<p style="margin: 0">An owner of your Claude organization adds it first. Then you sign in with your own Google account.</p>
</div>
</div>
</div>
</section>
<section style="background: #1a66d9; padding: 26px 24px 92px">
<div style="max-width: 1180px; margin: 0 auto; display: flex; flex-direction: column; gap: 26px">
<h2 style="margin: 0; font-family: Outfit, sans-serif; font-weight: 700; font-size: clamp(34px, 5vw, 60px); line-height: 1.05; letter-spacing: -0.025em; color: #fff8ee">Pick a question. See what comes back.</h2>
<div style="display: flex; flex-wrap: wrap; gap: 10px">
<button type="button" class="pill" aria-pressed="true" style="font: 600 17px Figtree, sans-serif; min-height: 48px; padding: 0 20px; border-radius: 99px; border: 2px solid #fff8ee; cursor: pointer">Why did my recipe site drop?</button>
<button type="button" class="pill" aria-pressed="false" style="font: 600 17px Figtree, sans-serif; min-height: 48px; padding: 0 20px; border-radius: 99px; border: 2px solid #fff8ee; cursor: pointer">What are my easiest wins?</button>
<button type="button" class="pill" aria-pressed="false" style="font: 600 17px Figtree, sans-serif; min-height: 48px; padding: 0 20px; border-radius: 99px; border: 2px solid #fff8ee; cursor: pointer">How are my sites doing?</button>
<button type="button" class="pill" aria-pressed="false" style="font: 600 17px Figtree, sans-serif; min-height: 48px; padding: 0 20px; border-radius: 99px; border: 2px solid #fff8ee; cursor: pointer">Is my cakes page on Google?</button>
</div>
<div style="background: #fdf7ee; border-radius: 30px; padding: clamp(20px, 3.4vw, 44px); display: flex; flex-direction: column; gap: 26px; box-shadow: 0 30px 60px #0a2f6b55">
<div aria-live="polite"><div class="panel"><p style="margin: 0 0 0 auto; background: #f3dccf; border-radius: 24px 24px 6px 24px; padding: 14px 22px; font-weight: 600; font-size: 20px; max-width: 80%">Why did my recipe site drop?</p>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 330px), 1fr)); gap: 36px; align-items: center">
<div style="display: flex; flex-direction: column; gap: 12px">
<p style="margin: 0; font-family: Outfit, sans-serif; font-weight: 800; font-size: clamp(60px, 8vw, 104px); line-height: 0.95; letter-spacing: -0.04em; color: #c5281c">-219</p>
<p style="margin: 0; font-size: 22px; line-height: 1.4; font-weight: 600">Two pages lost 219 clicks between them.</p>
<p style="margin: 0; color: #56443c">The sourdough guide slipped from around 4th to around 8th on Google, so start there.</p>
</div>
<div>
<svg role="img" aria-label="Line chart: clicks to the sourdough page fall from 268 to 96 and to the banana bread page from 118 to 71" viewBox="0 0 520 300" style="width: 100%; height: auto; display: block">
<path stroke="#e3d3c2" stroke-width="2" d="M0 40H520M0 120H520M0 200H520M0 280H520"></path>
<path fill="none" stroke="#1a66d9" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" d="M10 52C70 40 110 62 160 56S250 74 300 126 380 186 420 196"></path>
<path fill="none" stroke="#d93025" stroke-width="9" stroke-linecap="round" d="M10 176C80 166 130 184 190 178S330 206 420 216"></path>
<circle cx="420" cy="196" r="10" fill="#1a66d9"></circle><circle cx="420" cy="216" r="10" fill="#d93025"></circle>
<text x="10" y="28" font-size="19" font-weight="700" fill="#174ea6" font-family="Figtree">Sourdough, 268 clicks</text>
<text x="10" y="156" font-size="19" font-weight="700" fill="#b3261e" font-family="Figtree">Banana bread, 118 clicks</text>
<text x="440" y="192" font-size="26" font-weight="700" fill="#174ea6" font-family="Figtree">96</text>
<text x="440" y="234" font-size="26" font-weight="700" fill="#b3261e" font-family="Figtree">71</text>
</svg>
</div>
</div></div>
<div class="panel" hidden><p style="margin: 0 0 0 auto; background: #f3dccf; border-radius: 24px 24px 6px 24px; padding: 14px 22px; font-weight: 600; font-size: 20px; max-width: 80%">What are my easiest wins?</p>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 330px), 1fr)); gap: 36px; align-items: center">
<div style="display: flex; flex-direction: column; gap: 12px">
<p style="margin: 0; font-family: Outfit, sans-serif; font-weight: 800; font-size: clamp(60px, 8vw, 104px); line-height: 0.95; letter-spacing: -0.04em; color: #8a5a00">8.4</p>
<p style="margin: 0; font-size: 22px; line-height: 1.4; font-weight: 600">Your average position for “custom birthday cakes”.</p>
<p style="margin: 0; color: #56443c">That search sits just below the top results and plenty of people see it. Improve that page first.</p>
</div>
<div>
<div style="display: flex; flex-direction: column; gap: 12px">
<div style="background: #fbbc05; border-radius: 16px; padding: 16px 20px; display: flex; justify-content: space-between; gap: 16px; font-weight: 700"><span>custom birthday cakes</span><span>2,900 views</span></div>
<div style="background: #fcd666; border-radius: 16px; padding: 16px 20px; display: flex; justify-content: space-between; gap: 16px; font-weight: 700; width: 82%; box-sizing: border-box"><span>gluten free bakery</span><span>1,850 views</span></div>
<div style="background: #fde9ae; border-radius: 16px; padding: 16px 20px; display: flex; justify-content: space-between; gap: 16px; font-weight: 700; width: 62%; box-sizing: border-box"><span>sourdough delivery</span><span>640</span></div>
</div>
</div>
</div></div>
<div class="panel" hidden><p style="margin: 0 0 0 auto; background: #f3dccf; border-radius: 24px 24px 6px 24px; padding: 14px 22px; font-weight: 600; font-size: 20px; max-width: 80%">How are my sites doing?</p>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 330px), 1fr)); gap: 36px; align-items: center">
<div style="display: flex; flex-direction: column; gap: 12px">
<p style="margin: 0; font-family: Outfit, sans-serif; font-weight: 800; font-size: clamp(60px, 8vw, 104px); line-height: 0.95; letter-spacing: -0.04em; color: #18753f">+26.5%</p>
<p style="margin: 0; font-size: 22px; line-height: 1.4; font-weight: 600">The bakery site is growing.</p>
<p style="margin: 0; color: #56443c">The recipe site lost 235 clicks compared with the previous 28 days, so look into that one.</p>
</div>
<div>
<svg role="img" aria-label="Bar chart: the bakery site grows from 980 to 1,240 clicks, the recipe site falls from 845 to 610" viewBox="0 0 520 300" style="width: 100%; height: auto; display: block">
<rect x="30" y="77" width="90" height="183" rx="12" fill="#b9dfc4"></rect><rect x="130" y="28" width="90" height="232" rx="12" fill="#1e8e4e"></rect>
<rect x="300" y="102" width="90" height="158" rx="12" fill="#f6c3bd"></rect><rect x="400" y="146" width="90" height="114" rx="12" fill="#d93025"></rect>
<g font-family="Figtree" font-weight="700" font-size="20" fill="#2b211d" text-anchor="middle"><text x="75" y="68">980</text><text x="175" y="20">1,240</text><text x="345" y="93">845</text><text x="445" y="137">610</text><text x="125" y="290">Bakery site</text><text x="395" y="290">Recipe site</text></g>
</svg>
</div>
</div></div>
<div class="panel" hidden><p style="margin: 0 0 0 auto; background: #f3dccf; border-radius: 24px 24px 6px 24px; padding: 14px 22px; font-weight: 600; font-size: 20px; max-width: 80%">Is my cakes page on Google?</p>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 330px), 1fr)); gap: 36px; align-items: center">
<div style="display: flex; flex-direction: column; gap: 12px">
<p style="margin: 0; font-family: Outfit, sans-serif; font-weight: 800; font-size: clamp(60px, 8vw, 104px); line-height: 0.95; letter-spacing: -0.04em; color: #c5281c">No</p>
<p style="margin: 0; font-size: 22px; line-height: 1.4; font-weight: 600">Google read the page but chose not to list it.</p>
<p style="margin: 0; color: #56443c">Nothing is blocking the page. Check next whether it has enough useful content of its own.</p>
</div>
<div>
<div style="display: flex; flex-direction: column; gap: 14px; font-weight: 600">
<div style="display: flex; gap: 16px; align-items: center"><span style="width: 44px; height: 44px; border-radius: 50%; background: #1e8e4e; flex: none"></span>Google found the page</div>
<div style="display: flex; gap: 16px; align-items: center"><span style="width: 44px; height: 44px; border-radius: 50%; background: #1e8e4e; flex: none"></span>Google read the page on 3 March</div>
<div style="display: flex; gap: 16px; align-items: center"><span style="width: 44px; height: 44px; border-radius: 50%; border: 7px solid #d93025; box-sizing: border-box; flex: none"></span>Google chose not to list the page</div>
</div>
</div>
</div></div></div>
<p style="margin: 0; font-size: 15px; color: #6b574d">Examples with made-up sites and numbers.</p>
</div>
</div>
</section>
<section style="background: #fbbc05; padding: 84px 24px">
<div style="max-width: 1180px; margin: 0 auto; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 400px), 1fr)); gap: 40px; align-items: center">
<div aria-hidden="true" style="font-family: Outfit, sans-serif; font-weight: 800; font-size: clamp(200px, 32vw, 430px); line-height: 0.8; letter-spacing: -0.06em; color: #2b211d">$0</div>
<div style="display: flex; flex-direction: column; gap: 20px">
<h2 style="margin: 0; font-family: Outfit, sans-serif; font-weight: 700; font-size: clamp(34px, 5vw, 60px); line-height: 1.05; letter-spacing: -0.025em">Completely free, for everyone</h2>
<ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 10px; font-family: Outfit, sans-serif; font-weight: 600; font-size: 25px; line-height: 1.3">
<li style="border-top: 3px solid #2b211d; padding-top: 10px">No paid version</li>
<li style="border-top: 3px solid #2b211d; padding-top: 10px">No trial that runs out</li>
<li style="border-top: 3px solid #2b211d; padding-top: 10px">No card or payment asked for</li>
</ul>
<p style="margin: 0">Everyone gets every feature. You need a Claude account, and a Google account with access to Search Console.</p>
</div>
</div>
</section>
<section id="connect" style="position: relative; overflow: hidden; background: #fbe6da; padding: 100px 24px">
<svg aria-hidden="true" viewBox="0 0 1360 760" preserveAspectRatio="xMidYMid slice" style="position: absolute; inset: 0; width: 100%; height: 100%">
<g fill="none" stroke="#d97757" stroke-opacity="0.17" stroke-width="1.6">
<path d="M0 -46 C115 -46 115 -106 230 -106 C350 -106 350 -14 470 -14 C585 -14 585 -88 700 -88 C815 -88 815 -5 930 -5 C1045 -5 1045 -106 1160 -106 C1260 -106 1260 -42 1360 -42"></path>
<path d="M0 -17 C115 -17 115 -75 230 -75 C350 -75 350 15 470 15 C585 15 585 -57 700 -57 C815 -57 815 24 930 24 C1045 24 1045 -75 1160 -75 C1260 -75 1260 -12 1360 -12"></path>
<path d="M0 13 C115 13 115 -44 230 -44 C350 -44 350 44 470 44 C585 44 585 -26 700 -26 C815 -26 815 53 930 53 C1045 53 1045 -44 1160 -44 C1260 -44 1260 18 1360 18"></path>
<path d="M0 43 C115 43 115 -13 230 -13 C350 -13 350 73 470 73 C585 73 585 4 700 4 C815 4 815 81 930 81 C1045 81 1045 -13 1160 -13 C1260 -13 1260 47 1360 47"></path>
<path d="M0 72 C115 72 115 18 230 18 C350 18 350 102 470 102 C585 102 585 35 700 35 C815 35 815 110 930 110 C1045 110 1045 18 1160 18 C1260 18 1260 77 1360 77"></path>
<path d="M0 102 C115 102 115 50 230 50 C350 50 350 130 470 130 C585 130 585 66 700 66 C815 66 815 139 930 139 C1045 139 1045 50 1160 50 C1260 50 1260 106 1360 106"></path>
<path d="M0 132 C115 132 115 81 230 81 C350 81 350 159 470 159 C585 159 585 96 700 96 C815 96 815 167 930 167 C1045 167 1045 81 1160 81 C1260 81 1260 136 1360 136"></path>
<path d="M0 161 C115 161 115 112 230 112 C350 112 350 188 470 188 C585 188 585 127 700 127 C815 127 815 196 930 196 C1045 196 1045 112 1160 112 C1260 112 1260 165 1360 165"></path>
<path d="M0 191 C115 191 115 143 230 143 C350 143 350 217 470 217 C585 217 585 158 700 158 C815 158 815 225 930 225 C1045 225 1045 143 1160 143 C1260 143 1260 195 1360 195"></path>
<path d="M0 221 C115 221 115 174 230 174 C350 174 350 246 470 246 C585 246 585 188 700 188 C815 188 815 253 930 253 C1045 253 1045 174 1160 174 C1260 174 1260 224 1360 224"></path>
<path d="M0 250 C115 250 115 205 230 205 C350 205 350 275 470 275 C585 275 585 219 700 219 C815 219 815 282 930 282 C1045 282 1045 205 1160 205 C1260 205 1260 254 1360 254"></path>
<path d="M0 280 C115 280 115 236 230 236 C350 236 350 304 470 304 C585 304 585 250 700 250 C815 250 815 311 930 311 C1045 311 1045 236 1160 236 C1260 236 1260 284 1360 284"></path>
<path d="M0 310 C115 310 115 267 230 267 C350 267 350 333 470 333 C585 333 585 280 700 280 C815 280 815 339 930 339 C1045 339 1045 267 1160 267 C1260 267 1260 313 1360 313"></path>
<path d="M0 340 C115 340 115 298 230 298 C350 298 350 362 470 362 C585 362 585 311 700 311 C815 311 815 368 930 368 C1045 368 1045 298 1160 298 C1260 298 1260 343 1360 343"></path>
<path d="M0 369 C115 369 115 329 230 329 C350 329 350 391 470 391 C585 391 585 342 700 342 C815 342 815 397 930 397 C1045 397 1045 329 1160 329 C1260 329 1260 372 1360 372"></path>
<path d="M0 399 C115 399 115 360 230 360 C350 360 350 420 470 420 C585 420 585 372 700 372 C815 372 815 425 930 425 C1045 425 1045 360 1160 360 C1260 360 1260 402 1360 402"></path>
<path d="M0 429 C115 429 115 392 230 392 C350 392 350 448 470 448 C585 448 585 403 700 403 C815 403 815 454 930 454 C1045 454 1045 392 1160 392 C1260 392 1260 431 1360 431"></path>
<path d="M0 458 C115 458 115 423 230 423 C350 423 350 477 470 477 C585 477 585 434 700 434 C815 434 815 483 930 483 C1045 483 1045 423 1160 423 C1260 423 1260 461 1360 461"></path>
<path d="M0 488 C115 488 115 454 230 454 C350 454 350 506 470 506 C585 506 585 464 700 464 C815 464 815 511 930 511 C1045 511 1045 454 1160 454 C1260 454 1260 490 1360 490"></path>
<path d="M0 518 C115 518 115 485 230 485 C350 485 350 535 470 535 C585 535 585 495 700 495 C815 495 815 540 930 540 C1045 540 1045 485 1160 485 C1260 485 1260 520 1360 520"></path>
<path d="M0 547 C115 547 115 516 230 516 C350 516 350 564 470 564 C585 564 585 526 700 526 C815 526 815 569 930 569 C1045 569 1045 516 1160 516 C1260 516 1260 550 1360 550"></path>
<path d="M0 577 C115 577 115 547 230 547 C350 547 350 593 470 593 C585 593 585 556 700 556 C815 556 815 597 930 597 C1045 597 1045 547 1160 547 C1260 547 1260 579 1360 579"></path>
<path d="M0 607 C115 607 115 578 230 578 C350 578 350 622 470 622 C585 622 585 587 700 587 C815 587 815 626 930 626 C1045 626 1045 578 1160 578 C1260 578 1260 609 1360 609"></path>
<path d="M0 636 C115 636 115 609 230 609 C350 609 350 651 470 651 C585 651 585 618 700 618 C815 618 815 655 930 655 C1045 655 1045 609 1160 609 C1260 609 1260 638 1360 638"></path>
<path d="M0 666 C115 666 115 640 230 640 C350 640 350 680 470 680 C585 680 585 648 700 648 C815 648 815 684 930 684 C1045 684 1045 640 1160 640 C1260 640 1260 668 1360 668"></path>
<path d="M0 696 C115 696 115 672 230 672 C350 672 350 708 470 708 C585 708 585 679 700 679 C815 679 815 712 930 712 C1045 712 1045 672 1160 672 C1260 672 1260 697 1360 697"></path>
<path d="M0 725 C115 725 115 703 230 703 C350 703 350 737 470 737 C585 737 585 710 700 710 C815 710 815 741 930 741 C1045 741 1045 703 1160 703 C1260 703 1260 727 1360 727"></path>
<path d="M0 755 C115 755 115 734 230 734 C350 734 350 766 470 766 C585 766 585 740 700 740 C815 740 815 770 930 770 C1045 770 1045 734 1160 734 C1260 734 1260 757 1360 757"></path>
<path d="M0 785 C115 785 115 765 230 765 C350 765 350 795 470 795 C585 795 585 771 700 771 C815 771 815 798 930 798 C1045 798 1045 765 1160 765 C1260 765 1260 786 1360 786"></path>
<path d="M0 814 C115 814 115 796 230 796 C350 796 350 824 470 824 C585 824 585 802 700 802 C815 802 815 827 930 827 C1045 827 1045 796 1160 796 C1260 796 1260 816 1360 816"></path>
</g>
</svg>
<div style="position: relative; max-width: 1180px; margin: 0 auto; display: flex; flex-direction: column; gap: 34px">
<h2 style="margin: 0; font-family: Outfit, sans-serif; font-weight: 700; font-size: clamp(34px, 5vw, 60px); line-height: 1.05; letter-spacing: -0.025em; color: #2b140b">Connect in four steps</h2>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 16px">
<div style="background: #fffaf3; border-radius: 26px; padding: 26px; box-shadow: 0 16px 36px #a8553326; display: flex; flex-direction: column; gap: 14px">
<div aria-hidden="true" style="height: 128px; border-radius: 16px; background: #dce8fb; display: flex; align-items: center; justify-content: center"><span style="width: 74px; height: 74px; border-radius: 50%; background: #1a66d9; color: #ffffff; font: 500 54px/70px Outfit, sans-serif; text-align: center">+</span></div>
<h3 style="margin: 0; font-family: Outfit, sans-serif; font-size: 24px; line-height: 1.15">1. Add a connector</h3>
<p style="margin: 0">In Claude, open <a href="https://claude.ai/customize/connectors">Customize, then Connectors</a>, and add a custom connector.</p>
</div>
<div style="background: #fffaf3; border-radius: 26px; padding: 26px; box-shadow: 0 16px 36px #a8553326; display: flex; flex-direction: column; gap: 14px">
<div aria-hidden="true" style="height: 128px; border-radius: 16px; background: #fdecb8; display: flex; align-items: center; justify-content: center; padding: 0 14px"><span style="background: #ffffff; border: 3px solid #fbbc05; border-radius: 99px; padding: 10px 14px; font-weight: 700; font-size: 14px">searchconsolechat.com/mcp</span></div>
<h3 style="margin: 0; font-family: Outfit, sans-serif; font-size: 24px; line-height: 1.15">2. Paste the address</h3>
<p style="margin: 0">Copy the address at the <a href="#top">top of this page</a> and paste it into Claude.</p>
</div>
<div style="background: #fffaf3; border-radius: 26px; padding: 26px; box-shadow: 0 16px 36px #a8553326; display: flex; flex-direction: column; gap: 14px">
<div aria-hidden="true" style="height: 128px; border-radius: 16px; background: #d5eedc; display: flex; align-items: center; justify-content: center"><svg width="84" height="84" viewBox="0 0 84 84"><circle cx="42" cy="42" r="42" fill="#1e8e4e"></circle><circle cx="42" cy="33" r="14" fill="#fff"></circle><path fill="#fff" d="M16 68a26 22 0 0 1 52 0Z"></path></svg></div>
<h3 style="margin: 0; font-family: Outfit, sans-serif; font-size: 24px; line-height: 1.15">3. Sign in with Google</h3>
<p style="margin: 0">Choose the account that can see your sites in Search Console.</p>
</div>
<div style="background: #fffaf3; border-radius: 26px; padding: 26px; box-shadow: 0 16px 36px #a8553326; display: flex; flex-direction: column; gap: 14px">
<div aria-hidden="true" style="height: 128px; border-radius: 16px; background: #fbdcd8; display: flex; align-items: center; justify-content: center"><span style="background: #d93025; color: #ffffff; font-weight: 700; border-radius: 20px 20px 5px 20px; padding: 14px 18px">How are my sites?</span></div>
<h3 style="margin: 0; font-family: Outfit, sans-serif; font-size: 24px; line-height: 1.15">4. Ask Claude</h3>
<p style="margin: 0">Try “How are my sites doing on Google this month?”</p>
</div>
</div>
<p style="margin: 0; align-self: flex-start; background: #fffaf3; border-radius: 22px; padding: 9px 20px; font-weight: 500; color: #2b140b">On a Claude Team or Enterprise plan, an owner adds the connector first.</p>
</div>
</section>
<section style="background: #dfeafb; padding: 110px 24px">
<div style="max-width: 1080px; margin: 0 auto; display: flex; flex-direction: column; gap: 66px; text-align: center">
<h2 style="margin: 0; font-family: Outfit, sans-serif; font-weight: 700; font-size: clamp(34px, 5vw, 60px); line-height: 1.05; letter-spacing: -0.025em">Your reports pass through.<br>None are kept.</h2>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); position: relative">
<svg aria-hidden="true" viewBox="0 0 1080 200" preserveAspectRatio="none" style="position: absolute; left: 0; top: 0; width: 100%; height: clamp(96px, 17vw, 200px)">
<g fill="none" stroke-width="7" stroke-linecap="round"><path stroke="#1a66d9" d="M180 70 C360 70 360 91 540 91 S720 91 900 100"></path><path stroke="#ea4335" d="M180 90 C360 90 360 97 540 97 S720 97 900 100"></path><path stroke="#fbbc05" d="M180 110 C360 110 360 103 540 103 S720 103 900 100"></path><path stroke="#34a853" d="M180 130 C360 130 360 109 540 109 S720 109 900 100"></path></g>
</svg>
<div style="display: flex; flex-direction: column; align-items: center; gap: 22px; position: relative">
<svg aria-hidden="true" viewBox="0 0 200 200" style="width: clamp(96px, 17vw, 200px); height: auto"><circle cx="100" cy="100" r="96" fill="#ffffff"></circle><rect x="48" y="104" width="20" height="42" rx="6" fill="#1a66d9"></rect><rect x="76" y="82" width="20" height="64" rx="6" fill="#ea4335"></rect><rect x="104" y="92" width="20" height="54" rx="6" fill="#fbbc05"></rect><rect x="132" y="54" width="20" height="92" rx="6" fill="#34a853"></rect></svg>
<h3 style="margin: 0; font-family: Outfit, sans-serif; font-size: clamp(18px, 2.4vw, 28px); line-height: 1.15">Google has your numbers</h3>
</div>
<div style="display: flex; flex-direction: column; align-items: center; gap: 22px; position: relative">
<svg aria-hidden="true" viewBox="0 0 200 200" style="width: clamp(96px, 17vw, 200px); height: auto"><circle cx="100" cy="100" r="88" fill="none" stroke="#174ea6" stroke-width="7" stroke-dasharray="3 17" stroke-linecap="round"></circle></svg>
<h3 style="margin: 0; font-family: Outfit, sans-serif; font-size: clamp(18px, 2.4vw, 28px); line-height: 1.15">We pass them on</h3>
</div>
<div style="display: flex; flex-direction: column; align-items: center; gap: 22px; position: relative">
<svg aria-hidden="true" viewBox="0 0 200 200" style="width: clamp(96px, 17vw, 200px); height: auto"><circle cx="100" cy="100" r="96" fill="#d97757"></circle><path fill="#fffaf3" d="M62 56h76a18 18 0 0 1 18 18v38a18 18 0 0 1-18 18h-38l-26 20v-20h-12a18 18 0 0 1-18-18V74a18 18 0 0 1 18-18Z"></path><path fill="none" stroke="#d97757" stroke-width="9" stroke-linecap="round" d="M68 82h64M68 104h42"></path></svg>
<h3 style="margin: 0; font-family: Outfit, sans-serif; font-size: clamp(18px, 2.4vw, 28px); line-height: 1.15">Claude answers you</h3>
</div>
</div>
<ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; font-weight: 700; font-size: 19px">
<li style="background: #ffffff; border-radius: 99px; padding: 14px 26px">Read-only</li>
<li style="background: #ffffff; border-radius: 99px; padding: 14px 26px">Google sign-in stored encrypted</li>
<li style="background: #ffffff; border-radius: 99px; padding: 14px 26px"><a href="https://myaccount.google.com/connections">Remove access any time</a></li>
</ul>
</div>
</section>
<section id="catch" style="background: #d3ecda; padding: 100px 24px">
<div style="max-width: 1180px; margin: 0 auto; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 400px), 1fr)); gap: 56px; align-items: center">
<div style="display: flex; flex-direction: column; gap: 24px">
<h2 style="margin: 0; font-family: Outfit, sans-serif; font-weight: 700; font-size: clamp(34px, 5vw, 60px); line-height: 1.05; letter-spacing: -0.025em">So what’s the catch? There isn’t one.</h2>
<div style="border-top: 3px solid #1c5a36; padding-top: 14px; display: flex; flex-direction: column; gap: 4px">
<h3 style="margin: 0; font-family: Outfit, sans-serif; font-size: 23px; line-height: 1.2">Are you selling my data?</h3>
<p style="margin: 0">No. Your reports go to Claude and we don’t keep them, so there is nothing to sell.</p>
</div>
<div style="border-top: 3px solid #1c5a36; padding-top: 14px; display: flex; flex-direction: column; gap: 4px">
<h3 style="margin: 0; font-family: Outfit, sans-serif; font-size: 23px; line-height: 1.2">Then how can it be free?</h3>
<p style="margin: 0">It costs very little to run. Claude does the thinking, on the Claude account you already have.</p>
</div>
<div style="border-top: 3px solid #1c5a36; padding-top: 14px; display: flex; flex-direction: column; gap: 4px">
<h3 style="margin: 0; font-family: Outfit, sans-serif; font-size: 23px; line-height: 1.2">How do I know that’s true?</h3>
<p style="margin: 0">All the code is public. <a href="https://github.com/bobchandra/claude-search-console">Read it on GitHub</a>, or ask Claude to read it for you.</p>
</div>
</div>
<div style="background: #fffaf3; border-radius: 30px; padding: clamp(26px, 3.6vw, 48px); box-shadow: 0 24px 54px #1c5a3633; display: flex; flex-direction: column; gap: 18px; font-size: 19px">
<h3 style="margin: 0; font-family: Outfit, sans-serif; font-size: 30px; line-height: 1.15">Why I built it</h3>
<p style="margin: 0">I wanted to run my business and manage all my operations within AI. That included seeing how my websites do on Google.</p>
<p style="margin: 0">I looked at GSC Wizard and Windsor.ai. GSC Wizard has a lot of advanced tables and pages, and I wasn’t using most of them. I don’t think most people need them.</p>
<p style="margin: 0">Each subscription would also have cost me a couple of hundred dollars a year.</p>
<p style="margin: 0; font-weight: 700">So I built this tool, and now anyone can use it for free.</p>
<p style="margin: 6px 0 0; border-top: 2px solid #ecdcc8; padding-top: 18px"><a href="https://bobchandra.com" style="font-family: Outfit, sans-serif; font-weight: 700; font-size: 24px">Bob Chandra</a></p>
</div>
</div>
</section>
<section style="background: #2b211d; color: #fdf0df; padding: 84px 24px">
<div style="max-width: 1180px; margin: 0 auto; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 380px), 1fr)); gap: 44px; align-items: center">
<div style="display: flex; flex-direction: column; gap: 18px; align-items: flex-start">
<h2 style="margin: 0; font-family: Outfit, sans-serif; font-weight: 700; font-size: clamp(34px, 5vw, 60px); line-height: 1.05; letter-spacing: -0.025em">Open source. Take the code and run it.</h2>
<p style="margin: 0; max-width: 46ch">Everything is on GitHub under the MIT license, with a setup guide for running your own copy.</p>
<a href="https://github.com/bobchandra/claude-search-console" style="background: #fbbc05; color: #2b211d; font-weight: 700; font-size: 19px; border-radius: 99px; padding: 15px 28px; text-decoration: none">Get the code on GitHub</a>
</div>
<div style="background: #40322c; border-radius: 22px; padding: 26px; font: 500 16px/1.9 ui-monospace, Menlo, monospace; overflow-wrap: anywhere">
<div style="color: #ffd96b">git clone https://github.com/bobchandra/claude-search-console</div>
<div style="color: #9fc3ff">cd claude-search-console</div>
<div style="color: #a5e3b8">node bin/cli.mjs login</div>
</div>
</div>
</section>
<footer style="background: #fdf7ee; padding: 34px 24px 44px">
<div style="max-width: 1180px; margin: 0 auto; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 14px 32px; font-size: 16px">
<nav style="display: flex; gap: 22px"><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="mailto:bobchandra@gmail.com">Contact</a></nav>
<p style="margin: 0; max-width: 70ch">Completely free. Built by <a href="https://bobchandra.com">Bob Chandra</a>. Search Console Chat is an independent project and isn't affiliated with Google or Anthropic.</p>
</div>
</footer>
</div>
<script>
const pills=[...document.querySelectorAll(".pill")],panels=[...document.querySelectorAll(".panel")];
pills.forEach((pill,i)=>pill.addEventListener("click",()=>{pills.forEach((p,j)=>p.setAttribute("aria-pressed",i===j));panels.forEach((p,j)=>p.hidden=i!==j)}));
const copy=document.getElementById("copy");
copy.addEventListener("click",async()=>{try{await navigator.clipboard.writeText("https://searchconsolechat.com/mcp");copy.textContent="Copied"}catch{copy.textContent="Select and copy it"}setTimeout(()=>copy.textContent="Copy address",2000)});
</script></body></html>`;
