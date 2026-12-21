# Thesis Dissertion

# වංසකථා ඇසුරින් හෙළිවන සමාජය සමඟ සම්බන්ධ වූ ශාක වර්ග පිළිබඳ විමර්ශනයක්

## (අනුරාධපුර යුගය ඇසුරින්)

### අයි. කේ. නවිනි සඳුනිකා බුද්ධදාස

ලංකාවේ ප්‍රාථමික මූලාශ්‍රය ගණයට අන්තර්ගතවන වංසකථා ඇසුරු කරගනිමින් අනුරාධපුර යුගයේ භාවිත වූ ශාක වර්ගවල ඓතිහාසික වටිනාකම හඳුනාගනිමින් උද්හිද විද්‍යාත්මකව වැදගත් වන ඇතැම් තොරතුරු ද මෙහි අන්තර්ගත වේ. අනුරාධපුර යුගයේ භාවිත වූ ශාක වර්ගවල ඓතිහාසික වටිනාකම හඳුනාගනිමින් උද්හිද විද්‍යාත්මකව වැදගත් වන තොරතුරු ද එක් කර ගනිමින් රචනා කරන ලද මෙම ග්‍රන්ථය කාලීන වශයෙන් ඉතා වැදගත් ය.

Public Link
<https://navinisandunika.github.io/TreesInAnuradhapura/>

## Publications

Book : [වංසකථා ඇසුරින් හෙළිවන සමාජය සමඟ සම්බන්ධ වූ ශාක වර්ග පිළිබඳ විමර්ශනයක් : අනුරාධපුර යුගය ඇසුරින්](http://www.godage.com/book-details/history-civilization/8919-wansakatha-asurin-heliwana-samaajaya-samaga-sambandha-wu-shaka-warga-pilibanda-wimarshanayak-anurad.html)

In Libraries : [Main Library, Rajarata University of Sri Lanka](http://opac.rjt.ac.lk/cgi-bin/koha/opac-detail.pl?biblionumber=51277)

## Development

The site is static and is served from the repository root by GitHub Pages. The
chapter pages are generated from sources in `src/`; the committed output in
`contents/` is what Pages serves, so run the build before committing.

| Path                                 | Purpose                                            |
| ------------------------------------ | -------------------------------------------------- |
| `src/pages/*.html`                   | Section markup for each chapter (the thesis text)  |
| `src/pages.json`                     | Per-chapter title, description, menu label         |
| `src/site.json`                      | Interface strings (navigation, footer)             |
| `src/layouts/`, `src/partials/`      | Page shell, navigation and sidebar templates       |
| `src/css/site.css`, `src/js/site.js` | Styles and script for chapter pages                |
| `scripts/build.mjs`                  | Generates `contents/*.html` and `contents/assets/` |

```sh
npm ci            # install the linters (Node 20 or newer)
npm run build     # regenerate the chapter pages
npm run lint      # ESLint, Stylelint, html-validate, markdownlint, shellcheck, Prettier
npm run check:build   # fails if committed pages differ from the sources
```

Index, tree list and bibliography pages, and the vendored libraries under
`contents/js` and `contents/css`, are still hand-written.
