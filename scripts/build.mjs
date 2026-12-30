/** Builds the root user site: project index, sitemap index, robots.txt and llms.txt. */
import { mkdir, writeFile, cp, readFile } from "node:fs/promises";
import { PATH as TAKDIR_PATH, UPDATED as TAKDIR_UPDATED, takdirHtml } from "./pages/takdir.mjs";
import { PATH as DERS_PATH, UPDATED as DERS_UPDATED, dersNotuHtml } from "./pages/ders-notu.mjs";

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
    { loc: `${ORIGIN}${TAKDIR_PATH}`, lastmod: TAKDIR_UPDATED },
    { loc: `${ORIGIN}${DERS_PATH}`, lastmod: DERS_UPDATED },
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

## Pages on this site

- [Takdir teşekkür hesaplama](${ORIGIN}${TAKDIR_PATH}): Turkish school certificate calculator with the 2026-2027 weekly lesson hours, for grades 5 to 12
- [Ders notu hesaplama](${ORIGIN}${DERS_PATH}): Turkish term and year mark calculator for one lesson in middle or high school, with the mark still needed from the next exam

## Other repositories

${others.map((r) => line(r, r.html_url)).join("\n")}

## Optional

- [GitHub profile](https://github.com/${OWNER})
- [Personal site](https://www.halit.org/)
- [Tools](https://tools.halit.org/): small browser tools by the same author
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
  const meta = [r.language, where && `on ${where}`].filter(Boolean).join(", ");
  const art = r.card
    ? `<img src="${r.card}" alt="" width="1280" height="640" loading="lazy" decoding="async">`
    : `<span class="blank" aria-hidden="true">${esc(initials(r.name))}</span>`;
  return `<li class="card" data-search="${esc(searchText(r))}" data-shelves="${shelvesOf(r).join(" ")}" style="view-transition-name:p-${esc(r.name)}">
<a href="${esc(url)}"><span class="art">${art}</span><span class="text"><span class="name">${esc(r.name)}</span><span class="desc">${esc(r.description)}</span>${meta ? `<span class="meta">${esc(meta)}</span>` : ""}</span></a></li>`;
}

/** Set before first paint so the letters start hidden; runs on every page load. */
const INTRO = `(function(){try{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return}catch(e){}var d=document.documentElement;d.classList.add("sig-intro");document.addEventListener("animationend",function f(e){if(e.target.matches&&e.target.matches(".signature path:last-child")){d.classList.remove("sig-intro");document.removeEventListener("animationend",f)}})})();`;

function head({ title, description, path }) {
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${ORIGIN}${path}">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="theme-color" content="#08090a">
<script>${INTRO}</script>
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
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400..700&display=swap">
<link rel="stylesheet" href="/site.css">
<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "dd7e54d3f48841c187d72d9dbb92a6b6"}'></script>`;
}

/** The signature is La Belle Aurore outlined to one path per letter, so the header loads no script font. */
const signature = (await readFile(new URL("../public/signature.svg", import.meta.url), "utf8"))
  .trim()
  .replace('<svg xmlns="http://www.w3.org/2000/svg"', '<svg class="signature" aria-hidden="true"');

const topbar = `<header class="bar">
<div class="bar-in">
<a class="brand" href="/" aria-label="Halit Sever Projects">${signature}<span>Projects</span></a>
<nav aria-label="Site"><a class="wide" href="/#all">All projects</a><a href="https://www.halit.org/">halit.org</a><a href="https://github.com/${OWNER}">GitHub</a><a class="wide" href="/sitemap.html">Sitemap</a></nav>
</div>
</header>`;

function footer(all) {
  const col = (title, links) => `<div class="foot-col"><h2>${title}</h2><ul>${links.map(([t, u]) => `<li><a href="${esc(u)}">${esc(t)}</a></li>`).join("")}</ul></div>`;
  const shelves = SHELVES.filter((s) => all.some((r) => shelvesOf(r).includes(s.id))).map((s) => [s.name, `/?shelf=${s.id}#all`]);
  return `<footer class="foot">
<div class="foot-in">
<nav class="foot-cols" aria-label="Footer">
${col("Projects by shelf", [["All projects", "/#all"], ...shelves])}
${col("Tools", [
  ["UDF to PDF converter", "/uyap-pdf/udf-pdf-cevirme/"],
  ["PDF to UDF converter", "/uyap-pdf/"],
  ["UDF to Word converter", "/uyap-pdf/udf-word-cevirme/"],
  ["Word to UDF converter", "/uyap-pdf/word-udf-cevirme/"],
  ["UDF viewer", "/uyap-pdf/udf-goruntuleyici/"],
  ["JSON to Excel converter", "/vue3-json-to-excel/"],
  ["HTML table converter", "/vue3-json-to-excel/html-table-converter/"],
  ["Base64 to image", "/shotsnap/blog/base64-to-image.html"],
  ["Double click test", "/keycream/blog/double-click-test"],
  ["Mouse DPI test", "/keycream/blog/mouse-dpi-test"],
  ["Takdir teşekkür hesaplama", TAKDIR_PATH],
  ["Ders notu hesaplama", DERS_PATH],
])}
${col("Guides", [
  ["Mac screenshot shortcuts", "/shotscreen/blog/mac-screenshot-shortcuts.html"],
  ["Linux commands", "/haltos/blog/linux-commands.html"],
  ["rsync command", "/haltos/blog/rsync-command.html"],
  ["chown command", "/haltos/blog/chown.html"],
  ["tmux cheat sheet", "/claudegrid/blog/tmux-cheat-sheet"],
  ["Undo a Git commit", "/claudegrid/blog/git-undo-last-commit"],
  ["Claude Code login", "/claude-code-vps/blog/claude-code-login"],
  ["Cloudflare error 521", "/nest-cloudflare-turnstile/blog/cloudflare-error-521.html"],
  ["Error 503", "/nest-cloudflare-turnstile/blog/503-error.html"],
  ["Error 429", "/shotsnap/blog/http-429-too-many-requests.html"],
  ["Regex special characters", "/temp-mail-plus-api/blog/regex-special-characters"],
  ["WebP vs PNG", "/shotsnap/blog/webp-vs-png.html"],
])}
${col("Halit Sever", [
  ["halit.org", "https://www.halit.org/"],
  ["Tools", "https://tools.halit.org/"],
  ["GitHub", `https://github.com/${OWNER}`],
  ["All repositories", `https://github.com/${OWNER}?tab=repositories`],
])}
${col("Sitemap", [
  ["Every page", "/sitemap.html"],
  ["sitemap.xml", "/sitemap.xml"],
  ["llms.txt", "/llms.txt"],
])}
</nav>
<div class="foot-base"><p>Copyright &copy; ${new Date().getFullYear()} Halit Sever.</p><p>Rebuilt from the GitHub API every Monday and on every change.</p></div>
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
<h2>Pages on this site</h2>
<ul class="pages cols"><li><a href="${TAKDIR_PATH}" lang="tr">Takdir teşekkür hesaplama</a></li><li><a href="${DERS_PATH}" lang="tr">Ders notu hesaplama</a></li></ul>
</section>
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
  /** One list ordered by GitHub stars, whether or not a project has a site here. The count itself is never shown. */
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
<div class="intro-actions"><a class="btn btn-primary" href="#all">Browse projects</a><a class="btn btn-outline" href="https://github.com/${OWNER}">GitHub profile</a></div>
<p class="intro-proof">${all.length} open source projects.</p>
</section>
<section class="finder" id="all" aria-labelledby="all-title">
<div class="finder-head">
<h2 id="all-title">All ${all.length} projects</h2>
<p>Search by what you need, or pick a shelf.</p>
</div>
<form class="ask" role="search" action="#cards">
<label class="sr-only" for="q">What do you need?</label>
<div class="field">
<button type="submit" aria-label="Search"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.75" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m13 13 4.5 4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
<input id="q" name="q" type="search" autocomplete="off" placeholder="Search ${all.length} projects" data-tasks='${esc(JSON.stringify(TASKS))}'>
<kbd aria-hidden="true">/</kbd>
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
  writeFile(new URL(`.${TAKDIR_PATH}index.html`, OUT), takdirHtml({ head, signature, footer: footer([...sites, ...others]), origin: ORIGIN })),
  writeFile(new URL(`.${DERS_PATH}index.html`, OUT), dersNotuHtml({ head, signature, footer: footer([...sites, ...others]), origin: ORIGIN })),
  writeFile(new URL(".nojekyll", OUT), ""),
  writeFile(new URL("sitemap.html", OUT), sitemapHtml(sites, others)),
]);
console.log(`${sites.length} project sites (${sites.filter((s) => s.sitemap).length} with sitemaps), ${others.length} other repos`);
