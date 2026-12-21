#!/usr/bin/env node
/**
 * Builds the pages in contents/ from the sources in src/.
 *
 *   src/layouts/page.html      page shell (head, body, grid) for every page
 *   src/partials/*.html        shared navigation and sidebar
 *   src/pages/<Name>.html      main content of one page
 *   src/pages.json             chapters: metadata and menu labels, in order
 *   src/standalone.json        other pages (home, plant list, bibliography):
 *                              metadata, extra styles and scripts
 *   src/site.json              interface strings
 *   src/css/site.css           stylesheet  -> contents/assets/site.css
 *   src/js/site.js             script      -> contents/assets/site.js
 *
 * Output is deterministic, so CI can check that the committed pages match.
 * Run with: npm run build
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'src');
const OUT = join(ROOT, 'contents');

const THEME_LINK =
  '<link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/css/bootstrap-theme.min.css" integrity="sha384-rHyoN1iRsVXV4nD0JutlnGaslCJuC7uwjduW9SVrLvRYooPp2bWYgmgJQIXwl/Sp" crossorigin="anonymous">';

// Normalise line endings, so a Windows checkout (core.autocrlf) builds the
// same output as CI.
const read = async (relPath) => (await readFile(join(SRC, relPath), 'utf8')).replace(/\r\n/g, '\n');

/**
 * Replaces {{ key }} and {{ key.sub }} tokens. An unknown token is an error,
 * so a typo fails the build instead of shipping a visible placeholder.
 * Values are inserted once and never re-scanned.
 */
export function fill(template, vars, label) {
  return template.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, key) => {
    const value = key.split('.').reduce((obj, part) => obj?.[part], vars);
    if (typeof value !== 'string') {
      throw new Error(`${label}: unknown token {{${key}}}`);
    }
    return value;
  });
}

/** Section ids in a chapter body. They must read section1..sectionN in order. */
export function sectionIds(body, name) {
  const ids = [...body.matchAll(/<div class="section" id="(section\d+)"/g)].map((m) => m[1]);
  if (ids.length === 0) throw new Error(`${name}: no sections found`);
  ids.forEach((id, i) => {
    if (id !== `section${i + 1}`) throw new Error(`${name}: expected section${i + 1}, found ${id}`);
  });
  return ids;
}

/**
 * Reading mode: moves each section's footnote list to one list at the end of
 * the chapter and links every citation in the text to its note and back.
 *
 * Numbered notes (<sup>12</sup>) are matched by number; "*" notes, which
 * explain a term, are matched by order. Every citation must have exactly one
 * note and every note a citation, or the build fails.
 */
export function readingMode(body, name) {
  const notes = [];
  let starNotes = 0;
  let text = body.replace(
    /(?:[ \t]*<hr>\s*)?<article class="referenceFooter">([\s\S]*?)<\/article>\n?/g,
    (_, list) => {
      for (const [, item] of list.matchAll(/<li>([\s\S]*?)<\/li>/g)) {
        const note = item.trim();
        if (note === '') continue;
        const m = note.match(/^<sup>\s*(\d+|\*)\s*<\/sup>(?:&nbsp;|\s)*([\s\S]*)$/);
        if (!m) throw new Error(`${name}: footnote without a <sup> marker: ${note.slice(0, 60)}`);
        const key = m[1] === '*' ? `s${++starNotes}` : m[1];
        notes.push({ key, label: m[1], html: m[2].trim() });
      }
      return '';
    },
  );

  const keys = new Set(notes.map((n) => n.key));
  if (keys.size !== notes.length) throw new Error(`${name}: duplicate footnote numbers`);

  const cited = new Set();
  let starRefs = 0;
  text = text.replace(/<sup>\s*(\d+|\*)\s*<\/sup>/g, (_, label) => {
    const key = label === '*' ? `s${++starRefs}` : label;
    if (!keys.has(key)) throw new Error(`${name}: citation ${label} has no footnote`);
    if (cited.has(key)) throw new Error(`${name}: footnote ${label} is cited twice`);
    cited.add(key);
    return `<sup id="fnref-${key}"><a class="fnref" href="#fn-${key}">${label}</a></sup>`;
  });
  const uncited = notes.filter((n) => !cited.has(n.key)).map((n) => n.label);
  if (uncited.length) throw new Error(`${name}: footnotes never cited: ${uncited.join(', ')}`);

  // Some sources have a stray full stop after a closing </article>.
  text = text.replace(/<\/article>\.(?=\s)/g, '</article>');

  return { body: text, notes };
}

function notesList(notes, heading, backLabel) {
  if (notes.length === 0) return '';
  const items = notes
    .map(
      (n) =>
        `      <li id="fn-${n.key}"><a class="fn-back" href="#fnref-${n.key}" aria-label="${backLabel} ${n.label}">${n.label}</a> ${n.html}</li>`,
    )
    .join('\n');
  return [
    '<section class="chapter-notes" aria-labelledby="notes-heading">',
    `  <h2 id="notes-heading">${heading}</h2>`,
    '  <ul>',
    items,
    '  </ul>',
    '</section>',
  ].join('\n');
}

function chapterNav(names, pages, current, ui) {
  const i = names.indexOf(current);
  const link = (name, rel, label) =>
    name
      ? `  <a class="chapter-nav-link chapter-nav-${rel}" href="${name}.html" rel="${rel}"><span class="chapter-nav-label">${label}</span> ${pages[name].label}</a>`
      : '';
  return [
    `<nav class="chapter-nav" aria-label="${ui.chapters}">`,
    link(names[i - 1], 'prev', ui.previousChapter),
    link(names[i + 1], 'next', ui.nextChapter),
    '</nav>',
  ]
    .filter(Boolean)
    .join('\n');
}

function chapterMenu(names, pages, current, chaptersLabel, buttonClass) {
  const items = names
    .map((name) => {
      const aria = name === current ? ' aria-current="page"' : '';
      return `        <li><a href="${name}.html"${aria}>${pages[name].label}</a></li>`;
    })
    .join('\n');
  return [
    '<details class="chapter-menu">',
    `  <summary class="${buttonClass}">${chaptersLabel} <span class="caret" aria-hidden="true"></span></summary>`,
    '  <ul>',
    items,
    '  </ul>',
    '</details>',
  ].join('\n');
}

/** <link>/<script> lines for a page's own styles and scripts. */
const styleLinks = (paths = []) =>
  paths.map((href) => `\n    <link rel="stylesheet" href="${href}">`).join('');
const scriptTags = (paths = []) =>
  paths.map((src) => `\n    <script src="${src}"></script>`).join('');
const headLines = (lines = []) => lines.map((line) => `\n    ${line}`).join('');

function pageMenu(ids) {
  const items = ids
    .map((id, i) => `    <li data-menuanchor="${id}"><a href="#${id}">${i + 1}</a></li>`)
    .join('\n');
  return [
    '<nav class="chapter-pager" aria-label="Sections">',
    '  <ul class="pagination" id="chapter-menu">',
    '    <li><a href="#section1" data-step="-1" aria-label="Previous section"><span aria-hidden="true">&laquo;</span></a></li>',
    items,
    `    <li><a href="#section${ids.length}" data-step="1" aria-label="Next section"><span aria-hidden="true">&raquo;</span></a></li>`,
    '  </ul>',
    '</nav>',
  ].join('\n');
}

async function main() {
  const [layout, navPartial, sidebarPartial, css, js, pagesJson, uiJson, standaloneJson] =
    await Promise.all([
      read('layouts/page.html'),
      read('partials/nav.html'),
      read('partials/sidebar.html'),
      read('css/site.css'),
      read('js/site.js'),
      read('pages.json'),
      read('site.json'),
      read('standalone.json'),
    ]);
  const pages = JSON.parse(pagesJson);
  const ui = JSON.parse(uiJson);
  const names = Object.keys(pages);
  const standalone = JSON.parse(standaloneJson);

  /** Variables every page has: metadata, menus and share links. */
  const common = (name, meta) => {
    const url = `${ui.siteUrl}contents/${name}.html`;
    return {
      ui,
      title: meta.title,
      description: meta.description,
      url,
      image: ui.siteUrl + (meta.image ?? ui.shareImage),
      keywords: meta.keywords,
      author: meta.author,
      shareUrl: encodeURIComponent(url),
      shareText: encodeURIComponent(meta.title),
      headExtra: headLines(meta.headExtra),
      themeLink: meta.bootstrapTheme ? THEME_LINK : '',
      styles: styleLinks(meta.styles),
      scripts: scriptTags(meta.scripts),
      chapterMenu: chapterMenu(names, pages, name, ui.chapters, 'btn btn-warning btn-xs active'),
      chapterMenuSide: chapterMenu(
        names,
        pages,
        name,
        ui.chapters,
        'btn btn-warning btn-lg active btn-block',
      ),
      pageMenu: '',
      progress: '',
    };
  };

  const render = async (name, vars) => {
    vars.nav = fill(navPartial, vars, 'partials/nav.html');
    vars.sidebar = fill(sidebarPartial, vars, 'partials/sidebar.html');
    await writeFile(join(OUT, `${name}.html`), fill(layout, vars, `layouts/page.html (${name})`));
  };

  await mkdir(join(OUT, 'assets'), { recursive: true });
  await writeFile(join(OUT, 'assets', 'site.css'), css);
  await writeFile(join(OUT, 'assets', 'site.js'), js);

  for (const name of names) {
    const meta = pages[name];
    const source = (await read(`pages/${name}.html`)).replace(/\n+$/, '\n');
    const ids = sectionIds(source, name);
    const reading = meta.reading ? readingMode(source, name) : null;
    const body = reading ? reading.body : source;

    const vars = {
      ...common(name, meta),
      ogType: 'article',
      pageMenu: reading ? '' : `\n          ${pageMenu(ids)}`,
      progress: reading
        ? '\n    <div class="reading-progress" aria-hidden="true"><span class="reading-progress-bar"></span></div>'
        : '',
      content: [
        `          <div class="${reading ? 'chapter-sections reading' : 'chapter-sections'}">`,
        body.replace(/\n$/, ''),
        `          </div>${
          reading
            ? '\n' +
              [
                notesList(reading.notes, ui.notes, ui.backToText),
                chapterNav(names, pages, name, ui),
              ].join('\n')
            : ''
        }`,
      ].join('\n'),
    };
    await render(name, vars);
    const extra = reading ? `, reading mode, ${reading.notes.length} notes` : '';
    console.log(`built contents/${name}.html (${ids.length} sections${extra})`);
  }

  for (const [name, meta] of Object.entries(standalone)) {
    const content = (await read(`pages/${name}.html`)).replace(/\n+$/, '');
    await render(name, { ...common(name, meta), ogType: 'website', content });
    console.log(`built contents/${name}.html`);
  }

  // Sitemap for search engines. It sits at the project root, so it covers
  // every page under /TreesInAnuradhapura/. No lastmod, to keep the build
  // deterministic.
  const sitemapPages = ['index', ...names, 'treeList', 'ashrithaGranthaNamawaliya'];
  for (const page of Object.keys(standalone)) {
    if (!sitemapPages.includes(page)) throw new Error(`sitemap: add ${page}`);
  }
  const urls = sitemapPages
    .map((page) => `  <url><loc>${ui.siteUrl}contents/${page}.html</loc></url>`)
    .join('\n');
  await writeFile(
    join(ROOT, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
  console.log(`built sitemap.xml (${sitemapPages.length} pages)`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
