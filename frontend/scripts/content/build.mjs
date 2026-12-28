// Builds the /interior-design/ section as static HTML (content is in the HTML at
// load time, no client-side rendering needed).
//   node scripts/content/build.mjs                -> production: published pages into dist/
//   node scripts/content/build.mjs --mode=preview -> all drafted+ pages, noindex, into .content-preview/
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'node-html-parser';
import { analyticsHead } from '../../src/lib/tracking.js';
import {
  ROOT, DATA, SECTION, MODE_STATUSES, loadConfig, loadCities, loadCityPage, loadFacts, loadPosts, BLOG,
  renderBody, plainText, km, escapeHtml as esc, h2Sections, isFaqHeading, today,
} from './lib.mjs';

const arg = (name, dflt) => (process.argv.find((a) => a.startsWith(`--${name}=`)) || '').split('=')[1] || dflt;
const MODE = arg('mode', 'production');
const OUT = path.resolve(ROOT, arg('out', MODE === 'production' ? 'dist' : '.content-preview'));
const statuses = MODE_STATUSES[MODE];
if (!statuses) throw new Error(`Unknown mode ${MODE}`);

const config = loadConfig();
const SITE = config.siteUrl.replace(/\/$/, '');
const cities = loadCities();
const built = cities.filter((c) => statuses.includes(c.status) && loadCityPage(c));
const builtUrls = new Set(built.map((c) => c.url));
const posts = loadPosts().filter((p) => statuses.includes(p.status))
  .sort((a, b) => String(b.meta.published).localeCompare(String(a.meta.published)) || a.slug.localeCompare(b.slug));
const blogFacts = loadFacts('blog').facts;
const states = [...new Map(built.map((c) => [c.state_slug, c.state])).entries()]
  .map(([slug, name]) => ({ slug, name, url: `${SECTION}/${slug}/`, cities: built.filter((c) => c.state_slug === slug) }))
  .sort((a, b) => a.name.localeCompare(b.name));
const robots = (status) => (MODE === 'preview' || status !== 'published' ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');

function write(url, html) {
  const file = path.join(OUT, url, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

// Post-process rendered Markdown: rel on outbound links, scrollable tables.
function finishHtml(html) {
  return html
    .replace(/<a href="(https?:\/\/[^"]+)"/g, (m, href) => `<a href="${href}" rel="noopener"`)
    .replace(/<table>/g, '<div class="table-wrap"><table>')
    .replace(/<\/table>/g, '</table></div>');
}

// {{img:key}} on its own line in the Markdown -> a <figure> from the page's front-matter `images`.
// Images must be the studio's own work (or properly licensed) and captioned honestly.
// `photo: p07-1` pulls src/size/alt from data/portfolio-images.json (generated from src/content/portfolio.js).
const PHOTOS = JSON.parse(fs.readFileSync(path.join(DATA, 'portfolio-images.json'), 'utf8'));
function insertImages(html, images = {}, file = '') {
  return html.replace(/<p>\{\{img:([a-z0-9-]+)\}\}<\/p>/g, (_, key) => {
    const im = images[key]?.photo ? { ...PHOTOS[images[key].photo], ...images[key] } : images[key];
    if (images[key]?.photo && !PHOTOS[images[key].photo]) throw new Error(`${file}: unknown photo ${images[key].photo}`);
    if (!im) throw new Error(`${file}: {{img:${key}}} has no entry under images in the front matter`);
    return `<figure><img src="${esc(im.src)}" width="${im.width}" height="${im.height}" alt="${esc(im.alt)}" loading="lazy" decoding="async">${im.caption ? `<figcaption>${esc(im.caption)}</figcaption>` : ''}</figure>`;
  });
}

// {{palette:key}} on its own line -> colour swatches from the front-matter `palettes`
// ({ title, note?, colours: [{ name, hex, use }] }). Hex values stay out of the prose.
function insertPalettes(html, palettes = {}, file = '') {
  return html.replace(/<p>\{\{palette:([a-z0-9-]+)\}\}<\/p>/g, (_, key) => {
    const p = palettes[key];
    if (!p) throw new Error(`${file}: {{palette:${key}}} has no entry under palettes in the front matter`);
    return `<div class="palette"><p class="blk-t"><span>${esc(p.title)}</span></p><ul class="swatches">${p.colours
      .map((c) => `<li><span class="sw" style="background:${esc(c.hex)}"></span><b>${esc(c.name)}</b><small>${esc(c.use || '')}</small></li>`).join('')}</ul><p class="pal-note">${esc(p.note || 'Screen colours are approximate. Always check real paint and laminate samples in your own light before you decide.')}</p></div>`;
  });
}

// One mid-article prompt, placed before the fourth H2 of longer pieces.
const midCta = (lead, text) => `<div class="mid-cta"><p><b>Planning a 2BHK of your own?</b> ${esc(text)}</p><a class="btn" href="${lead}">Book a consultation ${ARROW}</a></div>`;
function insertMidCta(html, lead, text) {
  if (!lead) return html;
  let n = 0;
  return html.replace(/<h2 id=/g, (m) => (++n === 4 && (html.match(/<h2 id=/g) || []).length >= 5 ? midCta(lead, text) + m : m));
}

const leadUrl = () => (config.leadUrl ? config.leadUrl + (config.leadUrlParams || '') : '');

function nearbyFor(c, alreadyLinked) {
  const others = built
    .filter((o) => o.slug !== c.slug && !alreadyLinked.has(o.url))
    .map((o) => ({ o, d: km(c, o), same: o.state_slug === c.state_slug }));
  const close = others.filter((x) => x.d <= 300 || x.same).sort((a, b) => (b.same - a.same) || (a.d - b.d));
  // Cities with few published neighbours within 300 km still get a short list: top up with the closest guides.
  const topUp = others.filter((x) => !close.includes(x)).sort((a, b) => a.d - b.d).slice(0, Math.max(0, 3 - close.length));
  return [...close, ...topUp].slice(0, 5);
}

function extractFaqs(body) {
  const sec = h2Sections(body).find((s) => isFaqHeading(s.heading));
  if (!sec) return [];
  return sec.body.split(/^### /m).slice(1).map((p) => {
    const nl = p.indexOf('\n');
    const answerHtml = finishHtml(renderBody(p.slice(nl + 1).trim(), []).html);
    return { q: p.slice(0, nl).trim(), a: parse(answerHtml).textContent.replace(/\s+/g, ' ').trim() };
  });
}

// Shared look with the main React site: same fonts, near-black + amber palette, same header/footer structure.
const FONTS = 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=Syne:wght@400;500;600;700;800&display=swap';
const CSS = `
:root{--dark:#0e0e0e;--dark2:#141414;--foot:#080808;--amber:#fbbf24;--amber3:#fcd34d;--amber2:#fde68a;--paper:#f9f9f8;--ink:#111;--text:#2a2a2a;--muted:#6b6b6b;--line:#e6e4df;--card:#fff;--link:#92400e}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--paper);color:var(--text);font:17px/1.8 "Plus Jakarta Sans",system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased}
img{max-width:100%}a{color:var(--link);text-decoration-color:rgba(180,83,9,.35);text-underline-offset:3px}a:hover{text-decoration-color:currentColor}
.syne,h1,h2,h3{font-family:Syne,"Plus Jakarta Sans",sans-serif}
.in{max-width:1240px;margin:0 auto;padding:0 24px}
.eyebrow{display:inline-block;font:600 12px/1 "Plus Jakarta Sans",sans-serif;letter-spacing:.2em;text-transform:uppercase;color:var(--amber3)}
.pill{border:1px solid rgba(251,191,36,.35);border-radius:999px;padding:8px 14px;background:rgba(251,191,36,.06)}
.btn{display:inline-flex;align-items:center;gap:8px;background:var(--amber);color:#111;font:700 12px/1 "Plus Jakarta Sans",sans-serif;letter-spacing:.16em;text-transform:uppercase;padding:15px 24px;border-radius:999px;text-decoration:none;transition:background .2s}.btn:hover{background:var(--amber3)}
.btn-o{display:inline-flex;align-items:center;gap:8px;border:1px solid rgba(251,191,36,.4);color:var(--amber2);font:600 12px/1 "Plus Jakarta Sans",sans-serif;letter-spacing:.16em;text-transform:uppercase;padding:12px 20px;border-radius:999px;text-decoration:none;transition:all .2s}.btn-o:hover{background:var(--amber);color:#111}
.logo{text-decoration:none;display:inline-flex;align-items:baseline;gap:10px;font-family:Syne,sans-serif}.logo b{font-weight:800;font-size:24px;letter-spacing:-.02em;color:var(--amber3)}.logo span{font-weight:300;font-size:16px;letter-spacing:.25em;color:#e5e5e5}
/* header */
header.site{position:sticky;top:0;z-index:50;background:rgba(14,14,14,.94);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid rgba(255,255,255,.1)}
header.site .in{display:flex;align-items:center;justify-content:space-between;gap:24px;height:72px}
header.site nav.main{display:flex;gap:32px}header.site nav.main a{color:#d4d4d4;text-decoration:none;font-size:14px;font-weight:500;padding:4px 0;border-bottom:2px solid transparent}header.site nav.main a:hover{color:#fff}header.site nav.main a[aria-current]{color:var(--amber3);font-weight:700;border-color:var(--amber)}
.mnav{display:none;position:relative}.mnav summary{list-style:none;cursor:pointer;color:#e5e5e5;padding:8px}.mnav summary::-webkit-details-marker{display:none}
.mnav .drawer{position:fixed;left:0;right:0;top:72px;background:rgba(14,14,14,.98);border-bottom:1px solid rgba(255,255,255,.1);padding:24px;display:flex;flex-direction:column;gap:18px}.mnav .drawer a{color:#e5e5e5;text-decoration:none;font-size:18px;font-weight:500}.mnav .drawer a[aria-current]{color:var(--amber3);font-weight:700}.mnav .drawer .btn{justify-content:center;margin-top:8px}
/* hero */
.hero{background:radial-gradient(1200px 400px at 85% -10%,rgba(251,191,36,.10),transparent 60%),var(--dark);color:#f5f5f5;padding:40px 0 64px;border-bottom:1px solid rgba(255,255,255,.08)}
.crumbs{font-size:13px;color:#a3a3a3;margin-bottom:28px}.crumbs ol{list-style:none;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:8px}.crumbs li+li:before{content:"/";margin-right:8px;color:#525252}.crumbs a{color:#d4d4d4;text-decoration:none}.crumbs a:hover{color:var(--amber3)}
.hero h1{font-weight:700;font-size:clamp(32px,5.2vw,60px);line-height:1.08;letter-spacing:-.025em;color:#fff;margin:20px 0 18px;max-width:950px}
.hero .lede{color:#d4d4d4;font-size:18px;font-weight:300;max-width:720px;margin:0}.byline{font-size:14px;color:#a3a3a3;margin:0}.byline b{color:#e5e5e5;font-weight:600}
/* article layout */
.layout{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:72px;padding-top:56px;padding-bottom:88px;align-items:start}
article{max-width:760px;min-width:0}
article h2{font-weight:700;font-size:clamp(24px,3vw,32px);line-height:1.2;letter-spacing:-.015em;color:var(--ink);margin:64px 0 18px;scroll-margin-top:96px}
.prose h2:before{content:"";display:block;width:44px;height:3px;background:var(--amber);border-radius:2px;margin-bottom:18px}
article h3{font-weight:600;font-size:20px;line-height:1.35;color:var(--ink);margin:32px 0 8px}
article strong{color:var(--ink)}article ul,article ol{padding-left:22px}article li{margin:8px 0}article li::marker{color:#b45309}
.prose>blockquote:first-child,.prose blockquote{margin:0 0 32px;background:var(--card);border:1px solid var(--line);border-left:4px solid var(--amber);border-radius:16px;padding:6px 26px;box-shadow:0 1px 2px rgba(0,0,0,.03)}
.table-wrap{overflow-x:auto;margin:24px 0;border:1px solid var(--line);border-radius:16px;background:var(--card)}
table{border-collapse:collapse;width:100%;font-size:15px;line-height:1.6}th{background:var(--dark2);color:#f5f5f5;font-weight:600;text-align:left;padding:12px 16px;font-size:14px}td{padding:12px 16px;border-top:1px solid #eeece8;vertical-align:top}tr:nth-child(even) td{background:#fbfaf8}
sup.ref{font-size:11px;margin-left:1px;line-height:0}sup.ref a{text-decoration:none;color:#b45309;font-weight:600}
figure{margin:36px 0}figure img{display:block;width:100%;height:auto;border-radius:20px;background:#e7e5e4}figcaption{font-size:13px;line-height:1.6;color:var(--muted);margin-top:12px}
/* cta */
.cta{background:radial-gradient(600px 200px at 100% 0,rgba(251,191,36,.12),transparent 70%),var(--dark);color:#f5f5f5;border-radius:24px;padding:44px 40px;margin:72px 0 0}
.cta h2{color:#fff;margin:14px 0 12px;font-size:clamp(24px,3vw,34px)}.cta p{color:#d4d4d4;font-weight:300;margin:0 0 26px;max-width:560px}
/* nearby */
.nearby{margin-top:72px}.cards{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:14px}
.cards li{margin:0}.cards a{display:flex;flex-direction:column;gap:4px;height:100%;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:18px 20px;text-decoration:none;color:var(--ink);transition:border-color .2s,transform .2s}.cards a:hover{border-color:var(--amber);transform:translateY(-2px)}
.cards .t{font:600 16px/1.35 Syne,sans-serif}.cards small{color:var(--muted);font-size:13px}.cards .go{color:#b45309;font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;margin-top:auto;padding-top:10px}
/* sources */
.sources{font-size:14px;line-height:1.7;color:#525252;margin-top:72px;padding-top:8px;border-top:1px solid var(--line)}.sources h2{font-size:22px}.sources h2:before{display:none}.sources li{margin:6px 0;overflow-wrap:anywhere}
/* sidebar */
aside.side{position:sticky;top:96px;display:flex;flex-direction:column;gap:20px}
.toc{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:0 24px}.toc summary{list-style:none;cursor:pointer;padding:20px 0;min-height:44px;color:#b45309;display:flex;justify-content:space-between;align-items:center}.toc summary:after{content:"+";font:400 22px/1 "Plus Jakarta Sans",sans-serif;letter-spacing:0}.toc[open] summary:after{content:"−"}.toc[open] summary{padding-bottom:6px}.toc summary::-webkit-details-marker{display:none}
.toc ol{list-style:none;padding:0 0 14px;margin:0;counter-reset:t}.toc li{counter-increment:t;margin:0;border-top:1px solid #f0eee9}.toc li:first-child{border-top:0}
.toc a{display:flex;gap:10px;padding:9px 0;font-size:14px;line-height:1.45;color:#3f3f3f;text-decoration:none}.toc a:before{content:counter(t,decimal-leading-zero);font:600 11px/2 Syne,sans-serif;color:#b45309}.toc a:hover{color:var(--ink)}
.side-cta{background:var(--dark);color:#e5e5e5;border-radius:20px;padding:26px 24px}.side-cta p{margin:12px 0 20px;font-size:15px;line-height:1.6;color:#d4d4d4}.side-cta .t{font:700 20px/1.25 Syne,sans-serif;color:#fff;margin:12px 0 8px}.side-cta .btn{width:100%;justify-content:center}
.mcta{display:none}
/* hubs */
.hub{padding-top:56px;padding-bottom:88px}.hub h2{font-weight:700;font-size:clamp(24px,3vw,32px);color:var(--ink);margin:0 0 24px;letter-spacing:-.015em}.hub h2 a{color:inherit;text-decoration:none}.hub section+section{margin-top:64px}
.grid{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:24px}
.grid a{display:flex;flex-direction:column;height:100%;background:var(--card);border:1px solid var(--line);border-radius:20px;overflow:hidden;text-decoration:none;color:var(--text);transition:border-color .2s,transform .25s,box-shadow .25s}.grid a:hover{border-color:var(--amber);transform:translateY(-3px);box-shadow:0 18px 40px -24px rgba(0,0,0,.35)}
.grid img{display:block;width:100%;height:auto;aspect-ratio:16/10;object-fit:cover;background:#e7e5e4}.grid .b{padding:20px 22px 22px;display:flex;flex-direction:column;gap:8px;flex:1}
.grid .k{font-size:11px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:#b45309}.grid .n{font:700 22px/1.2 Syne,sans-serif;color:var(--ink)}.grid .d{font-size:14px;line-height:1.6;color:var(--muted)}.grid .go{margin-top:auto;padding-top:8px;font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#b45309}
.stat{display:flex;gap:12px;flex-wrap:wrap;margin-top:28px}.stat span{font-size:13px;color:#d4d4d4;border:1px solid rgba(255,255,255,.14);border-radius:999px;padding:8px 14px}
/* footer */
footer.site{background:var(--foot);color:#a3a3a3;border-top:1px solid rgba(255,255,255,.12);padding:72px 0 32px;font-size:14px;line-height:1.7}
footer.site .cols{display:grid;grid-template-columns:1.4fr 1fr 2fr;gap:48px;padding-bottom:48px;border-bottom:1px solid rgba(255,255,255,.08)}
footer.site h2{font:600 12px/1 "Plus Jakarta Sans",sans-serif;letter-spacing:.2em;text-transform:uppercase;color:var(--amber3);margin:0 0 18px}
footer.site ul{list-style:none;padding:0;margin:0}footer.site li{margin:0 0 8px}footer.site a{color:#d4d4d4;text-decoration:none;font-size:13px}footer.site a:hover{color:#fff}footer.site a.btn,.mnav .drawer a.btn{color:#111;font-size:12px}footer.site a.btn:hover,.mnav .drawer a.btn:hover{color:#111}
footer.site .cities{columns:3;column-gap:24px}footer.site .brand p{max-width:340px;font-size:13px;margin:18px 0}footer.site .bottom{padding-top:24px;font-size:12px;color:#737373;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}
.related{margin-top:72px}.post-meta{display:flex;flex-wrap:wrap;gap:4px 18px;margin-top:22px}.hub nav .stat{margin:0 0 8px}
.draft{background:#7f1d1d;color:#fee2e2;padding:8px 16px;text-align:center;font-size:14px}
/* hero with image */
.hgrid{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:56px;align-items:center}.hgrid h1{font-size:clamp(30px,4.2vw,54px)}
.hero-fig{margin:0}.hero-fig img{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;border-radius:24px;background:#1c1c1c;box-shadow:0 40px 80px -40px rgba(0,0,0,.8),0 0 0 1px rgba(255,255,255,.08)}.hero-fig figcaption{color:#8a8a8a;font-size:12px;margin-top:10px}
.mosaic{display:grid;grid-template-columns:1.3fr 1fr;grid-template-rows:1fr 1fr;gap:12px;height:380px}.mosaic img{width:100%;height:100%;object-fit:cover;border-radius:18px;display:block;background:#1c1c1c}.mosaic img:first-child{grid-row:1/3}
/* reading progress */
.progress{position:fixed;left:0;right:0;top:0;height:3px;z-index:60;pointer-events:none}.progress span{display:block;height:100%;background:var(--amber);transform-origin:0 50%;transform:scaleX(0)}
/* visual blocks */
.blk-t{display:flex;align-items:center;gap:10px;margin:0 0 8px;font:700 12px/1.3 "Plus Jakarta Sans",sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#92400e}.blk-t .bi{flex:none}
.callout,.takeaways,.checklist,.palette{margin:36px 0;border-radius:20px;padding:22px 26px;border:1px solid var(--line);background:var(--card)}
.callout>:last-child,.takeaways>:last-child,.checklist>:last-child,.compare .col>:last-child,.steps>:last-child{margin-bottom:0}.callout p,.takeaways p{margin:8px 0}
.callout.tip{background:#fffbeb;border-color:#fde68a}.callout.note{background:#f5f5f4;border-color:#e7e5e4}.callout.note .blk-t{color:#44403c}.callout.warn{background:#fff5f5;border-color:#fecaca}.callout.warn .blk-t{color:#b91c1c}
.takeaways{background:radial-gradient(500px 160px at 100% 0,rgba(251,191,36,.14),transparent 70%),var(--dark);border:0;color:#e5e5e5;padding:26px 30px}.takeaways .blk-t{color:var(--amber3)}.takeaways strong{color:#fff}.takeaways a{color:var(--amber2)}
.takeaways ul,.checklist ul{list-style:none;padding:0;margin:8px 0 0}.takeaways li{position:relative;padding-left:32px;margin:10px 0}.takeaways li:before{content:"";position:absolute;left:0;top:.42em;width:20px;height:20px;border-radius:50%;background:var(--amber) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23111' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m5 12 4 4L19 6'/%3E%3C/svg%3E") center/12px no-repeat}
.checklist li{position:relative;padding:11px 0 11px 38px;margin:0;border-top:1px solid #f0eee9}.checklist li:first-child{border-top:0}.checklist li:before{content:"";position:absolute;left:2px;top:15px;width:20px;height:20px;border:2px solid #d4a017;border-radius:6px;background:#fffbeb}
.steps{margin:36px 0}.steps ol{list-style:none;padding:0;margin:0;counter-reset:s}.steps li{counter-increment:s;position:relative;padding:6px 0 26px 66px;margin:0}.steps li:before{content:counter(s,decimal-leading-zero);position:absolute;left:0;top:0;width:46px;height:46px;border-radius:14px;background:var(--dark);color:var(--amber3);font:700 15px/46px Syne,sans-serif;text-align:center}.steps li:after{content:"";position:absolute;left:22px;top:54px;bottom:4px;width:2px;background:var(--line)}.steps li:last-child{padding-bottom:0}.steps li:last-child:after{display:none}.steps li>strong:first-child{display:block;font:600 18px/1.4 Syne,sans-serif;color:var(--ink);margin-bottom:2px}
.compare{margin:36px 0}.compare .cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px}.compare .col{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:22px 24px}.compare .col>:first-child{margin-top:0}.compare .col p{margin:8px 0}.compare .col ul{margin:8px 0;padding-left:20px}.compare .col p:first-child>strong:only-child{display:block;font:700 19px/1.3 Syne,sans-serif}
.col-t{font:700 12px/1 "Plus Jakarta Sans",sans-serif!important;letter-spacing:.16em;text-transform:uppercase;margin:0 0 12px!important}.dodont .col:first-child{border-top:4px solid #16a34a}.dodont .col:first-child .col-t{color:#15803d}.dodont .col:last-child{border-top:4px solid #dc2626}.dodont .col:last-child .col-t{color:#b91c1c}
.swatches{list-style:none;padding:0;margin:12px 0 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(112px,1fr));gap:14px}.swatches li{margin:0;line-height:1.4}.sw{display:block;height:96px;border-radius:14px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08);margin-bottom:10px}.swatches b{display:block;font-size:14px;color:var(--ink)}.swatches small{display:block;font-size:12px;color:var(--muted)}.pal-note{font-size:12px;color:var(--muted);margin:16px 0 0}
.mid-cta{display:flex;gap:20px;align-items:center;justify-content:space-between;background:linear-gradient(135deg,#fffbeb,#fef3c7);border:1px solid #fde68a;border-radius:20px;padding:22px 26px;margin:48px 0 8px}.mid-cta p{margin:0;font-size:16px;line-height:1.6}.mid-cta b{color:var(--ink)}.mid-cta .btn{flex:none}
.studio{display:flex;gap:20px;align-items:flex-start;background:var(--card);border:1px solid var(--line);border-radius:20px;padding:26px;margin-top:64px}.studio .mono{flex:none;width:56px;height:56px;border-radius:50%;background:var(--dark);color:var(--amber3);font:800 17px/56px Syne,sans-serif;text-align:center}.studio p{margin:0 0 10px;font-size:15px;line-height:1.7}.studio .links{display:flex;gap:18px;flex-wrap:wrap;font-size:14px;font-weight:600}
/* blog index */
.feature{display:grid;grid-template-columns:1.5fr 1fr;gap:24px}.feature .side-list{display:grid;gap:24px}.feature .big a{display:block;position:relative;height:100%;min-height:420px;border-radius:24px;overflow:hidden;color:#fff;text-decoration:none}.feature .big img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .5s}.feature .big a:hover img{transform:scale(1.03)}.feature .big .ov{position:absolute;inset:auto 0 0 0;padding:32px;background:linear-gradient(transparent,rgba(0,0,0,.85))}.feature .big .n{font:700 clamp(24px,2.6vw,34px)/1.15 Syne,sans-serif;display:block;margin:10px 0}.feature .big .d{color:#e5e5e5;font-size:15px;line-height:1.6;display:block;max-width:560px}
.feature ul{list-style:none;padding:0;margin:0}.feature .side-list a{display:grid;grid-template-columns:150px 1fr;gap:18px;align-items:center;background:var(--card);border:1px solid var(--line);border-radius:20px;overflow:hidden;text-decoration:none;color:var(--ink);transition:border-color .2s}.feature .side-list a:hover{border-color:var(--amber)}.feature .side-list img{width:100%;height:100%;min-height:130px;object-fit:cover;display:block}.feature .side-list .n{font:600 17px/1.3 Syne,sans-serif;display:block;padding-right:18px}.feature .side-list .k{display:block;margin-bottom:6px;font-size:11px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:#b45309}
.tiles{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;align-items:start}@media(min-width:1000px){.tiles{grid-template-columns:repeat(6,minmax(0,1fr))}}@media(max-width:560px){.tiles{grid-template-columns:repeat(2,minmax(0,1fr))}}.tiles a{position:relative;display:block;aspect-ratio:4/5;border-radius:20px;overflow:hidden;color:#fff;text-decoration:none}.tiles img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .5s}.tiles a:hover img{transform:scale(1.05)}.tiles span{position:absolute;inset:auto 0 0 0;padding:18px;font:700 18px/1.25 Syne,sans-serif;background:linear-gradient(transparent,rgba(0,0,0,.82))}
.grid .rt{font-size:12px;color:var(--muted);font-weight:500;letter-spacing:0;text-transform:none}.sec-head{display:flex;justify-content:space-between;align-items:baseline;gap:16px;flex-wrap:wrap}.sec-head p{margin:0 0 24px;color:var(--muted);font-size:15px;max-width:560px}
.fee{margin-top:56px}.fee ol{padding-left:22px}.fee li{margin:8px 0}.calc{background:#fafafa;border:1px solid #e5e5e5;border-radius:20px;padding:28px;margin:8px 0 40px}.calc label{display:block;font-weight:600;margin:0 0 8px}.calc input{font:inherit;font-size:20px;padding:10px 14px;border:1px solid #d4d4d4;border-radius:12px;width:180px}.calc .presets{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}.calc .presets button{font:inherit;font-size:14px;border:1px solid #d4d4d4;background:#fff;border-radius:999px;padding:8px 14px;cursor:pointer}.calc .out{font-size:20px;margin:18px 0 6px}.calc .out b{font-size:28px}.calc .note{color:#525252;font-size:14px;margin:0 0 20px}.wa{position:fixed;right:20px;bottom:20px;z-index:45;width:56px;height:56px;border-radius:50%;background:#25d366;color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 24px rgba(0,0,0,.25)}body.has-mcta .wa{bottom:84px}
@media (max-width:900px){.hgrid{grid-template-columns:1fr;gap:28px}.mosaic{height:260px}.feature{grid-template-columns:1fr}.feature .big a{min-height:340px}.mid-cta{flex-direction:column;align-items:flex-start}}
@media (max-width:560px){.feature .side-list a{grid-template-columns:110px 1fr}.studio{flex-direction:column}.callout,.takeaways,.checklist,.palette{padding:20px}.steps li{padding-left:58px}.mosaic{height:200px}}
@media (max-width:1060px){.layout{grid-template-columns:1fr;gap:0;padding-top:28px}aside.side{position:static;order:-1;margin-bottom:8px}.side-cta{display:none}article{max-width:none}
 .mcta{display:flex;position:fixed;left:12px;right:12px;bottom:12px;z-index:40;justify-content:center;box-shadow:0 10px 30px rgba(0,0,0,.35)}body.has-mcta{padding-bottom:76px}}
@media (max-width:900px){header.site nav.main,header.site .btn-o{display:none}.mnav{display:block}footer.site .cols{grid-template-columns:1fr 1fr}footer.site .brand{grid-column:1/-1}footer.site .cities{columns:2}}
@media (max-width:560px){.in{padding-left:16px;padding-right:16px}.hero{padding:28px 0 44px}.cta{padding:32px 24px;border-radius:20px}footer.site .cols{grid-template-columns:1fr}.logo b{font-size:21px}.logo span{font-size:14px}}`;

const ARROW = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
const MENU = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
const NAV = [
  { name: 'Home', url: '/' }, { name: 'About Studio', url: '/about/' }, { name: 'Services', url: '/services/' },
  { name: 'Portfolio', url: '/portfolio/' }, { name: 'City Guides', url: `${SECTION}/` }, { name: 'Blog', url: `${BLOG}/` },
];
const logo = (tag = '') => `<a class="logo" href="/" aria-label="${esc(config.siteName)} home"${tag}><b>2BHK</b><span>INTERIORS</span></a>`;
const navLinks = (current) => NAV.map((n) => `<a href="${n.url}"${n.url === current ? ' aria-current="page"' : ''}>${n.name}</a>`).join('');
const photoFor = (images = {}) => {
  const first = Object.values(images)[0];
  return first ? (first.photo ? { ...PHOTOS[first.photo], ...first } : first) : null;
};

function siteFooter() {
  const list = [...built].filter((c) => c.status === 'published' || MODE === 'preview')
    .sort((a, b) => Number(b.population || 0) - Number(a.population || 0));
  return `<footer class="site"><div class="in">
<div class="cols">
<div class="brand">${logo()}<p>Residential interior design studio based in Bengaluru, taking on projects in cities across India: mood boards, scaled 2D layouts and photorealistic 3D visualisation.</p>
<a class="btn" href="${leadUrl()}">Book consultation ${ARROW}</a></div>
<div><h2>Navigation</h2><ul>${NAV.map((n) => `<li><a href="${n.url}">${n.name}</a></li>`).join('')}<li><a href="${CALC_URL}">Design fee calculator</a></li><li><a href="mailto:hello@2bhkinteriors.in">hello@2bhkinteriors.in</a></li></ul></div>
${list.length ? `<div><h2>City guides</h2><ul class="cities">${list.map((c) => `<li><a href="${c.url}">${esc(c.city)}</a></li>`).join('')}</ul></div>` : ''}
</div>
<div class="bottom"><span>© ${new Date().getFullYear()} ${esc(config.siteName)}. All rights reserved.</span><span>Exclusively residential design</span></div>
</div></footer>`;
}

function layout({ url, title, description, status, jsonld, body, image, ogType = 'article', mobileCta = false, current = `${SECTION}/`, articleMeta = null }) {
  const canonical = SITE + url;
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta name="robots" content="${robots(status)}">
<meta name="theme-color" content="#0e0e0e">
<meta property="og:type" content="${ogType}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:site_name" content="${esc(config.siteName)}">
${image ? `<meta property="og:image" content="${SITE}${esc(image.src)}">\n<meta property="og:image:width" content="${image.width}">\n<meta property="og:image:height" content="${image.height}">\n<meta property="og:image:alt" content="${esc(image.alt)}">\n<meta name="twitter:card" content="summary_large_image">` : ''}
${articleMeta ? `<meta property="article:published_time" content="${articleMeta.published}">\n<meta property="article:modified_time" content="${articleMeta.modified}">${articleMeta.section ? `\n<meta property="article:section" content="${esc(articleMeta.section)}">` : ''}` : ''}
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
${jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('\n')}
<style>${CSS}</style>
${analyticsHead(config.ga4Id)}
</head>
<body${mobileCta ? ' class="has-mcta"' : ''}>
${MODE === 'preview' ? `<div class="draft">Preview build: status "${esc(status)}", not for publishing (noindex)</div>` : ''}
<header class="site"><div class="in">${logo()}
<nav class="main" aria-label="Main">${navLinks(current)}</nav>
<a class="btn-o" href="${leadUrl()}">Book consultation ${ARROW}</a>
<details class="mnav"><summary aria-label="Open menu">${MENU}</summary><nav class="drawer" aria-label="Mobile">${navLinks(current)}<a class="btn" href="${leadUrl()}">Book consultation ${ARROW}</a></nav></details>
</div></header>
${body}
${mobileCta ? `<a class="btn mcta" href="${leadUrl()}">Book a design consultation ${ARROW}</a>` : ''}
${siteFooter()}
${waLink()}
<script>try{var pb=document.querySelector('.progress span');if(pb){var u=function(){var h=document.documentElement,m=h.scrollHeight-h.clientHeight;pb.style.transform='scaleX('+(m>0?Math.min(1,h.scrollTop/m):0)+')'};addEventListener('scroll',u,{passive:true});u()}}catch(e){}try{if(matchMedia('(max-width:1060px)').matches)document.querySelectorAll('details.toc').forEach(function(d){d.removeAttribute('open')});document.querySelectorAll('.mnav .drawer a').forEach(function(a){a.addEventListener('click',function(){a.closest('details').removeAttribute('open')})})}catch(e){}</script>
</body>
</html>
`;
}

// H2s in the guide body get ids so the "On this page" list can link to them.
function addHeadingIds(html) {
  const toc = [];
  const used = new Set();
  const out = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_, inner) => {
    const text = inner.replace(/<[^>]+>/g, '');
    let id = text.toLowerCase().replace(/&[#a-z0-9]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';
    while (used.has(id)) id += '-2';
    used.add(id);
    toc.push({ id, text });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  return { html: out, toc };
}

function crumbs(items) {
  const html = `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items
    .map((it, i) => (i === items.length - 1 ? `<li aria-current="page">${esc(it.name)}</li>` : `<li><a href="${it.url}">${esc(it.name)}</a></li>`))
    .join('')}</ol></nav>`;
  const ld = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: SITE + it.url })),
  };
  return { html, ld };
}

const hubCard = (c, i) => {
  const meta = loadCityPage(c).meta;
  const img = photoFor(meta.images);
  return `<li><a href="${c.url}">${img ? `<img src="${esc(img.src)}" width="${img.width}" height="${img.height}" alt="" loading="${i < 3 ? 'eager' : 'lazy'}" decoding="async">` : ''}<span class="b"><span class="k">${esc(c.state)}</span><span class="n">${esc(c.city)}</span><span class="d">${esc(meta.description)}</span><span class="go">Read the guide →</span></span></a></li>`;
};
const byPopulation = (a, b) => Number(b.population || 0) - Number(a.population || 0);

const author = config.author;
const authorLine = `${esc(author.name)}${author.role ? `, ${esc(author.role)}` : ''}`;

// --- Design fee (the studio's own published fee) --------------------------------
// One place for the figure, so the city guides, the calculator and the site agree.
const FEE = { min: 50, max: 70, ...(config.designFee || {}) };
const CALC_URL = `${SECTION}/2bhk-interior-cost-calculator/`;
const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
const feeRange = (sqft) => `${inr(sqft * FEE.min)}–${inr(sqft * FEE.max).slice(1)}`;
const FEE_EXAMPLES = [550, 650, 800];
// Shown on every city guide, after the article body: what design costs, and how
// online design works for a homeowner who is not in Bengaluru.
function feeBox(c) {
  const city = esc(c.city);
  return `<section class="prose fee" aria-labelledby="fee-h"><h2 id="fee-h">What design costs for a 2BHK in ${city}</h2>
<p>Our design fee is ${inr(FEE.min)}–${FEE.max} per sq ft of carpet area. Where your home falls in that range depends on the stages you choose, the number of rooms, design complexity and site visits. The same fee applies in ${city} as anywhere else, and you get a written, fixed quote after the first consultation.</p>
<div class="table-wrap"><table><thead><tr><th>Carpet area</th><th>Design fee (mood board, 2D, 3D)</th></tr></thead><tbody>${FEE_EXAMPLES.map((a) => `<tr><td>${a} sq ft</td><td>${feeRange(a)}</td></tr>`).join('')}</tbody></table></div>
<p>Carpentry, civil work and furnishing are priced separately by the contractor who builds from our drawings. Try the <a href="${CALC_URL}">design fee calculator</a> with your own carpet area.</p>
<h3>How online design works from ${city}</h3>
<ol><li><b>Video consultation.</b> We talk through your rooms, family and budget, and you share the builder's floor plan and a few photos.</li>
<li><b>Measurements.</b> You or your contractor take the room sizes using our checklist, so the drawings match the site.</li>
<li><b>Mood board, 2D layout and 3D renders.</b> You review each stage on screen and ask for changes before the next one starts.</li>
<li><b>Handover package.</b> Scaled drawings and a material specification that any ${city} carpenter or contractor can quote and build from.</li></ol>
</section>`;
}
const WA = String(config.whatsappNumber || '').replace(/\D/g, '');
const waLink = () => (WA.length >= 10 ? `<a class="wa" href="https://wa.me/${WA}?text=${encodeURIComponent(config.whatsappMessage || "Hi 2BHK Interiors, I'd like to talk about designing my home.")}" target="_blank" rel="noopener" aria-label="Chat with 2BHK Interiors on WhatsApp"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3Z"/></svg></a>` : '');

// --- City pages ---------------------------------------------------------------
for (const c of built) {
  const page = loadCityPage(c);
  const { facts } = loadFacts(c.slug);
  const m = page.meta;
  const { html, sources } = renderBody(page.body, facts);
  const content = insertImages(finishHtml(html), m.images, page.file);
  const linked = new Set([...content.matchAll(/href="(\/interior-design\/[^"#]+)"/g)].map((x) => x[1]));
  const nearby = nearbyFor(c, linked);
  const faqs = extractFaqs(page.body);
  const bc = crumbs([
    { name: 'Home', url: '/' }, { name: 'Interior Design', url: `${SECTION}/` },
    { name: c.state, url: `${SECTION}/${c.state_slug}/` }, { name: c.city, url: c.url },
  ]);
  const lead = leadUrl();
  const disclosure = config.disclosure || '';
  const updated = m.updated || today();
  const published = c.publish_date || m.published || updated;
  const jsonld = [
    {
      '@context': 'https://schema.org', '@type': 'Article', headline: m.h1, description: m.description,
      author: { '@type': 'Person', name: author.name, ...(author.url ? { url: author.url } : {}) },
      publisher: { '@type': 'Organization', '@id': SITE + '/#organization', name: config.siteName, url: SITE + '/' },
      datePublished: published, dateModified: updated, mainEntityOfPage: SITE + c.url, inLanguage: 'en-IN',
    },
    bc.ld,
    ...(faqs.length ? [{
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    }] : []),
  ];
  const sourceTypes = [...new Set(facts.filter((f) => sources.some((s) => s.url === f.source_url)).map((f) => f.source_type).filter(Boolean))];
  const { html: prose, toc } = addHeadingIds(content);
  const fmt = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  const body = `<main>
<section class="hero"><div class="in">
${bc.html}
<span class="eyebrow pill">City guide · ${esc(c.state)}</span>
<h1>${esc(m.h1)}</h1>
<p class="byline">Last updated <time datetime="${updated}">${fmt(updated)}</time> · Written by <b>${authorLine}</b>${config.reviewer ? ` · Reviewed by ${esc(config.reviewer.name)}` : ''}</p>
${disclosure ? `<p class="byline">${esc(disclosure)}</p>` : ''}
</div></section>
<div class="in layout">
<article>
<div class="prose">
${prose}
</div>
${feeBox(c)}
${lead ? `<section class="cta" aria-labelledby="cta-h"><span class="eyebrow">Design consultation</span><h2 id="cta-h">${esc(m.cta_heading || `Planning interiors in ${c.city}?`)}</h2>
<p>${esc(m.cta_text || `Tell us about your home and we will get back to you to talk through your floor plan, budget and timeline.`)}</p>
<a class="btn" href="${lead}">Talk to 2BHK Interiors ${ARROW}</a></section>` : ''}
${nearby.length ? `<section class="nearby" aria-labelledby="nearby-h"><h2 id="nearby-h">${nearby.some((x) => x.d > 300 && !x.same) ? 'More city guides' : 'Nearby city guides'}</h2><ul class="cards">${nearby
    .map(({ o, d }) => `<li><a href="${o.url}"><span class="t">Interior design in ${esc(o.city)}</span><small>${Math.round(d)} km away</small><span class="go">Read guide →</span></a></li>`).join('')}</ul></section>` : ''}
<section class="sources" aria-labelledby="src-h"><h2 id="src-h">How we researched this page</h2>
<p>We checked every figure on this page against the sources below on the dates shown${sourceTypes.length ? ` (${sourceTypes.map(esc).join(', ')})` : ''}. If you spot something out of date, tell us and we will correct it.</p>
<ol>${sources.map((s, i) => `<li id="source-${i + 1}">${esc(s.publisher)}: <a href="${s.url}" rel="noopener">${esc(s.title)}</a> (accessed ${esc(s.accessed)})</li>`).join('')}</ol>
</section>
</article>
<aside class="side" aria-label="On this page">
${toc.length ? `<details class="toc" open><summary class="eyebrow">On this page</summary><ol>${toc.map((t) => `<li><a href="#${t.id}">${t.text}</a></li>`).join('')}</ol></details>` : ''}
${lead ? `<div class="side-cta"><span class="eyebrow">Free to ask</span><p class="t">Planning a home in ${esc(c.city)}?</p><p>Share your floor plan and budget. We will suggest layouts and materials that suit your home.</p><a class="btn" href="${lead}">Book consultation ${ARROW}</a></div>` : ''}
</aside>
</div>
</main>`;
  write(c.url, layout({ url: c.url, title: m.title, description: m.description, status: c.status, jsonld, body, image: photoFor(m.images), mobileCta: !!lead }));
}

// --- Hubs (only when there is something to list) --------------------------------
const hubCta = () => (leadUrl() ? `<section class="cta" aria-labelledby="hub-cta-h"><span class="eyebrow">Design consultation</span><h2 id="hub-cta-h">Planning interiors for your home?</h2><p>2BHK Interiors takes on projects in cities across India. Share your floor plan and budget, and we will suggest layouts, storage and materials that fit.</p><a class="btn" href="${leadUrl()}">Book a design consultation ${ARROW}</a></section>` : '');
for (const s of states) {
  const bc = crumbs([{ name: 'Home', url: '/' }, { name: 'Interior Design', url: `${SECTION}/` }, { name: s.name, url: s.url }]);
  const list = [...s.cities].sort(byPopulation).map(hubCard).join('');
  write(s.url, layout({
    url: s.url, status: s.cities.some((c) => c.status === 'published') ? 'published' : 'drafted', ogType: 'website',
    title: `Interior Design City Guides for ${s.name} | ${config.siteName}`,
    description: `Researched interior design guides for cities in ${s.name}: local homes, climate-led material choices, budgets and how to choose a designer.`,
    image: photoFor(loadCityPage([...s.cities].sort(byPopulation)[0]).meta.images),
    jsonld: [bc.ld],
    body: `<main><section class="hero"><div class="in">${bc.html}<span class="eyebrow pill">City guides · ${esc(s.name)}</span><h1>Interior design guides for ${esc(s.name)}</h1><p class="lede">Each guide covers the homes, climate and practical planning questions specific to that city, with a source for every figure.</p><div class="stat"><span>${s.cities.length} city guides</span><span>Census, IMD and state economic data</span><span>Written by ${esc(author.name)}</span></div></div></section>
<div class="in hub"><section aria-label="Cities in ${esc(s.name)}"><ul class="grid">${list}</ul></section>
<section><p><a href="${SECTION}/">See guides for other states</a></p>${hubCta()}</section></div></main>`,
  }));
}
if (states.length) {
  const bc = crumbs([{ name: 'Home', url: '/' }, { name: 'Interior Design', url: `${SECTION}/` }]);
  const groups = states.map((s) => `<section aria-labelledby="st-${s.slug}"><h2 id="st-${s.slug}"><a href="${s.url}">${esc(s.name)}</a></h2><ul class="grid">${[...s.cities].sort(byPopulation).map(hubCard).join('')}</ul></section>`).join('');
  const guideList = posts.length ? `<section aria-labelledby="blog-h"><h2 id="blog-h"><a href="${BLOG}/">From the 2BHK Interiors blog</a></h2><ul class="cards">${posts.slice(0, 6).map((p) => `<li><a href="${p.url}"><span class="t">${esc(p.meta.h1)}</span><small>${esc(p.meta.category || '')}</small><span class="go">Read article →</span></a></li>`).join('')}</ul></section>` : '';
  write(`${SECTION}/`, layout({
    url: `${SECTION}/`, status: built.some((c) => c.status === 'published') ? 'published' : 'drafted', ogType: 'website',
    title: `Interior Design Guides for Indian Cities | ${config.siteName}`,
    description: 'City-by-city interior design guides for India: housing, climate-led material choices, budgets and how to choose a designer, with sources for every figure.',
    image: photoFor(loadCityPage([...built].sort(byPopulation)[0]).meta.images),
    jsonld: [bc.ld],
    body: `<main><section class="hero"><div class="in">${bc.html}<span class="eyebrow pill">City guides</span><h1>Interior design guides for Indian cities</h1><p class="lede">Practical, sourced guides to planning home interiors city by city: what homes are like, how the climate affects materials, and how to compare quotes.</p><div class="stat"><span>${built.length} city guides</span><span>${states.length} ${states.length === 1 ? 'state' : 'states'}</span></div></div></section>
<div class="in hub">${guideList}${groups}<section>${hubCta()}</section></div></main>`,
  }));
}

// --- Blog ------------------------------------------------------------------------
// Posts answer common 2BHK planning questions. Schema: BlogPosting + BreadcrumbList,
// plus FAQPage when the post has a visible "Frequently asked questions" section.
const BLOG_ID = `${SITE}${BLOG}/#blog`;
const FOUNDER_ID = `${SITE}/about/#founder`;
const authorLd = () => ({
  '@type': 'Person', '@id': FOUNDER_ID, name: author.name,
  ...(author.url ? { url: author.url } : {}), jobTitle: 'Founder',
  worksFor: { '@id': SITE + '/#organization' },
});
const publisherLd = () => ({ '@type': 'Organization', '@id': SITE + '/#organization', name: config.siteName, url: SITE + '/', logo: { '@type': 'ImageObject', url: SITE + '/favicon.svg' } });
const readMins = (words) => Math.max(1, Math.round(words / 220));
const heroFor = (m) => {
  const h = m.hero;
  if (!h) return null;
  const img = h.photo ? { ...PHOTOS[h.photo], ...h } : h;
  if (!img.src) throw new Error(`hero photo ${h.photo} not found in portfolio-images.json`);
  return img;
};
const cardImg = (p) => heroFor(p.meta) || photoFor(p.meta.images);
const fmtDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
const postCard = (p, i) => {
  const img = cardImg(p);
  return `<li><a href="${p.url}">${img ? `<img src="${esc(img.src)}" width="${img.width}" height="${img.height}" alt="" loading="${i < 3 ? 'eager' : 'lazy'}" decoding="async">` : ''}<span class="b"><span class="k">${esc(p.meta.category || 'Planning')}${p.words ? ` <span class="rt">· ${readMins(p.words)} min read</span>` : ''}</span><span class="n">${esc(p.meta.h1)}</span><span class="d">${esc(p.meta.description)}</span><span class="go">Read article →</span></span></a></li>`;
};
function relatedFor(p) {
  const pick = (p.meta.related || []).map((slug) => posts.find((o) => o.slug === slug)).filter(Boolean);
  const same = posts.filter((o) => o.slug !== p.slug && o.meta.category === p.meta.category && !pick.includes(o));
  const rest = posts.filter((o) => o.slug !== p.slug && !pick.includes(o) && !same.includes(o));
  return [...pick, ...same, ...rest].filter((o) => o.slug !== p.slug).slice(0, 3);
}

for (const p of posts) p.words = plainText(p.body).split(/\s+/).filter(Boolean).length;
for (const p of posts) {
  const m = p.meta;
  const { html, sources } = renderBody(p.body, blogFacts);
  const content = insertPalettes(insertImages(finishHtml(html), m.images, p.file), m.palettes, p.file);
  const { html: withIds, toc } = addHeadingIds(content);
  const lead = leadUrl();
  const prose = insertMidCta(withIds, lead, m.mid_cta || 'Send us your floor plan. We will suggest a layout and a storage plan before you spend on anything.');
  const faqs = extractFaqs(p.body);
  const hero = heroFor(m);
  const image = hero || photoFor(m.images);
  const published = String(m.published);
  const updated = String(m.updated || m.published);
  const words = parse(html).textContent.split(/\s+/).filter(Boolean).length;
  const bc = crumbs([{ name: 'Home', url: '/' }, { name: 'Blog', url: `${BLOG}/` }, { name: m.h1, url: p.url }]);
  const jsonld = [
    {
      '@context': 'https://schema.org', '@type': 'BlogPosting', '@id': `${SITE}${p.url}#article`,
      headline: m.h1, description: m.description,
      ...(image ? { image: { '@type': 'ImageObject', url: SITE + image.src, width: image.width, height: image.height } } : {}),
      author: authorLd(), publisher: publisherLd(),
      datePublished: published, dateModified: updated,
      mainEntityOfPage: { '@type': 'WebPage', '@id': SITE + p.url },
      isPartOf: { '@type': 'Blog', '@id': BLOG_ID, name: `${config.siteName} Blog` },
      articleSection: m.category, keywords: [m.primary_keyword, ...(m.secondary_keywords || [])].filter(Boolean).join(', '),
      wordCount: words, inLanguage: 'en-IN',
    },
    bc.ld,
    ...(faqs.length ? [{
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    }] : []),
  ];
  const related = relatedFor(p);
  const body = `<main>
<div class="progress" aria-hidden="true"><span></span></div>
<section class="hero"><div class="in">
${bc.html}
<div${hero ? ' class="hgrid"' : ''}><div>
<span class="eyebrow pill">${esc(m.category || 'Planning')}</span>
<h1>${esc(m.h1)}</h1>
<p class="lede">${esc(m.description)}</p>
<div class="post-meta"><p class="byline">Written by <b>${authorLine}</b></p><p class="byline">Published <time datetime="${published}">${fmtDate(published)}</time>${updated !== published ? ` · Updated <time datetime="${updated}">${fmtDate(updated)}</time>` : ''}</p><p class="byline">${readMins(words)} min read</p></div>
</div>${hero ? `<figure class="hero-fig"><img src="${esc(hero.src)}" width="${hero.width}" height="${hero.height}" alt="${esc(hero.alt)}" fetchpriority="high" decoding="async"><figcaption>${esc(hero.caption || 'A 2BHK Interiors design (3D visualisation)')}</figcaption></figure>` : ''}</div>
</div></section>
<div class="in layout">
<article>
<div class="prose">
${prose}
</div>
${lead ? `<section class="cta" aria-labelledby="cta-h"><span class="eyebrow">Design consultation</span><h2 id="cta-h">${esc(m.cta_heading || 'Want a second opinion on your 2BHK plan?')}</h2>
<p>${esc(m.cta_text || 'Share your floor plan and budget. We will talk you through layouts, storage and materials before you commit to anything.')}</p>
<a class="btn" href="${lead}">Talk to 2BHK Interiors ${ARROW}</a></section>` : ''}
<section class="studio" aria-label="About the author"><span class="mono" aria-hidden="true">${esc(author.name.slice(0, 2).toUpperCase())}</span><div><p><b>Written by ${authorLine}.</b> ${esc(config.siteName)} is a residential interior design studio based in Bengaluru that plans two-bedroom homes for clients in cities across India, from mood boards to scaled 2D layouts and 3D visualisation.</p><p class="links"><a href="/about/">About the studio</a><a href="/portfolio/">See our portfolio</a><a href="/services/">How we work</a></p></div></section>
${related.length ? `<section class="related" aria-labelledby="related-h"><h2 id="related-h">Keep reading</h2><ul class="grid">${related.map((o) => postCard(o, 9)).join('')}</ul></section>` : ''}
${sources.length ? `<section class="sources" aria-labelledby="src-h"><h2 id="src-h">Sources</h2><ol>${sources.map((s, i) => `<li id="source-${i + 1}">${esc(s.publisher)}: <a href="${s.url}" rel="noopener">${esc(s.title)}</a> (accessed ${esc(s.accessed)})</li>`).join('')}</ol></section>` : ''}
</article>
<aside class="side" aria-label="On this page">
${toc.length ? `<details class="toc" open><summary class="eyebrow">On this page</summary><ol>${toc.map((t) => `<li><a href="#${t.id}">${t.text}</a></li>`).join('')}</ol></details>` : ''}
${lead ? `<div class="side-cta"><span class="eyebrow">Free to ask</span><p class="t">Planning a 2BHK?</p><p>Share your floor plan and budget. We will suggest layouts and materials that suit your home.</p><a class="btn" href="${lead}">Book consultation ${ARROW}</a></div>` : ''}
</aside>
</div>
</main>`;
  write(p.url, layout({
    url: p.url, title: m.title, description: m.description, status: p.status, jsonld, body, image,
    mobileCta: !!lead, current: `${BLOG}/`, articleMeta: { published, modified: updated, section: m.category },
  }));
}

if (posts.length) {
  const bc = crumbs([{ name: 'Home', url: '/' }, { name: 'Blog', url: `${BLOG}/` }]);
  const cats = [...new Set(posts.map((p) => p.meta.category || 'Planning'))];
  const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const CAT_INTRO = {
    'Room ideas': 'Room-by-room plans for a two-bedroom flat, shown with our own 3D visualisations.',
    'Styles & colour': 'Looks that suit compact Indian homes, with palettes and the materials that carry them.',
    'Layout & rooms': 'Space planning, storage and how each room should work day to day.',
    Materials: 'Boards, finishes, ceilings and colours: what lasts and what to skip.',
    'Costs & budgeting': 'Where the money goes, how quotes differ and where you can save.',
    Process: 'From possession to handover: what happens when, and what you need to prepare.',
    'Hiring & contracts': 'Choosing a designer, reading a contract and paying in safe stages.',
  };
  const order = Object.keys(CAT_INTRO);
  cats.sort((a, b) => (order.indexOf(a) + 99) % 99 - (order.indexOf(b) + 99) % 99);
  const featured = [...posts].sort((a, b) => (b.meta.featured ? 1 : 0) - (a.meta.featured ? 1 : 0) || String(b.meta.published).localeCompare(String(a.meta.published))).slice(0, 4);
  const [big, ...side] = featured;
  const bigImg = cardImg(big);
  const featureHtml = `<section aria-labelledby="start-h"><div class="sec-head"><h2 id="start-h">Start here</h2><p>New to planning a two-bedroom home? These guides are a good place to begin.</p></div><div class="feature"><div class="big"><a href="${big.url}">${bigImg ? `<img src="${esc(bigImg.src)}" width="${bigImg.width}" height="${bigImg.height}" alt="" fetchpriority="high" decoding="async">` : ''}<span class="ov"><span class="eyebrow pill">${esc(big.meta.category)}</span><span class="n">${esc(big.meta.h1)}</span><span class="d">${esc(big.meta.description)}</span></span></a></div><ul class="side-list">${side.map((o) => { const im = cardImg(o); return `<li><a href="${o.url}">${im ? `<img src="${esc(im.src)}" width="${im.width}" height="${im.height}" alt="" decoding="async">` : '<span></span>'}<span><span class="k">${esc(o.meta.category)}</span><span class="n">${esc(o.meta.h1)}</span></span></a></li>`; }).join('')}</ul></div></section>`;
  const roomPosts = posts.filter((o) => o.meta.tile);
  const tilesHtml = roomPosts.length ? `<section aria-labelledby="rooms-h"><div class="sec-head"><h2 id="rooms-h">Browse by room</h2><p>Pick a room to see layouts, storage and finishes that work in a two-bedroom flat.</p></div><ul class="tiles">${roomPosts.map((o) => { const im = cardImg(o); return `<li><a href="${o.url}"><img src="${esc(im.src)}" width="${im.width}" height="${im.height}" alt="" loading="lazy" decoding="async"><span>${esc(o.meta.tile)}</span></a></li>`; }).join('')}</ul></section>` : '';
  const groups = featureHtml + tilesHtml + cats.map((cat) => { const list = posts.filter((p) => (p.meta.category || 'Planning') === cat); return `<section aria-labelledby="cat-${slugify(cat)}"><div class="sec-head"><h2 id="cat-${slugify(cat)}">${esc(cat)}</h2>${CAT_INTRO[cat] ? `<p>${esc(CAT_INTRO[cat])} ${list.length} ${list.length === 1 ? 'article' : 'articles'}.</p>` : ''}</div><ul class="grid">${list.map((o, i) => postCard(o, i + 4)).join('')}</ul></section>`; }).join('');
  const jsonld = [
    {
      '@context': 'https://schema.org', '@type': 'Blog', '@id': BLOG_ID, name: `${config.siteName} Blog`,
      url: `${SITE}${BLOG}/`, description: 'Answers to common 2BHK interior design questions: costs, layouts, materials, storage, timelines and hiring a designer.',
      inLanguage: 'en-IN', publisher: publisherLd(),
      blogPost: posts.map((p) => ({ '@type': 'BlogPosting', '@id': `${SITE}${p.url}#article`, headline: p.meta.h1, url: SITE + p.url, datePublished: String(p.meta.published), dateModified: String(p.meta.updated || p.meta.published), author: { '@id': FOUNDER_ID } })),
    },
    bc.ld,
  ];
  const nav = `<nav aria-label="Blog categories"><div class="stat">${cats.map((cat) => `<a class="btn-o" href="#cat-${slugify(cat)}">${esc(cat)}</a>`).join('')}</div></nav>`;
  write(`${BLOG}/`, layout({
    url: `${BLOG}/`, status: posts.some((p) => p.status === 'published') ? 'published' : 'drafted', ogType: 'website', current: `${BLOG}/`,
    title: `2BHK Interior Design Blog: Costs & Planning | ${config.siteName}`,
    description: 'Straight answers to common 2BHK interior design questions: what drives cost, layouts, storage, materials, timelines, contracts and choosing a designer.',
    image: bigImg, jsonld,
    body: `<main><section class="hero"><div class="in">${bc.html}<span class="eyebrow pill">Blog</span><h1>2BHK interior design, answered</h1><p class="lede">Room ideas, styles and straight answers for planning a two-bedroom home: how to plan each room, which looks and materials hold up, where the money goes, and how to hire and pay a designer safely.</p>${nav}</div></section>
<div class="in hub">${groups}<section><p>Looking for advice for a specific city? See our <a href="${SECTION}/">city-by-city interior design guides</a>, or read the <a href="/2bhk-interior-design/">complete 2BHK planning guide</a>.</p>${hubCta()}</section></div></main>`,
  }));
}

// --- Design fee calculator -------------------------------------------------------
// A small static tool: carpet area in, the studio's design fee range out. It only
// uses the published fee, so it never guesses execution costs.
{
  const bc = crumbs([{ name: 'Home', url: '/' }, { name: 'Interior Design', url: `${SECTION}/` }, { name: 'Design fee calculator', url: CALC_URL }]);
  const faqs = [
    ['How is the design fee worked out?', `It is ${inr(FEE.min)}–${FEE.max} per sq ft of carpet area. Where your home falls in that range depends on the stages you choose, the number of rooms, design complexity and site visits. You get a written, fixed quote after the first consultation.`],
    ['Does the fee include carpentry, furniture or civil work?', 'No. The fee covers the design stages you book (mood board, 2D layout and 3D renders) and the handover drawings. Execution is priced separately by the contractor who builds from them, so you can compare contractor quotes on the same drawings.'],
    ['Where do I find my carpet area?', "Your builder's sale agreement and the project's RERA registration state the carpet area of the flat. It is the usable floor area inside the walls, so it is smaller than the built-up or super built-up area in most brochures."],
    ['Can you design my home if I am not in Bengaluru?', 'Yes. Design is done online: a video consultation, room measurements taken with our checklist, then the mood board, 2D layout and 3D renders reviewed on screen. The handover package lets a local carpenter or contractor quote and build.'],
    ['Can I book only one room or one stage?', 'Yes. Each service can be booked on its own and the fee is worked out room by room. A mood board alone is the quickest way to settle on a style, and you can add 2D and 3D later.'],
  ];
  const jsonld = [bc.ld, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }];
  const presets = [['1BHK', 450], ['2BHK', 650], ['3BHK', 950]];
  write(CALC_URL, layout({
    url: CALC_URL, status: 'published', ogType: 'website', current: `${SECTION}/`, mobileCta: !!leadUrl(),
    title: `2BHK Interior Design Fee Calculator | ${config.siteName}`,
    description: `Work out the design fee for your flat from its carpet area: ${inr(FEE.min)}–${FEE.max} per sq ft for mood board, 2D layout and 3D renders, anywhere in India.`,
    image: photoFor({ a: { photo: 'p07-1' } }),
    jsonld,
    body: `<main><section class="hero"><div class="in">${bc.html}<span class="eyebrow pill">Calculator</span><h1>Interior design fee calculator</h1><p class="lede">Enter your flat's carpet area to see what 2BHK Interiors charges for design. The fee is the same in every city, because the design work is done online.</p></div></section>
<div class="in hub"><section class="calc" aria-labelledby="calc-h"><h2 id="calc-h">Your design fee</h2>
<form id="feecalc" onsubmit="return false"><label for="area">Carpet area (sq ft)</label><input id="area" name="area" type="number" inputmode="numeric" min="100" max="10000" step="10" value="650">
<div class="presets" role="group" aria-label="Example sizes">${presets.map(([n, a]) => `<button type="button" data-a="${a}">${n} · ${a} sq ft</button>`).join('')}</div>
<p class="out" aria-live="polite">Design fee: <b id="fee">${feeRange(650)}</b></p>
<p class="note">Example sizes only. Your exact figure comes in a written, fixed quote after the first consultation. Execution (carpentry, civil work and furnishing) is priced separately by your contractor.</p>
${leadUrl() ? `<a class="btn" id="calc-cta" href="${leadUrl()}">Get my fixed quote ${ARROW}</a>` : ''}</form></section>
<section class="prose" aria-labelledby="calc-faq-h"><h2 id="calc-faq-h">Frequently asked questions</h2>${faqs.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}
<p>Planning in a particular city? Read our <a href="${SECTION}/">city-by-city interior design guides</a>.</p></section></div></main>
<script>(function(){var f=document.getElementById('feecalc');if(!f)return;var a=document.getElementById('area'),o=document.getElementById('fee'),mn=${FEE.min},mx=${FEE.max};function r(n){return Math.round(n).toLocaleString('en-IN')}function u(){var v=Math.max(0,Number(a.value)||0);o.textContent=v?'₹'+r(v*mn)+'–'+r(v*mx):'enter an area'}a.addEventListener('input',u);f.querySelectorAll('[data-a]').forEach(function(b){b.addEventListener('click',function(){a.value=b.getAttribute('data-a');u()})});var c=document.getElementById('calc-cta');if(c)c.addEventListener('click',function(){try{window.gtag&&gtag('event','calculator_quote_click',{carpet_area:Number(a.value)||0})}catch(e){}});u()})();</script>`,
  }));
}

// --- Sitemap + robots -------------------------------------------------------------
const pages = [
  ...(states.length ? [{ url: `${SECTION}/`, lastmod: today() }] : []),
  ...states.map((s) => ({ url: s.url, lastmod: today() })),
  { url: CALC_URL, lastmod: today() },
  ...built.map((c) => ({ url: c.url, lastmod: loadCityPage(c).meta.updated || today(), status: c.status })),
  ...(posts.length ? [{ url: `${BLOG}/`, lastmod: posts.map((p) => String(p.meta.updated || p.meta.published)).sort().pop() }] : []),
  ...posts.map((p) => ({ url: p.url, lastmod: String(p.meta.updated || p.meta.published || today()), status: p.status })),
].filter((p) => MODE === 'preview' || !p.status || p.status === 'published');
fs.mkdirSync(OUT, { recursive: true });
const urlTags = pages.map((p) => `  <url>\n    <loc>${SITE}${p.url}</loc>\n    <lastmod>${p.lastmod}</lastmod>\n  </url>`).join('\n');
if (MODE === 'production') {
  // One sitemap for the whole site: add the guides to the sitemap.xml that prerender.mjs wrote.
  const sitemapFile = path.join(OUT, 'sitemap.xml');
  if (pages.length) {
    if (!fs.existsSync(sitemapFile)) throw new Error('dist/sitemap.xml missing: run the Vite build and prerender first');
    const xml = fs.readFileSync(sitemapFile, 'utf8');
    fs.writeFileSync(sitemapFile, xml.replace('</urlset>', `${urlTags}\n</urlset>`));
  }
} else if (pages.length) {
  // Preview only (QA reads it); never deployed.
  fs.writeFileSync(path.join(OUT, 'sitemap-interior-design.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlTags}
</urlset>
`);
}

// --- Link graph (article/main links only, header/footer excluded) ---------------
const graph = {};
const allPages = [
  ...built.map((c) => ({ url: c.url, title: loadCityPage(c).meta.title, type: 'city', state: c.state, lat: c.lat, lon: c.lon })),
  ...states.map((s) => ({ url: s.url, title: s.name, type: 'state-hub', state: s.name })),
  ...(states.length ? [{ url: `${SECTION}/`, title: 'National hub', type: 'national-hub' }] : []),
  { url: CALC_URL, title: 'Design fee calculator', type: 'tool' },
  ...(posts.length ? [{ url: `${BLOG}/`, title: 'Blog index', type: 'blog-index' }] : []),
  ...posts.map((p) => ({ url: p.url, title: p.meta.title, type: 'post', category: p.meta.category })),
];
for (const p of allPages) {
  const root = parse(fs.readFileSync(path.join(OUT, p.url, 'index.html'), 'utf8'));
  const out = [...new Set(root.querySelectorAll('main a').map((a) => a.getAttribute('href')).filter((h) => h && (h.startsWith(SECTION) || h.startsWith(`${BLOG}/`))))];
  graph[p.url] = { ...p, outbound: out, inbound: [] };
}
for (const [from, p] of Object.entries(graph)) for (const to of p.outbound) graph[to]?.inbound.push(from);
const graphFile = MODE === 'production' ? path.join(DATA, 'link-graph.json') : path.join(OUT, 'link-graph.json');
fs.writeFileSync(graphFile, JSON.stringify({ generated: today(), mode: MODE, pages: graph }, null, 2) + '\n');

console.log(`[content] ${MODE}: ${built.length} city pages, ${states.length} state hubs, ${posts.length} blog posts -> ${path.relative(ROOT, OUT)}`);
if (!builtUrls.size) console.log('[content] no city pages with a buildable status yet');
