/** Builds the root user site: project index, sitemap index, robots.txt and llms.txt. */
import { mkdir, writeFile, cp, readFile } from "node:fs/promises";

const OWNER = "halitsever";
const ORIGIN = "https://projects.halit.org";
const OUT = new URL("../_site/", import.meta.url);
const token = process.env.GITHUB_TOKEN;

async function listRepos() {
  const repos = [];
  for (let page = 1; ; page++) {
    const res = await fetch(`https://api.github.com/users/${OWNER}/repos?per_page=100&page=${page}`, {
      headers: { Accept: "application/vnd.github+json", ...(token && { Authorization: `Bearer ${token}` }) },
    });
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    const batch = await res.json();
    repos.push(...batch);
    if (batch.length < 100) return repos;
  }
}

/** A project with its own custom domain answers this host's path with a redirect, and those sites live outside this host's sitemap. */
async function probe(repo) {
  const home = `${ORIGIN}/${repo.name}/`;
  const res = await fetch(home, { redirect: "manual" });
  if (res.status !== 200) return null;
  const sm = await fetch(`${home}sitemap.xml`, { redirect: "manual" });
  const body = sm.status === 200 ? await sm.text() : "";
  const hasSitemap = /<(urlset|sitemapindex)\b/.test(body);
  const pages = /<urlset\b/.test(body) ? [...body.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]) : [home];
  return { ...repo, home, pages, sitemap: hasSitemap ? `${home}sitemap.xml` : null };
}

/** Social cards come from GraphQL because the REST repo payload has no Open Graph image. */
async function socialCards() {
  if (!token) return new Map();
  const query = `{ user(login: "${OWNER}") { repositories(first: 100, privacy: PUBLIC, ownerAffiliations: OWNER) { nodes { name usesCustomOpenGraphImage openGraphImageUrl } } } }`;
  const res = await fetch("https://api.github.com/graphql", { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify({ query }) });
  if (!res.ok) throw new Error(`GitHub GraphQL ${res.status}`);
  const nodes = (await res.json()).data.user.repositories.nodes;
  return new Map(nodes.filter((n) => n.usesCustomOpenGraphImage).map((n) => [n.name, n.openGraphImageUrl]));
}

async function downloadCards(repos, cards) {
  await mkdir(new URL("cards/", OUT), { recursive: true });
  await Promise.all(
    repos.map(async (r) => {
      const url = cards.get(r.name);
      if (!url) return;
      const res = await fetch(url);
      if (!res.ok) return;
      await writeFile(new URL(`cards/${r.name}.png`, OUT), Buffer.from(await res.arrayBuffer()));
      r.card = `/cards/${r.name}.png`;
    }),
  );
}

function sitemapIndex(sites, today) {
  const entries = [`${ORIGIN}/sitemap-pages.xml`, ...sites.filter((s) => s.sitemap).map((s) => s.sitemap)];
  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map((loc) => `  <sitemap><loc>${esc(loc)}</loc><lastmod>${today}</lastmod></sitemap>`).join("\n")}
</sitemapindex>
`;
}

function sitemapPages(sites) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = [
    { loc: `${ORIGIN}/`, lastmod: today },
    { loc: `${ORIGIN}/sitemap.html`, lastmod: today },
  ];
  for (const s of sites.filter((s) => !s.sitemap)) urls.push({ loc: s.home, lastmod: s.pushed_at.slice(0, 10) });
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${esc(u.loc)}</loc><lastmod>${u.lastmod}</lastmod></url>`).join("\n")}
</urlset>
`;
}

function robots() {
  return `User-agent: *
Allow: /

Sitemap: ${ORIGIN}/sitemap.xml
`;
}

function llms(sites, others) {
  const line = (r, url) => `- [${r.name}](${url}): ${r.description ?? ""}`.trimEnd();
  return `# Halit Sever

> Open source projects by Halit Sever: Node.js and TypeScript libraries, NestJS and Nuxt modules, macOS apps and Claude Code tooling.

## Project sites

${sites.map((s) => line(s, s.home)).join("\n")}

## Other repositories

${others.map((r) => line(r, r.html_url)).join("\n")}

## Optional

- [GitHub profile](https://github.com/${OWNER})
- [Personal site](https://www.halit.org/)
`;
}

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/** Shelves group the projects by what a visitor wants, read from each repo's GitHub topics. */
const SHELVES = [
  { id: "claude", name: "Claude Code", topics: ["claude-code", "claude"] },
  { id: "mac", name: "Mac apps", topics: ["macos-app", "macos", "mac-app"] },
  { id: "self-hosted", name: "Self-hosted", topics: ["self-hosted"] },
  { id: "libraries", name: "Libraries", topics: ["npm-package", "nodejs-library", "nestjs-module", "nuxt-module", "vue3-component", "api-wrapper"] },
  { id: "turkey", name: "Türkiye", topics: ["turkey", "uyap", "e-devlet", "general-mobile"] },
  { id: "android", name: "Android", topics: ["android"] },
];

/** Real tasks typed into the search on load; each one filters to the project that does it. */
const TASKS = [
  { text: "Run Claude Code on a VPS", q: "claude code vps" },
  { text: "Record my Mac screen with auto zoom", q: "screen recorder" },
  { text: "Watch videos with friends in sync", q: "watch together" },
  { text: "Run several Claude Code agents at once", q: "parallel agents" },
  { text: "Export JSON to Excel in Vue", q: "json excel" },
  { text: "Add a captcha to a NestJS API", q: "turnstile" },
  { text: "Make my Mac keyboard sound mechanical", q: "keyboard sound" },
  { text: "Get an alert before a domain expires", q: "domain expiry" },
  { text: "Screenshot a website from Node.js", q: "screenshot api" },
  { text: "Browse through my own web proxy", q: "web proxy" },
];

/** Chrome Web Store figures for Watchbear, checked by hand because the store has no public API. */
const WATCHBEAR = { rating: "4.8", ratings: 59, store: "https://chromewebstore.google.com/detail/watchbear-watch-together/ldegfikaldilbcpgmiopdnnhpkpcnepn" };

const releases = (repo) => `https://github.com/${OWNER}/${repo}/releases/latest`;

/**
 * Product tiles, in page order: the first six run full width, the rest pair up in a grid.
 * Media is a 1280x800 file in public/hero/ named after the repo, or the repo's social card when `card` is set.
 */
const SHOWCASE = [
  {
    repo: "watchbear",
    name: "Watchbear",
    line: "Watch YouTube with friends, in sync.",
    note: `Rated ${WATCHBEAR.rating} out of 5 by ${WATCHBEAR.ratings} people on the Chrome Web Store.`,
    go: ["Add to Chrome", WATCHBEAR.store],
    alt: "The Watchbear popup next to a watch party invite page",
  },
  {
    repo: "avora-screen-recorder",
    name: "Avora Screen Recorder",
    line: "Records your Mac screen and zooms in where you click.",
    note: "Free and open source, built with Swift.",
    go: ["Download", releases("avora-screen-recorder")],
    alt: "Avora's page with a recorded app window zoomed in",
  },
  {
    repo: "claude-code-vps",
    name: "claude-code-vps",
    line: "Run Claude Code on your own Ubuntu server.",
    note: "One command sets up KDE Plasma over RDP, hardened SSH and Docker.",
    card: true,
    alt: "claude-code-vps with its one-line install command",
  },
  {
    repo: "keycream",
    name: "KeyCream",
    line: "Makes your Mac keyboard sound mechanical.",
    note: "Seven sound packs recorded from real keyboards.",
    go: ["Download", releases("keycream")],
    alt: "The KeyCream app icon",
  },
  {
    repo: "explain-to-customer",
    name: "explain-to-customer",
    line: "Turns a code change into a short video your client understands.",
    note: "A Claude Code skill. This video is its demo.",
    video: true,
    alt: "An explainer video made by explain-to-customer",
  },
  {
    repo: "shotscreen",
    name: "Shotscreen",
    line: "Takes clean website screenshots on your Mac.",
    note: "Viewport presets, full-page capture and dark mode.",
    go: ["Download", releases("shotscreen")],
    alt: "Shotscreen framing a web page with its capture bar",
  },
  { repo: "claudegrid", name: "claudegrid", line: "A grid of Claude Code agents in one terminal.", alt: "claudegrid's launcher with four agent panes" },
  { repo: "haltos", name: "HaltOS", line: "A desktop for Claude Code on your VPS.", video: true, alt: "The HaltOS boot screen" },
  { repo: "supadomain", name: "Supadomain", line: "Warns you on Slack before a domain expires.", alt: "The Supadomain dashboard with expiring domains" },
  { repo: "girici-web-proxy", name: "Girici", line: "Browse any site through your own server.", alt: "Girici's start page with a URL field" },
];
const FEATURED = 6;

/** Apple-style text link chevron, drawn so no glyph stands in for an icon. */
const chevron = `<svg class="chev" viewBox="0 0 8 14" aria-hidden="true"><path d="M1.5 1.5 6.5 7l-5 5.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function tiles(all) {
  const byName = new Map(all.map((r) => [r.name, r]));
  const tile = (s, i) => {
    const r = byName.get(s.repo);
    const site = r ? (r.home ?? (r.homepage || r.html_url)) : `https://github.com/${OWNER}/${s.repo}`;
    const [goText, goUrl] = s.go ?? ["View on GitHub", `https://github.com/${OWNER}/${s.repo}`];
    const stars = r?.stargazers_count >= 10 ? `${r.stargazers_count} stars on GitHub.` : "";
    const note = [s.note, stars].filter(Boolean).join(" ");
    const big = i < FEATURED;
    const lazy = i > 0 ? ' loading="lazy"' : ' fetchpriority="high"';
    const media = s.video
      ? `<video src="/hero/${s.repo}.mp4" poster="/hero/${s.repo}.webp" muted loop playsinline preload="none" width="1280" height="800" aria-label="${esc(s.alt)}"></video>`
      : s.card && r?.card
        ? `<img src="${r.card}" alt="${esc(s.alt)}" width="1200" height="630"${lazy} decoding="async">`
        : `<img src="/hero/${s.card ? "haltos" : s.repo}.webp" alt="${esc(s.alt)}" width="1280" height="800"${lazy} decoding="async">`;
    const tone = big ? (i % 2 ? "light" : "dark") : [0, 3].includes(i - FEATURED) ? "light" : "dark";
    const Tag = big ? "h2" : "h3";
    return `<section class="tile ${big ? "tile-big" : "tile-small"} ${tone}" aria-labelledby="t-${s.repo}">
<div class="tile-copy">
<${Tag} id="t-${s.repo}">${esc(s.name)}</${Tag}>
<p class="tagline">${esc(s.line)}</p>
<p class="links"><a href="${esc(site)}">Learn more<span class="sr-only"> about ${esc(s.name)}</span>${chevron}</a><a href="${esc(goUrl)}">${esc(goText)}<span class="sr-only"> ${esc(s.name)}</span>${chevron}</a></p>
${note ? `<p class="note">${esc(note)}</p>` : ""}
</div>
<div class="tile-media">${media}</div>
</section>`;
  };
  const shown = SHOWCASE.map(tile);
  return `<div class="tiles">${shown.slice(0, FEATURED).join("\n")}</div>
<section class="grid-wrap" aria-labelledby="more-title">
<h2 id="more-title" class="sr-only">More products</h2>
<div class="grid">${shown.slice(FEATURED).join("\n")}</div>
</section>`;
}

function shelvesOf(r) {
  const topics = new Set(r.topics ?? []);
  return SHELVES.filter((s) => s.topics.some((t) => topics.has(t))).map((s) => s.id);
}

/** Lowercased, accent-folded text the client-side search matches against. */
function searchText(r) {
  const shelfNames = shelvesOf(r).map((id) => SHELVES.find((s) => s.id === id).name);
  return [r.name.replace(/-/g, " "), r.description, ...(r.topics ?? []).map((t) => t.replace(/-/g, " ")), r.language, ...shelfNames]
    .filter(Boolean)
    .join(" ")
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/** Initials stand in for a missing social card, set large so a card never looks empty. */
function initials(name) {
  return name
    .split("-")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

function card(r, i) {
  const url = r.home ?? (r.homepage || r.html_url);
  const where = r.home ? null : r.homepage ? new URL(r.homepage).hostname : "GitHub";
  const meta = [r.language, r.stargazers_count ? `${r.stargazers_count} ${r.stargazers_count === 1 ? "star" : "stars"}` : null, where && `on ${where}`].filter(Boolean).join(", ");
  const art = r.card
    ? `<img src="${r.card}" alt="" width="1280" height="640" loading="lazy" decoding="async">`
    : `<span class="blank" aria-hidden="true">${esc(initials(r.name))}</span>`;
  return `<li class="card" data-search="${esc(searchText(r))}" data-shelves="${shelvesOf(r).join(" ")}" style="view-transition-name:p-${esc(r.name)}">
<a href="${esc(url)}"><span class="art">${art}</span><span class="text"><span class="name">${esc(r.name)}</span><span class="desc">${esc(r.description)}</span>${meta ? `<span class="meta">${esc(meta)}</span>` : ""}</span></a></li>`;
}

function head({ title, description, path }) {
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${ORIGIN}${path}">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="theme-color" content="#fbfbfd">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${ORIGIN}${path}">
<meta property="og:image" content="${ORIGIN}/og.png">
<meta property="og:image:width" content="1280">
<meta property="og:image:height" content="640">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400..700&display=swap">
<link rel="stylesheet" href="/site.css">
<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "dd7e54d3f48841c187d72d9dbb92a6b6"}'></script>`;
}

/** The signature is Mr De Haviland outlined to paths, so the header loads no script font. */
const signature = (await readFile(new URL("../public/signature.svg", import.meta.url), "utf8"))
  .trim()
  .replace('<svg xmlns="http://www.w3.org/2000/svg"', '<svg class="signature" aria-hidden="true"');

const topbar = `<header class="bar">
<div class="bar-in">
<a class="brand" href="/" aria-label="Halit Sever Projects">${signature}<span>Projects</span></a>
<nav aria-label="Site"><a class="wide" href="/#all">All projects</a><a href="https://www.halit.org/">halit.org</a><a href="https://github.com/${OWNER}">GitHub</a><a href="/sitemap.html">Sitemap</a></nav>
</div>
</header>`;

function footer(all) {
  const col = (title, links) => `<div class="foot-col"><h2>${title}</h2><ul>${links.map(([t, u]) => `<li><a href="${esc(u)}">${esc(t)}</a></li>`).join("")}</ul></div>`;
  const shelves = SHELVES.filter((s) => all.some((r) => shelvesOf(r).includes(s.id))).map((s) => [s.name, `/?shelf=${s.id}#all`]);
  const byName = new Map(all.map((r) => [r.name, r]));
  const featured = SHOWCASE.slice(0, FEATURED).map((s) => {
    const r = byName.get(s.repo);
    return [s.name, r ? (r.home ?? (r.homepage || r.html_url)) : `https://github.com/${OWNER}/${s.repo}`];
  });
  return `<footer class="foot">
<div class="foot-in">
<p class="foot-lede">This page and its sitemap are rebuilt from the GitHub API every Monday and on every change.</p>
<nav class="foot-cols" aria-label="Footer">
${col("Projects by shelf", [["All projects", "/#all"], ...shelves])}
${col("Featured", featured)}
${col("Halit Sever", [
  ["halit.org", "https://www.halit.org/"],
  ["GitHub", `https://github.com/${OWNER}`],
  ["All repositories", `https://github.com/${OWNER}?tab=repositories`],
])}
${col("Sitemap", [
  ["Every page", "/sitemap.html"],
  ["sitemap.xml", "/sitemap.xml"],
  ["llms.txt", "/llms.txt"],
])}
</nav>
<p class="foot-legal">Copyright &copy; ${new Date().getFullYear()} Halit Sever.</p>
</div>
</footer>`;
}

/** Page paths read better than full URLs once the project is named above them. */
function pagePath(url, home) {
  const rest = url.startsWith(home) ? url.slice(home.length) : url;
  return rest.replace(/\.html$/, "").replace(/\/$/, "") || "Home";
}

function sitemapHtml(sites, others) {
  const title = "Sitemap: every page of Halit Sever's projects";
  const description = "Every page across Halit Sever's open source project sites, grouped by project.";
  const total = sites.reduce((n, s) => n + s.pages.length, 0);
  const block = (s) => `<li class="project">
<a class="thumb" href="${esc(s.home)}" aria-label="${esc(s.name)}">${s.card ? `<img src="${s.card}" alt="" width="1280" height="640" loading="lazy" decoding="async">` : `<span class="blank" aria-hidden="true">${esc(initials(s.name))}</span>`}</a>
<div><h3><a href="${esc(s.home)}">${esc(s.name)}</a></h3><p class="desc">${esc(s.description)}</p>
<ul class="pages">${[...s.pages]
    .sort((a, b) => (b === s.home) - (a === s.home))
    .map((u) => `<li><a href="${esc(u)}">${esc(pagePath(u, s.home))}</a></li>`)
    .join("")}</ul></div></li>`;
  return `<!doctype html>
<html lang="en">
<head>
${head({ title, description, path: "/sitemap.html" })}
</head>
<body class="sitemap">
${topbar}
<main>
<section class="lede">
<h1>Sitemap</h1>
<p>${total} pages across ${sites.length} project sites, grouped by project. Search engines read the same list from <a href="/sitemap.xml">sitemap.xml</a>.</p>
</section>
<h2 class="sr-only">Project sites</h2>
<ol class="map">${sites.map(block).join("")}</ol>
<section class="rest">
<h2>Repositories without a site here</h2>
<ul class="pages cols">${others.map((r) => `<li><a href="${esc(r.homepage || r.html_url)}">${esc(r.name)}</a></li>`).join("")}</ul>
</section>
</main>
${footer([...sites, ...others])}
</body>
</html>
`;
}

function indexHtml(sites, others) {
  const title = "Halit Sever: open source projects";
  const description = "Open source projects by Halit Sever: Node.js and TypeScript libraries, NestJS and Nuxt modules, macOS apps and Claude Code tooling.";
  /** One list ordered by GitHub stars, whether or not a project has a site here. */
  const all = [...sites, ...others].sort(byStars);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    url: `${ORIGIN}/`,
    description,
    author: { "@type": "Person", name: "Halit Sever", url: "https://www.halit.org/", sameAs: [`https://github.com/${OWNER}`] },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: all.map((r, i) => ({ "@type": "ListItem", position: i + 1, url: r.home ?? (r.homepage || r.html_url), name: r.name })),
    },
  };
  const stars = all.reduce((n, r) => n + r.stargazers_count, 0);
  const counts = Object.fromEntries(SHELVES.map((s) => [s.id, all.filter((r) => shelvesOf(r).includes(s.id)).length]));
  const chips = [`<button type="button" class="chip" aria-pressed="true" data-shelf="">All <span>${all.length}</span></button>`]
    .concat(
      SHELVES.filter((s) => counts[s.id]).map(
        (s) => `<button type="button" class="chip" aria-pressed="false" data-shelf="${s.id}">${esc(s.name)} <span>${counts[s.id]}</span></button>`,
      ),
    )
    .join("");
  return `<!doctype html>
<html lang="en">
<head>
${head({ title, description, path: "/" })}
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>
<script defer src="/app.js"></script>
</head>
<body>
${topbar}
<main class="home">
<section class="intro">
<h1>Open source products by <a href="https://www.halit.org/">Halit Sever</a>.</h1>
<p class="intro-line">Everyday problems, turned into apps and tools you can use today.</p>
<p class="intro-proof">${all.length} open source projects with ${stars.toLocaleString("en")} stars on <a href="https://github.com/${OWNER}">GitHub</a>.</p>
</section>
${tiles(all)}
<section class="finder" id="all" aria-labelledby="all-title">
<div class="finder-head">
<h2 id="all-title">All ${all.length} projects.</h2>
<p>Search by what you need, or pick a shelf.</p>
</div>
<form class="ask" role="search" action="#cards">
<label class="sr-only" for="q">What do you need?</label>
<div class="field">
<button type="submit" aria-label="Search"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.75" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m13 13 4.5 4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
<input id="q" name="q" type="search" autocomplete="off" placeholder="Search ${all.length} projects" data-tasks='${esc(JSON.stringify(TASKS))}'>
</div>
<div class="chips" role="group" aria-label="Filter by shelf">${chips}</div>
<p class="status" role="status" aria-live="polite"></p>
</form>
<ol class="cards" id="cards">${all.map((r, i) => card(r, i)).join("")}</ol>
<p class="empty" hidden>Nothing matches that yet. Try a shorter word, or <a href="https://github.com/${OWNER}?tab=repositories">browse every repository on GitHub</a>.</p>
</section>
</main>
${footer(all)}
</body>
</html>
`;
}

const repos = (await listRepos()).filter((r) => !r.private && !r.fork && !r.archived && r.name !== `${OWNER}.github.io` && r.name !== OWNER);
const byStars = (a, b) => b.stargazers_count - a.stargazers_count || a.name.localeCompare(b.name);
function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([{};,>])\s*/g, "$1")
    .replace(/:\s+/g, ":")
    .replace(/;}/g, "}")
    .trim();
}

const sites = (await Promise.all(repos.filter((r) => r.has_pages).map(probe))).filter(Boolean).sort(byStars);
const siteNames = new Set(sites.map((s) => s.name));
const others = repos.filter((r) => !siteNames.has(r.name)).sort(byStars);
const today = new Date().toISOString().slice(0, 10);

await mkdir(OUT, { recursive: true });
// Static files (social card, search console verification) are served as-is.
await cp(new URL("../public/", import.meta.url), OUT, { recursive: true });
// The source stays readable; the served copy drops comments and whitespace so pages download less.
const cssUrl = new URL("site.css", OUT);
await writeFile(cssUrl, minifyCss(await readFile(cssUrl, "utf8")));
await downloadCards([...sites, ...others], await socialCards());
await Promise.all([
  writeFile(new URL("index.html", OUT), indexHtml(sites, others)),
  writeFile(new URL("sitemap.xml", OUT), sitemapIndex(sites, today)),
  writeFile(new URL("sitemap-pages.xml", OUT), sitemapPages(sites)),
  writeFile(new URL("robots.txt", OUT), robots()),
  writeFile(new URL("llms.txt", OUT), llms(sites, others)),
  writeFile(new URL(".nojekyll", OUT), ""),
  writeFile(new URL("sitemap.html", OUT), sitemapHtml(sites, others)),
]);
console.log(`${sites.length} project sites (${sites.filter((s) => s.sitemap).length} with sitemaps), ${others.length} other repos`);
