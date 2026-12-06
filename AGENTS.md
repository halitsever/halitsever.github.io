# halitsever.github.io

Root GitHub Pages user site, served at `projects.halit.org` (custom domain; `halitsever.github.io` 301-redirects there). It sits above every project site at `projects.halit.org/<repo>/`, so its `robots.txt` and `sitemap.xml` are the only ones crawlers read for the whole host.

## How it works

- `scripts/build.mjs` builds everything in `_site/` from the GitHub API at deploy time. The repo holds no generated pages, so change the script, not the output.
- The Pages workflow deploys on push to `main`, every Monday, and on manual dispatch. Pages is set to build from Actions, not from a branch.
- A project is listed when its repo is public, not a fork, not archived, and has Pages on. A site that redirects (custom domain, such as watchbear) is listed under other repositories and kept out of the sitemap, because a sitemap index only covers this host.
- Each project's social card is fetched through GraphQL (`openGraphImageUrl`) and saved to `_site/cards/`, so the token must be set for the project cards to have images. `public/site.css` styles both `index.html` and `sitemap.html`.
- The index is the intro followed by the finder: one card per project, ordered by stars, filtered by search and by the shelves in `SHELVES` (read from GitHub topics). The owner removed the product tiles, so do not add a showcase back without asking. Star counts are never shown anywhere on the site, not even as a total.
- The page uses a monochrome shadcn/ui look: zinc tokens in `:root` with a `prefers-color-scheme` dark set, Geist from Google Fonts, 0.5rem radius, 1px borders, no accent colour. Buttons are 40px pills with glass (see below). Card images keep square corners.
- `sitemap.html` lists every `<loc>` from each project sitemap. `sitemap.xml` stays plain XML: Chrome is removing XSLT, so there is no stylesheet on it.
- After each deploy, `scripts/indexnow.mjs` sends every URL from the live sitemaps to IndexNow (Bing, Yandex and others). The key file in `public/` must keep the same name as `KEY` in that script.
- A project site's own `sitemap.xml` goes into the sitemap index when it serves a `urlset` or `sitemapindex`; otherwise its home page goes into `sitemap-pages.xml`.

## Glass

The two intro buttons are [Liquid Glass UI](https://liquidglass.onemorethink.dev) islands. `public/glass/` is halit.org's glass islands bundle (`glass-islands/` there, built into its `public/glass/`), copied unchanged from halit.org commit `e9636953649eaefb9571d015f2e5a9ff437f1541`. Never edit it here: change `glass-islands/` in a halit.org PR, rebuild, copy `public/glass/` over and update the commit above.

- `app.js` loads `/glass/glass.js` after the page has loaded, only with WebGL2 on a hardware GPU, and puts a `dark` class on `<html>` in dark mode so the glass draws dark. Headless Chrome and Lighthouse see the plain markup; add `?glass=on` to the URL to force the glass for a screenshot. The finder keeps other URL parameters, so `?glass=on` survives a search.
- `.btn-primary` is a `button` island with tinted glass, `.btn-outline` one with clear glass. `site.css` gives `.btn` the GlassButton box (40px pill, 20px sides, 14px/600) and the outline button the kit's clear-glass fallback, so nothing moves when the glass mounts. Keep glass buttons 8px or more apart.
- The shelf chips (more than five choices, wrapping on phones) and the search field stay plain, as the design standard says.
- There is no Content Security Policy on this site. If one is added, allow `data:` images and the hashes of the kit's `<style>` elements (see `scripts/glass.mjs` in halitsever/tools).
- After a change, screenshot the index with `?glass=on` at 1280 and 390, click both buttons with the glass on and check the console.

## Verify a change

```sh
GITHUB_TOKEN=$(gh auth token) node scripts/build.mjs
```

Check the summary line it prints, then open `_site/index.html` and read `_site/sitemap.xml`. The script uses Node 22 built-ins only; keep it dependency-free.

## Conventions

- Conventional-commit subject lines only, in English, with no body or trailer.
- No emoji in new text. Code comments are one short line that explains why.
- The README follows the owner's template. Every image served from `halitsever-api.vercel.app` stays byte-for-byte.
- `public/og.png` is the social card, rendered at 1280x640.
