// DriveMaster 2.0 — slice 1: static language landings + SEO base.
// Usage (from apps/api):  node scripts/landing/build-landing.mjs
// Source of truth: scripts/landing/i18n/*.json (uz is the source language) and landing.css.
// Output: public/{uz,ru,en,pl,uk}/index.html, public/404.html, public/robots.txt,
//         public/sitemap.xml (index) + public/sitemaps/landing.xml.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const PUBLIC = process.env.DM_PUBLIC || join(HERE, '..', '..', 'public');
const ORIGIN = 'https://www.drivemasterai.pl';
const LANGS = ['uz', 'ru', 'en', 'pl', 'uk'];
const DEFAULT_LANG = 'uz';
const LANG_NAMES = { uz: 'O‘zbekcha', ru: 'Русский', en: 'English', pl: 'Polski', uk: 'Українська' };
const BOT_URL = 'https://t.me/drivemasterpl_bot';
// Until web login without Telegram exists (slice 4), every "start" button opens the bot
// and the "start in browser" button is hidden (owner decision 2026-12-07). Flip to true in slice 4.
const WEB_START_READY = true;
const APP_URL = '/app/';
const START_URL = WEB_START_READY ? APP_URL : BOT_URL;
const CONTACT_URL = 'https://t.me/founder_mk';
const CITIES = ['Warszawa', 'Kraków', 'Wrocław', 'Poznań', 'Gdańsk', 'Łódź'];
const TODAY = new Date().toISOString().slice(0, 10);

const css = [readFileSync(join(HERE, 'fonts.css'), 'utf8'), readFileSync(join(HERE, 'landing.css'), 'utf8')].join('\n').replace(/\n+/g, '\n').trim();
const T = Object.fromEntries(
  LANGS.map((l) => [l, JSON.parse(readFileSync(join(HERE, 'i18n', `${l}.json`), 'utf8'))]),
);

const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const url = (l) => `${ORIGIN}/${l}/`;

// Same speedometer as the approved design (needle at 68 of 74, pass zone 68-74).
function dial(t, size = 260) {
  const MAX = 74, PASS = 68, V = 68, A0 = 135, A1 = 405;
  const ang = (x) => A0 + ((A1 - A0) * x) / MAX;
  const pt = (a, r) => [120 + r * Math.cos((a * Math.PI) / 180), 120 + r * Math.sin((a * Math.PI) / 180)];
  const f = (n) => n.toFixed(1);
  const arc = (x0, x1, r) => { const [ax, ay] = pt(ang(x0), r); const [bx, by] = pt(ang(x1), r); return `M${f(ax)} ${f(ay)} A${r} ${r} 0 ${ang(x1) - ang(x0) > 180 ? 1 : 0} 1 ${f(bx)} ${f(by)}`; };
  const minor = [], major = [];
  for (let x = 0; x <= MAX; x += 2) { const m = x % 10 === 0; const [ax, ay] = pt(ang(x), 84); const [bx, by] = pt(ang(x), 84 - (m ? 9 : 5)); (m ? major : minor).push(`M${f(ax)} ${f(ay)} L${f(bx)} ${f(by)}`); }
  let nums = '';
  for (let x = 0; x <= 70; x += 10) { const [nx, ny] = pt(ang(x), 64); nums += `<text x="${f(nx)}" y="${f(ny + 3.5)}">${x}</text>`; }
  const a = ang(V); const [tx, ty] = pt(a, 90); const [bx, by] = pt(a, 38); const [lx, ly] = pt(a + 90, 2.6); const [rx, ry] = pt(a - 90, 2.6); const [ex, ey] = pt(a, 92);
  return `<svg viewBox="0 0 240 240" width="${size}" height="${size}" role="img" aria-label="${esc(t.features.dialAria)}"><defs><radialGradient id="db" cx="50%" cy="38%" r="70%"><stop offset="0" stop-color="#1F3768"/><stop offset=".7" stop-color="#0E1B3D"/><stop offset="1" stop-color="#070F26"/></radialGradient><linearGradient id="dp" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#2F6BFF"/><stop offset=".6" stop-color="#22B8FF"/><stop offset="1" stop-color="#5CF0FF"/></linearGradient><radialGradient id="dh" cx="50%" cy="35%" r="65%"><stop offset="0" stop-color="#22345E"/><stop offset="1" stop-color="#0A1430"/></radialGradient><filter id="dg" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><circle cx="120" cy="120" r="118" fill="url(#db)"/><circle cx="120" cy="120" r="117" fill="none" stroke="#FFFFFF" stroke-opacity=".14" stroke-width="2"/><path d="${arc(0, MAX, 96)}" fill="none" stroke="#1D2E55" stroke-width="10" stroke-linecap="round"/><path d="${arc(0, V, 96)}" fill="none" stroke="url(#dp)" stroke-width="10" stroke-linecap="round" filter="url(#dg)"/><path d="${arc(PASS, MAX, 108)}" fill="none" stroke="#FFB020" stroke-width="4" stroke-linecap="round" filter="url(#dg)"/><path d="${minor.join(' ')}" stroke="#8FA6D6" stroke-opacity=".55" stroke-width="1.6" stroke-linecap="round"/><path d="${major.join(' ')}" stroke="#FFFFFF" stroke-opacity=".9" stroke-width="2.4" stroke-linecap="round"/><g font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#C7D5F2" text-anchor="middle">${nums}</g><path d="M${f(bx + lx - 120)} ${f(by + ly - 120)} L${f(tx)} ${f(ty)} L${f(bx + rx - 120)} ${f(by + ry - 120)} Z" fill="#FF5A5F" filter="url(#dg)"/><circle cx="${f(ex)}" cy="${f(ey)}" r="4" fill="#FFFFFF" filter="url(#dg)"/><circle cx="120" cy="120" r="36" fill="url(#dh)" stroke="#FFFFFF" stroke-opacity=".12" stroke-width="1.5"/><text x="120" y="127" text-anchor="middle" font-family="Manrope, Inter, sans-serif" font-size="27" font-weight="800" fill="#FFFFFF">${V}</text><text x="120" y="142" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" font-weight="700" fill="#8FB4FF">/ ${MAX}</text><text x="120" y="198" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" letter-spacing="2.4" fill="#5CF0FF">${esc(t.features.dialWord)}</text></svg>`;
}
const MARK = '<span class="mark" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 32 32"><path d="M5 23a11 11 0 1 1 22 0" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/><path d="M24.5 18.5a11 11 0 0 1 2.5 4.5" fill="none" stroke="#FFC94D" stroke-width="3.4" stroke-linecap="round"/><path d="M16 23l6.5-6.5" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/><circle cx="16" cy="23" r="2.6" fill="#FFC94D"/></svg></span>';
const IC = {
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/><path d="M8 7h7"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5"/><path d="M9 2h6"/>',
  check: '<path d="M5 12l5 5 9-10"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18"/>',
  download: '<path d="M12 4v12"/><path d="M7 11l5 5 5-5"/><path d="M5 20h14"/>',
  telegram: '<path d="M21 4L3 11l6 2 2 6 3-4 5 4z"/><path d="M9 13l12-9"/>',
};
const ico = (k, s = 24) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
const SIGN_A7 = '<svg class="fl a7" width="96" height="96" viewBox="0 0 64 64" aria-hidden="true"><path d="M4 8h56L32 58z" fill="#FFFFFF" stroke="#D62828" stroke-width="6" stroke-linejoin="round"/><path d="M16 14h32L32 42z" fill="#FFD23F"/></svg>';
const SIGN_50 = '<svg class="fl b33" width="92" height="92" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28" fill="#FFFFFF" stroke="#D62828" stroke-width="7"/><text x="32" y="41" text-anchor="middle" font-family="Inter, sans-serif" font-weight="800" font-size="24" fill="#0F2440">50</text></svg>';

const sun = '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const moon = '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';

// Runs before paint: apply the saved theme so there is no flash.
const themeHead = `<script>try{var s=localStorage.getItem('dm-theme');if(s==='dark'||s==='light')document.documentElement.setAttribute('data-theme',s)}catch(e){}</script>`;
const themeBody = `<script>(function(){var b=document.getElementById('theme');if(!b)return;function cur(){var a=document.documentElement.getAttribute('data-theme');if(a)return a;return matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}function sync(){b.setAttribute('aria-pressed',cur()==='dark'?'true':'false')}sync();b.addEventListener('click',function(){var n=cur()==='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',n);try{localStorage.setItem('dm-theme',n)}catch(e){}sync()})})();</script>`;

const alternates = () =>
  LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${url(l)}">`).join('\n') +
  `\n<link rel="alternate" hreflang="x-default" href="${ORIGIN}/">`;

function jsonLd(t) {
  const graph = [
    { '@type': 'Organization', '@id': `${ORIGIN}/#org`, name: 'DriveMaster AI', url: `${ORIGIN}/`, logo: `${ORIGIN}/og-image.png`, sameAs: [BOT_URL] },
    { '@type': 'WebSite', '@id': `${ORIGIN}/#website`, name: 'DriveMaster AI', url: `${ORIGIN}/`, publisher: { '@id': `${ORIGIN}/#org` }, inLanguage: LANGS },
    {
      '@type': 'SoftwareApplication', name: 'DriveMaster AI', url: url(t.lang), applicationCategory: 'EducationalApplication',
      operatingSystem: 'Web, Android, iOS, Telegram', inLanguage: t.lang, description: t.schema.appDesc,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'PLN' }, publisher: { '@id': `${ORIGIN}/#org` },
    },
    {
      '@type': 'FAQPage', inLanguage: t.lang,
      mainEntity: t.faq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

function head(t, { title, description, canonical, robots, extra = '' }) {
  return `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${robots ? `<meta name="robots" content="${robots}">\n` : ''}${canonical ? `<link rel="canonical" href="${canonical}">\n` : ''}${extra}<meta name="theme-color" content="#FFFFFF" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0F1113" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/manrope-latin-800-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/inter-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/img/car-fast.webp" as="image" fetchpriority="high">
${themeHead}
<style>
${css}
</style>
</head>`;
}

function nav(t) {
  const langs = LANGS.map(
    (l) => `<a href="/${l}/" hreflang="${l}" lang="${l}"${l === t.lang ? ' aria-current="page"' : ''} title="${esc(LANG_NAMES[l])}">${l.toUpperCase()}</a>`,
  ).join('');
  return `<nav class="top wrap" aria-label="DriveMaster AI">
<a href="/${t.lang}/" class="logo">${MARK}DriveMaster <span>AI</span></a>
<a href="#how" class="nl">${esc(t.nav.how)}</a>
<a href="#features" class="nl">${esc(t.nav.features)}</a>
<a href="#faq" class="nl">${esc(t.nav.faq)}</a>
<div class="langs" role="group" aria-label="${esc(t.nav.langs)}">${langs}</div>
<button type="button" class="theme" id="theme" aria-label="${esc(t.nav.theme)}" aria-pressed="false">${sun}${moon}</button>
<a href="${START_URL}" class="btn btn-w">${esc(t.nav.cta)}</a>
</nav>`;
}

function landing(t) {
  const L = t.lang;
  const f = t.features;
  const glossLang = t.mock.glossLang ? ` lang="${t.mock.glossLang}"` : '';
  const bars = f.bars.map((b, i) => `<div><strong>${esc(b)}</strong><span class="bar"><i style="width:${[70, 45, 25][i]}%"></i></span></div>`).join('');
  return `${head(t, {
    title: t.title,
    description: t.description,
    canonical: url(L),
    extra: `${alternates()}
<meta property="og:type" content="website">
<meta property="og:site_name" content="DriveMaster AI">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.description)}">
<meta property="og:url" content="${url(L)}">
<meta property="og:locale" content="${t.ogLocale}">
${LANGS.filter((l) => l !== L).map((l) => `<meta property="og:locale:alternate" content="${T[l].ogLocale}">`).join('\n')}
<meta property="og:image" content="${ORIGIN}/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${jsonLd(t)}</script>
`,
  })}
<body>
<a class="skip" href="#main">${esc(t.skip)}</a>
<header class="hero-wrap">
<img class="hero-bg" src="/img/car-fast.webp" alt="" width="1600" height="1067" fetchpriority="high">
<div class="hero-shade"></div>
${nav(t)}
<section class="hero wrap" id="top">
<div class="hero-t">
<p class="badge">${esc(t.hero.badge)}</p>
<h1>${esc(t.hero.h1)}</h1>
<p class="lead">${esc(t.hero.lead)}</p>
<div class="row">${WEB_START_READY ? `<a href="${APP_URL}" class="btn btn-w">${esc(t.hero.web)}</a><a href="${BOT_URL}" class="btn btn-o" rel="noopener">${ico('telegram', 20)}${esc(t.hero.tg)}</a>` : `<a href="${BOT_URL}" class="btn btn-w" rel="noopener">${esc(t.hero.tg)}</a>`}</div>
<p class="note">${esc(t.hero.note)}</p>
</div>
<div class="phone-wrap">${SIGN_50}${SIGN_A7}<figure class="phone" aria-label="${esc(t.mock.label)}" style="margin:0">
<div class="ph-top" aria-hidden="true"><span>${esc(t.mock.counter)}</span><span>00:20</span></div>
<div class="bar" aria-hidden="true"><i style="width:22%"></i></div>
<p class="q" lang="pl">Czy w obszarze zabudowanym dopuszczalna prędkość wynosi 50 km/h?</p>
<p class="gl"${glossLang}>${esc(t.mock.gloss)}</p>
<div class="yn" lang="pl" aria-hidden="true"><span class="y">TAK</span><span class="n">NIE</span></div>
<figcaption class="sample">${esc(t.mock.sample)}</figcaption>
</figure></div>
</section>
</header>
<main id="main" class="wrap">
<section class="sec" id="how" aria-labelledby="h-how">
<h2 id="h-how">${esc(t.how.h2)}</h2>
<div class="steps">${t.how.steps.map((s, i) => `<div class="step"><span class="gi">${ico(['book', 'refresh', 'timer', 'check'][i])}</span><h3 class="h">${esc(s.t)}</h3><p>${esc(s.d)}</p></div>`).join('')}</div>
</section>
<section class="stats" aria-label="DriveMaster AI">${t.stats.map((s) => `<div class="stat"><b>${esc(s.n)}</b><span>${esc(s.l)}</span></div>`).join('')}</section>
<section class="sec feats" id="features" aria-labelledby="h-feat">
<h2 id="h-feat">${esc(f.h2)}</h2>
<div class="feat"><div class="ft"><h3>${esc(f.sim.h)}</h3><p>${esc(f.sim.p)}</p></div><div class="box dial">${dial(t)}</div></div>
<div class="feat rev"><div class="box bars"><img class="shot" src="/img/street.webp" alt="" width="900" height="481" loading="lazy"><small>${esc(f.sampleView)}</small>${bars}</div><div class="ft"><h3>${esc(f.mist.h)}</h3><p>${esc(f.mist.p)}</p></div></div>
<div class="feat"><div class="ft"><h3>${esc(f.ai.h)}</h3><p>${esc(f.ai.p)}</p></div><div class="box chat"><p class="me">${esc(f.chatQ)}</p><p class="ai">${esc(f.chatA)}</p></div></div>
</section>
<section class="sec" aria-labelledby="h-cmp">
<h2 id="h-cmp">${esc(t.compare.h2)}</h2>
<div class="cards"><div class="cmp o"><h3>${esc(t.compare.otherH)}</h3><ul class="l">${t.compare.other.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div><div class="cmp u"><h3>DriveMaster AI</h3><ul class="l">${t.compare.ours.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></div>
</section>
<section class="sec" aria-labelledby="h-dev">
<h2 id="h-dev">${esc(t.devices.h2)}</h2>
<div class="cards">${t.devices.items.map((d, i) => `<div class="dev"><span class="gi">${ico(['globe', 'download', 'telegram'][i])}</span><h3>${esc(d.h)}</h3><p>${esc(d.p)}</p></div>`).join('')}</div>
</section>
<section class="sec faq" id="faq" aria-labelledby="h-faq">
<h2 id="h-faq">${esc(t.faq.h2)}</h2>
${t.faq.items.map((q) => `<details><summary>${esc(q.q)}</summary><p>${esc(q.a)}</p></details>`).join('\n')}
</section>
<section class="cta" aria-labelledby="h-cta">
<h2 id="h-cta">${esc(t.cta.h2)}</h2>
<a href="${START_URL}" class="btn btn-a" rel="noopener">${esc(t.cta.btn)}</a>
</section>
</main>
<footer class="wrap">
${hub(t)}
${footer(t)}
</footer>
${themeBody}
</body>
</html>
`;
}

// Internal-link hub. Topic, sign and WORD-city pages arrive in slice 3; until then they are
// plain text (no links to pages that would 404). Languages are real links.
function hub(t) {
  const col = (h, items) => `<div><h3>${esc(h)}</h3>${items}</div>`;
  const spans = (arr) => arr.map((x) => `<span>${esc(x)}</span>`).join('');
  return `<div class="hub">
${col(t.hub.topicsH, spans(t.hub.topics))}
${col(t.hub.signsH, spans(t.hub.signs))}
${col(t.hub.wordH, spans(CITIES))}
${col(t.hub.langsH, LANGS.map((l) => `<a href="/${l}/" hreflang="${l}" lang="${l}">${esc(LANG_NAMES[l])}</a>`).join(''))}
</div>`;
}

function footer(t) {
  return `<div class="foot"><span class="src">${esc(t.footer.src)}</span><a href="/app/legal/terms">${esc(t.footer.terms)}</a><a href="/app/legal/privacy">${esc(t.footer.privacy)}</a><a href="${CONTACT_URL}" rel="noopener">${esc(t.footer.contact)}</a></div>`;
}

function notFound() {
  const t = T[DEFAULT_LANG];
  const blocks = LANGS.map((l) => {
    const n = T[l].nf;
    return `<div lang="${l}" style="padding:18px 0;border-top:1px solid var(--line)"><h${l === DEFAULT_LANG ? 1 : 2} style="margin:0 0 6px;font-family:var(--head);text-transform:uppercase;font-size:${l === DEFAULT_LANG ? 'clamp(40px,7vw,72px)' : '24px'};line-height:1">${esc(n.title)}</h${l === DEFAULT_LANG ? 1 : 2}><p class="mut">${esc(n.text)} <a href="/${l}/" class="acc" style="font-weight:700">${esc(n.back)} →</a></p></div>`;
  }).join('\n');
  return `${head(t, { title: `404 · ${t.nf.title} | DriveMaster AI`, description: t.nf.text, robots: 'noindex' })}
<body>
<header class="wrap"><nav class="top plain" aria-label="DriveMaster AI"><a href="/" class="logo">${MARK}DriveMaster <span>AI</span></a><button type="button" class="theme" id="theme" aria-label="${esc(t.nav.theme)}" aria-pressed="false">${sun}${moon}</button></nav></header>
<main class="wrap" style="padding:40px 24px 80px">
${blocks}
</main>
${themeBody}
</body>
</html>
`;
}

function write(rel, content) {
  const p = join(PUBLIC, rel);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, content);
  console.log('wrote', rel, Buffer.byteLength(content), 'bytes');
}

for (const l of LANGS) write(`${l}/index.html`, landing(T[l]));
write('404.html', notFound());
write(
  'favicon.svg',
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#14171A"/><path d="M7 22a9 9 0 1 1 18 0" fill="none" stroke="#F3F3EF" stroke-width="2.5" stroke-linecap="round"/><path d="M16 22l6-6" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/><circle cx="16" cy="22" r="2.5" fill="#F59E0B"/></svg>\n',
);
write(
  'robots.txt',
  `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /admin.html\nDisallow: /api/\nDisallow: /app/\nDisallow: /media/\n\nSitemap: ${ORIGIN}/sitemap.xml\n`,
);
write(
  'sitemaps/landing.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
    LANGS.map(
      (l) =>
        `  <url>\n    <loc>${url(l)}</loc>\n    <lastmod>${TODAY}</lastmod>\n` +
        LANGS.map((a) => `    <xhtml:link rel="alternate" hreflang="${a}" href="${url(a)}"/>\n`).join('') +
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN}/"/>\n  </url>\n`,
    ).join('') +
    `</urlset>\n`,
);
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <sitemap>\n    <loc>${ORIGIN}/sitemaps/landing.xml</loc>\n    <lastmod>${TODAY}</lastmod>\n  </sitemap>\n</sitemapindex>\n`,
);
