# A.-Sophie Dubarry — personal website

Source for [www.neurotrack.fr](https://www.neurotrack.fr), the personal website of
**Anne-Sophie Dubarry**, CNRS research engineer (Centre de Recherche en Psychologie
et Neurosciences, UMR 7077). Migrated from WordPress to a static
[Jekyll](https://jekyllrb.com) site deployed on
[GitHub Pages](https://pages.github.com).

The visual style (Roboto Condensed, light-grey background, dark navigation bar) is
reproduced from the original site.

---

## How deployment works

Push any change to the `main` branch → GitHub Actions builds the site → it goes live
a couple of minutes later. You do **not** need to build locally to publish content —
edit a file, commit, push.

### Custom domain

The site is served at **www.neurotrack.fr** (`neurotrack.fr` redirects to it). The
domain is set in the repository's *Settings → Pages* and recorded in the `CNAME`
file. DNS (at o2switch) points to GitHub Pages:

| Name                | Type    | Value                                                           |
| ------------------- | ------- | --------------------------------------------------------------- |
| `www.neurotrack.fr` | `CNAME` | `annesodub.github.io.`                                          |
| `neurotrack.fr`     | `A`     | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
| `neurotrack.fr`     | `AAAA`  | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |

---

## Editing content

Every page lives at the site root as a Markdown file with a small YAML header
(`title`, `description`, `permalink`):

| Page              | File                          |
| ----------------- | ----------------------------- |
| Introduction      | `index.md`                    |
| MIA               | `mia.md` (links to the MIA site) |
| Lab               | `lab.md`, `lab/**/*.md`       |
| Resources         | `resources.md`                |
| Publications      | `publications.md`             |

- **CRPN DataClub sessions**: `_data/crpn_dataclub.yml` — copy the template at the top
  of the file; sessions are sorted by date and all rendered with the same layout
  (`_includes/seminar-card.html`)
- **Publications**: `publications.md` — the formatting convention (one entry =
  title / authors / journal, years as `### YYYY`) is documented in the comment
  at the top of the file
- **Resources** (talks, workshops): `resources.md` — same layout and convention as
  the publications, documented at the top of the file
- **Navigation menu**: `_data/navigation.yml`
- **Site-wide details** (contact, logo, affiliation): `_data/site.yml`
- **Images**: `assets/images/`
- **PDF / slides**: `assets/docs/`

---

## Running locally

```sh
bundle install
bundle exec jekyll serve
```

Then open <http://localhost:4000>.

---

## Structure

```
_config.yml            Jekyll configuration
_data/                 site.yml, navigation.yml
_layouts/              default, page, home
_includes/             header, footer
assets/css/style.css   design system (reproduces the neurotrack.fr look)
assets/js/nav.js       responsive dropdown navigation
assets/images/         images
assets/docs/           slides and PDF documents
```
