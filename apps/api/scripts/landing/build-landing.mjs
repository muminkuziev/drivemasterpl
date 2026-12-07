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
const WEB_START_READY = false;
const APP_URL = '/app/';
const START_URL = WEB_START_READY ? APP_URL : BOT_URL;
const CONTACT_URL = 'https://t.me/founder_mk';
const CITIES = ['Warszawa', 'Kraków', 'Wrocław', 'Poznań', 'Gdańsk', 'Łódź'];
const TODAY = new Date().toISOString().slice(0, 10);

const css = readFileSync(join(HERE, 'landing.css'), 'utf8').replace(/\n+/g, '\n').trim();
const T = Object.fromEntries(
  LANGS.map((l) => [l, JSON.parse(readFileSync(join(HERE, 'i18n', `${l}.json`), 'utf8'))]),
);

const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const url = (l) => `${ORIGIN}/${l}/`;

// Same speedometer as the approved design (needle at 68 of 74, pass zone 68-74).
const dial = (t) => `<svg viewBox="0 0 240 200" width="220" height="183" role="img" aria-label="${esc(t.features.dialAria)}"><path d="M52.1 179.9 A96 96 0 1 1 187.9 179.9" fill="none" stroke="#8A8F98" stroke-width="5" stroke-linecap="round"/><path d="M208.3 149.7 A96 96 0 0 1 187.9 179.9" fill="none" stroke="var(--dial)" stroke-width="9" stroke-linecap="round"/><path d="M57.8 174.2 L67.7 164.3 M50.4 165.8 L55.9 161.5 M44.1 156.5 L50.1 153.0 M39.1 146.5 L45.5 143.8 M35.3 136.0 L42.1 134.1 M33.0 125.0 L46.8 123.0 M32.0 113.9 L39.0 113.7 M32.5 102.7 L39.5 103.4 M34.4 91.6 L41.2 93.3 M37.7 80.9 L44.2 83.4 M42.3 70.7 L54.6 77.3 M48.2 61.2 L53.9 65.2 M55.2 52.5 L60.3 57.2 M63.3 44.7 L67.8 50.1 M72.3 38.1 L76.1 43.9 M82.1 32.6 L88.1 45.2 M92.5 28.4 L94.6 35.1 M103.3 25.6 L104.6 32.5 M114.4 24.2 L114.8 31.2 M125.6 24.2 L125.2 31.2 M136.7 25.6 L134.1 39.3 M147.5 28.4 L145.4 35.1 M157.9 32.6 L154.9 38.9 M167.7 38.1 L163.9 43.9 M176.7 44.7 L172.2 50.1 M184.8 52.5 L174.5 61.9 M191.8 61.2 L186.1 65.2 M197.7 70.7 L191.5 74.0 M202.3 80.9 L195.8 83.4 M205.6 91.6 L198.8 93.3 M207.5 102.7 L193.6 104.2 M208.0 113.9 L201.0 113.7 M207.0 125.0 L200.1 124.0 M204.7 136.0 L197.9 134.1 M200.9 146.5 L194.5 143.8 M195.9 156.5 L183.8 149.5 M189.6 165.8 L184.1 161.5 M182.2 174.2 L177.3 169.3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".75"/><g font-size="12" font-weight="600" fill="currentColor" text-anchor="middle"><text x="77.6" y="158.4">0</text><text x="60.7" y="124.9">10</text><text x="67.0" y="87.9">20</text><text x="94.1" y="61.9">30</text><text x="131.4" y="57.1">40</text><text x="164.2" y="75.4">50</text><text x="179.7" y="109.6">60</text><text x="171.7" y="146.4">70</text></g><path d="M105.3 105.7 L184.4 139.5" stroke="var(--dial)" stroke-width="5" stroke-linecap="round"/><circle cx="120" cy="112" r="11" fill="currentColor"/><circle cx="120" cy="112" r="4" fill="var(--dial)"/><text x="120" y="164" text-anchor="middle" font-size="11" font-weight="700" letter-spacing="2" fill="currentColor" opacity=".7">${esc(t.features.dialWord)}</text></svg>`;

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
<link rel="preload" href="/fonts/roboto-condensed-800.woff" as="font" type="font/woff" crossorigin>
<link rel="preload" href="/fonts/inter-400.woff" as="font" type="font/woff" crossorigin>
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
  return `<header class="wrap"><nav class="top" aria-label="DriveMaster AI">
<a href="/${t.lang}/" class="logo">DriveMaster <span>AI</span></a>
<a href="#how" class="nl">${esc(t.nav.how)}</a>
<a href="#features" class="nl">${esc(t.nav.features)}</a>
<a href="#faq" class="nl">${esc(t.nav.faq)}</a>
<div class="langs" role="group" aria-label="${esc(t.nav.langs)}">${langs}</div>
<button type="button" class="theme" id="theme" aria-label="${esc(t.nav.theme)}" aria-pressed="false">${sun}${moon}</button>
<a href="${START_URL}" class="btn btn-a">${esc(t.nav.cta)}</a>
</nav></header>`;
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
${nav(t)}
<main id="main" class="wrap">
<section class="hero" id="top">
<div class="hero-t">
<p class="badge">${esc(t.hero.badge)}</p>
<h1>${esc(t.hero.h1)}</h1>
<p class="lead">${esc(t.hero.lead)}</p>
<div class="row">${WEB_START_READY ? `<a href="${APP_URL}" class="btn btn-a">${esc(t.hero.web)}</a><a href="${BOT_URL}" class="btn btn-o" rel="noopener">${esc(t.hero.tg)}</a>` : `<a href="${BOT_URL}" class="btn btn-a" rel="noopener">${esc(t.hero.tg)}</a>`}</div>
<p class="note">${esc(t.hero.note)}</p>
</div>
<figure class="phone" aria-label="${esc(t.mock.label)}" style="margin:0">
<div class="ph-top" aria-hidden="true"><span>${esc(t.mock.counter)}</span><span>00:20</span></div>
<div class="bar" aria-hidden="true"><i style="width:22%"></i></div>
<p class="q" lang="pl">Czy w obszarze zabudowanym dopuszczalna prędkość wynosi 50 km/h?</p>
<p class="gl"${glossLang}>${esc(t.mock.gloss)}</p>
<div class="yn" lang="pl" aria-hidden="true"><span class="y">TAK</span><span class="n">NIE</span></div>
<figcaption class="sample">${esc(t.mock.sample)}</figcaption>
</figure>
</section>
<section class="sec" id="how" aria-labelledby="h-how">
<h2 id="h-how">${esc(t.how.h2)}</h2>
<div class="steps">${t.how.steps.map((s) => `<div class="step"><h3 class="h">${esc(s.t)}</h3><p>${esc(s.d)}</p></div>`).join('')}</div>
</section>
<section class="stats" aria-label="DriveMaster AI">${t.stats.map((s) => `<div class="stat"><b>${esc(s.n)}</b><span>${esc(s.l)}</span></div>`).join('')}</section>
<section class="sec feats" id="features" aria-labelledby="h-feat">
<h2 id="h-feat">${esc(f.h2)}</h2>
<div class="feat"><div class="ft"><h3>${esc(f.sim.h)}</h3><p>${esc(f.sim.p)}</p></div><div class="box dial">${dial(t)}<div class="v">68 <span>${esc(f.dialUnit)}</span></div></div></div>
<div class="feat rev"><div class="box bars"><small>${esc(f.sampleView)}</small>${bars}</div><div class="ft"><h3>${esc(f.mist.h)}</h3><p>${esc(f.mist.p)}</p></div></div>
<div class="feat"><div class="ft"><h3>${esc(f.ai.h)}</h3><p>${esc(f.ai.p)}</p></div><div class="box chat"><p class="me">${esc(f.chatQ)}</p><p class="ai">${esc(f.chatA)}</p></div></div>
</section>
<section class="sec" aria-labelledby="h-cmp">
<h2 id="h-cmp">${esc(t.compare.h2)}</h2>
<div class="cards"><div class="cmp o"><h3>${esc(t.compare.otherH)}</h3><ul class="l">${t.compare.other.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div><div class="cmp u"><h3>DriveMaster AI</h3><ul class="l">${t.compare.ours.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></div>
</section>
<section class="sec" aria-labelledby="h-dev">
<h2 id="h-dev">${esc(t.devices.h2)}</h2>
<div class="cards">${t.devices.items.map((d) => `<div class="dev"><h3>${esc(d.h)}</h3><p>${esc(d.p)}</p></div>`).join('')}</div>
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
<header class="wrap"><nav class="top" aria-label="DriveMaster AI"><a href="/" class="logo">DriveMaster <span>AI</span></a><button type="button" class="theme" id="theme" aria-label="${esc(t.nav.theme)}" aria-pressed="false">${sun}${moon}</button></nav></header>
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
