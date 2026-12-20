# valeriadebois.com

Website of Valeria De Bois, biologa nutrizionista. Built with [Hugo](https://gohugo.io/).

## Preview

```bash
hugo server
```

Open http://localhost:1313/.

Use the same Hugo version as the GitHub build: `HUGO_VERSION` in `.github/workflows/hugo.yaml`.

## Where the text lives

Each page has an Italian file (`.it.md`) and an English file (`.en.md`) side by side.

| Page | File |
|---|---|
| Home | `content/_index.it.md`, `content/_index.en.md` |
| Chi sono / About | `content/chi-sono.it.md`, `content/chi-sono.en.md` |
| Servizi / Services (also the cards on Home) | `content/servizi.it.md`, `content/servizi.en.md` |
| Contatti / Contact | `content/contatti.it.md`, `content/contatti.en.md` |
| Blog sections | `content/blog/_index.it.md`, `content/blog/_index.en.md` |
| One article | `content/blog/<name>/index.it.md`, `content/blog/<name>/index.en.md` |
| Email, WhatsApp, Instagram, Facebook, P. IVA | `hugo.toml` (`[params]`) |
| Nav and footer labels | `hugo.toml` (menus) |
| Short labels (buttons, "min di lettura", footer strip) | `i18n/it.yaml`, `i18n/en.yaml` |

The English URL comes from `slug` in the `.en.md` file, for example `slug: about` gives `/en/about/`.

Email and WhatsApp are never written in plain text in the HTML. The pages carry them in base64,
and `assets/js/main.js` turns them back into working links in the browser. To check a build:

```bash
hugo --minify && grep -rl -e gmail -e 3515846356 -e "351 584" public
```

No output means the address and the number are hidden.

## Add an article

1. Copy a folder in `content/blog/`, for example `content/blog/food-noise/`, and rename it. The folder name is the URL.
2. In `index.it.md`, change `title`, `summary`, `mins`, `blog_section` (1, 2 or 3) and `weight` (order inside the section).
   Do the same in `index.en.md`, and set its English `slug`.
3. Replace `card.png` (or `card.jpg`) with the card image. Every article needs one: without it the card has no picture.
   `card_bg` is the color around it.
4. To show it on Home, give it `home: 1`, `2` or `3`, and remove that number from the article that had it.

## Tab icon

The browser tab icon is `assets/img/equilibrio.png` on a cream square (`#F9F6F2`, the site's `--panel` colour).
`tools/make-favicons.py` writes the three sizes into `static/`. Run it again after a change to the picture:

```bash
python3 tools/make-favicons.py assets/img/equilibrio.png static
```

It needs Pillow (`PIL`).

## Publish

A push to `main` builds the site and publishes it with GitHub Actions (`.github/workflows/hugo.yaml`).
In GitHub, Settings → Pages → Source must be "GitHub Actions".

## Domain

The site is served at https://valeriadebois.com/ (`baseURL` in `hugo.toml`).
The domain is registered on Cloudflare, in Valeria's account.
The GitHub Actions build sets the address from the Pages settings (Settings → Pages → Custom domain),
so the build follows the domain by itself.
The repo has no `static/CNAME` file: GitHub ignores it when a custom workflow publishes the site.

Settings → Pages → "Enforce HTTPS" is ticked, so every visit goes to HTTPS.

DNS records on Cloudflare, all "DNS only" (grey cloud), so GitHub can issue the HTTPS certificate:

| Type | Name | Value |
|------|------|-------|
| A | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (one record each) |
| AAAA | `@` | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` (one record each) |
| CNAME | `www` | `valeriadebois.github.io` |
| TXT | `_github-pages-challenge-valeriadebois` | value from GitHub, keeps the domain verified |

## Design check

`design-check/README.md` explains how to compare the site with the design export in `design-export/`.
Both folders stay on this computer only (`.gitignore`).
