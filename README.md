# Personal website of Rathindra Nath Das

A static site with plain HTML, CSS and JavaScript. It needs no build step and runs as is on GitHub Pages.

## Editing content

All text lives in a few files in `data/`. Open one on GitHub, click the pencil icon, edit, and commit. The site updates within a minute.

| What | File |
| --- | --- |
| Name, intro, links, the five research themes, news | `data/profile.js` |
| Papers and their short discussions | `data/papers.js` |
| CV, talks with map coordinates, visits, teaching | `data/cv.js` |
| List of thought posts | `data/thoughts.js` |
| The posts themselves, written in Markdown with LaTeX | `thoughts/*.md` |
| Photographs | `data/photos.js` and image files in `assets/photos/` |
| Travel notes | `data/travel.js` |
| Comment settings for thoughts | `COMMENTS` in `data/profile.js` |
| CV as a PDF, shown as a download button on the CV page | upload it as `assets/Rathindra_Nath_Das_CV.pdf` |

To add a paper, copy one `{ ... }` block in `data/papers.js`, paste it at the top and change the fields.

To add a thought, write `thoughts/my-new-idea.md`, then add an entry to `data/thoughts.js` with `id: "my-new-idea"` and `file: "thoughts/my-new-idea.md"`.

To add photos, upload them to `assets/photos/`, ideally about 1600 px wide, and list them in `data/photos.js`.

## Look and animations

- Colours and fonts are set at the top of `assets/css/style.css`.
- The animations are in `assets/js/viz.js`. They include the quantum butterfly, the triangular billiard, the Krylov step counter, timelike correlations, the hyperbolic tiling and the learner swarm.
- Shared header and footer are in `assets/js/site.js`.
- Maths, Markdown and map libraries are bundled in `assets/vendor/`, so the site does not depend on outside servers.

## Publishing on GitHub Pages

1. Create a repository named `Rathin-D.github.io` and upload all files in this folder to it.
2. In the repository, go to Settings, then Pages, and choose "Deploy from a branch", branch `main`, folder `/ (root)`.
3. The site appears at `https://rathin-d.github.io` after a minute or two.

To use your own domain later, enter it under Settings, then Pages, then Custom domain, and add the DNS records GitHub shows you.

## Previewing locally

Open a terminal in this folder and run `python3 -m http.server`, then visit `http://localhost:8000`.

## Turning on comments

Comments under each thought use giscus, which stores them in your repository's GitHub Discussions.

1. In the repository, go to Settings and tick "Discussions".
2. Install the giscus app from https://github.com/apps/giscus and give it access to this repository.
3. Open https://giscus.app, enter `Rathin-D/Rathin-D.github.io`, choose the "General" category, and copy the `data-repo-id` and `data-category-id` values it shows.
4. Paste them into `COMMENTS` in `data/profile.js`.

## Search engines

The site is open to search engines. `robots.txt` points them to `sitemap.xml`, which lists every page, paper and thought. When you add a paper or a thought, add its address to `sitemap.xml` too.

## After editing

Browsers keep copies of the CSS and JavaScript files for a few minutes. Each HTML file loads them with a version tag such as `site.js?v=20261215e`. After changing a CSS or JavaScript file, change that tag in all HTML files so visitors get the new version immediately.

## New papers appear automatically

The papers page asks INSPIRE-HEP for every paper under the name "Das, Rathindra Nath".
Any paper that is not yet in `data/papers.js` is shown automatically, with its abstract.
To give it your own description, theme and paper page, add an entry for it to
`data/papers.js` (with its `arxiv` number) and run `python3 tools/build_pages.py`.
To keep a paper off the site for good, add its arXiv number to `hiddenPapers` in `data/profile.js`.

## Map data

World map from Natural Earth (public domain), via world-atlas. Israel and the disputed areas of West Bank, Gaza and the Golan Heights in `data/levant.json` from Natural Earth 10m. India outline in `data/india-official.json` from the Datameet maps project, Survey of India boundary (CC BY-SA 2.5).

## Link previews

Every page has its own preview card in `assets/img/og/`, so links shared on WhatsApp, LinkedIn or Facebook show that page.
After adding a paper, a thought or a page, run `python3 tools/make_og.py` and then `python3 tools/build_pages.py`.
