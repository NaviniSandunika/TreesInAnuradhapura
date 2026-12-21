#!/usr/bin/env node
/**
 * Builds the chapter pages in contents/ from the sources in src/.
 *
 *   src/layouts/chapter.html   page shell (head, body, grid)
 *   src/partials/*.html        shared navigation and sidebar
 *   src/pages/<Name>.html      section markup for one chapter
 *   src/pages.json             per-page metadata and menu labels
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

const read = (relPath) => readFile(join(SRC, relPath), 'utf8');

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
  const [layout, navPartial, sidebarPartial, css, js, pagesJson, uiJson] = await Promise.all([
    read('layouts/chapter.html'),
    read('partials/nav.html'),
    read('partials/sidebar.html'),
    read('css/site.css'),
    read('js/site.js'),
    read('pages.json'),
    read('site.json'),
  ]);
  const pages = JSON.parse(pagesJson);
  const ui = JSON.parse(uiJson);
  const names = Object.keys(pages);

  await mkdir(join(OUT, 'assets'), { recursive: true });
  await writeFile(join(OUT, 'assets', 'site.css'), css);
  await writeFile(join(OUT, 'assets', 'site.js'), js);

  for (const name of names) {
    const meta = pages[name];
    const body = (await read(`pages/${name}.html`)).replace(/\n+$/, '\n');
    const ids = sectionIds(body, name);

    const vars = {
      ui,
      title: meta.title,
      description: meta.description,
      keywords: meta.keywords,
      author: meta.author,
      themeLink: meta.bootstrapTheme ? THEME_LINK : '',
      chapterMenu: chapterMenu(names, pages, name, ui.chapters, 'btn btn-warning btn-xs active'),
      chapterMenuSide: chapterMenu(
        names,
        pages,
        name,
        ui.chapters,
        'btn btn-warning btn-lg active btn-block',
      ),
      pageMenu: pageMenu(ids),
      sections: body,
    };
    vars.nav = fill(navPartial, vars, 'partials/nav.html');
    vars.sidebar = fill(sidebarPartial, vars, 'partials/sidebar.html');

    const html = fill(layout, vars, `layouts/chapter.html (${name})`);
    await writeFile(join(OUT, `${name}.html`), html);
    console.log(`built contents/${name}.html (${ids.length} sections)`);
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
