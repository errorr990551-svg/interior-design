// Turns an approved page draft (content/pages/*.md) into the data the React pages render.
// The Markdown is the only copy of the text: title, description, H1, body and FAQ schema all come
// from it. Runs at build time through the Vite plugin at the bottom, so no Markdown parser ships
// to the browser.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import { marked } from 'marked';
import { parse } from 'node-html-parser';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const PHOTOS = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'portfolio-images.json'), 'utf8'));

export const LEAD_HREF = '/#consultation';

export const slugify = (text) =>
  text.toLowerCase().replace(/&[#a-z0-9]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';

// A paragraph that holds only the consultation link is the page's call to action: style it as a button.
export const ctaButtons = (html, icon = '') =>
  html.replace(/<p><a href="\/#consultation">([^<]+)<\/a><\/p>/g, `<p class="cta-line"><a class="btn" href="${LEAD_HREF}">$1${icon}</a></p>`);

// Tables scroll inside their own box on narrow screens, and stay reachable by keyboard.
export const scrollTables = (html) =>
  html
    .replace(/<table>/g, '<div class="table-wrap" tabindex="0" role="region" aria-label="Table"><table>')
    .replace(/<\/table>/g, '</table></div>');

const render = (md) => ctaButtons(scrollTables(marked.parse(md.trim()).trim()));
const text = (html) => parse(html).textContent.replace(/\s+/g, ' ').trim();

// "intro\n### A\n...\n### B\n..." -> { before: 'intro', items: [{ heading, body }] }
function split(md, marker) {
  const [before, ...rest] = md.split(new RegExp(`^${marker} `, 'm'));
  return {
    before: before.trim(),
    items: rest.map((part) => {
      const nl = part.indexOf('\n');
      return { heading: part.slice(0, nl).trim(), body: part.slice(nl + 1).trim() };
    }),
  };
}

export function parsePage(source, file = '') {
  const { data, content } = matter(source);
  for (const key of ['title', 'description', 'h1', 'updated']) if (!data[key]) throw new Error(`${file}: missing "${key}"`);

  const images = Object.fromEntries(
    Object.entries(data.images || {}).map(([key, im]) => {
      const photo = PHOTOS[im.photo];
      if (!photo) throw new Error(`${file}: unknown photo ${im.photo}`);
      return [key, { ...photo, alt: im.alt, caption: im.caption }];
    }),
  );

  // {{img:key}} lines become figures the page component places next to the text they belong to.
  const block = (md) => {
    const keys = [];
    const rest = md.replace(/^\{\{img:([a-z0-9-]+)\}\}[ \t]*$/gm, (_, key) => {
      if (!images[key]) throw new Error(`${file}: {{img:${key}}} has no entry under images`);
      keys.push(key);
      return '';
    });
    return { html: rest.trim() ? render(rest) : '', images: keys.map((k) => images[k]) };
  };

  const { before, items } = split(content, '##');
  const faqIndex = items.findIndex((s) => /^frequently asked questions$/i.test(s.heading));
  if (faqIndex === -1 || faqIndex !== items.length - 2) {
    throw new Error(`${file}: expected "Frequently asked questions" followed by one closing section`);
  }

  const sections = items.slice(0, faqIndex).map((s) => {
    // Text after a "+++" line closes the whole section instead of belonging to its last H3.
    const [main, after = ''] = s.body.split(/^\+\+\+[ \t]*$/m);
    const { before: lead, items: subs } = split(main, '###');
    return {
      id: slugify(s.heading),
      heading: s.heading,
      ...block(lead),
      parts: subs.map((p) => ({ id: slugify(p.heading), heading: p.heading, ...block(p.body) })),
      afterHtml: after.trim() ? render(after) : '',
    };
  });
  const faqs = split(items[faqIndex].body, '###').items.map((f) => {
    const html = render(f.body);
    // The visible answer and the FAQ schema use the same plain string, so an answer is one plain paragraph.
    if (!/^<p>[^<]*<\/p>$/.test(html)) throw new Error(`${file}: FAQ "${f.heading}" must be one paragraph without links or formatting`);
    return { q: f.heading, a: text(html) };
  });
  const closing = items[faqIndex + 1];

  return {
    title: data.title,
    description: data.description,
    h1: data.h1,
    updated: String(data.updated),
    published: data.published ? String(data.published) : null,
    introHtml: render(before),
    sections,
    faqHeading: items[faqIndex].heading,
    faqs,
    closing: { heading: closing.heading, html: render(closing.body) },
    images: Object.values(images),
  };
}

// Vite plugin: `import page from '../../content/pages/home.md'` gives the parsed page.
export function approvedPages() {
  return {
    name: 'approved-pages',
    enforce: 'pre',
    transform(code, id) {
      if (!/\/content\/pages\/[\w-]+\.md$/.test(id)) return null;
      return { code: `export default ${JSON.stringify(parsePage(code, path.basename(id)))}`, map: null };
    },
  };
}
