/** Project finder: types real tasks into the search, filters the cards by text and shelf, keeps both in the URL. */
(() => {
  const input = document.getElementById("q");
  const cards = [...document.querySelectorAll(".card")];
  const chips = [...document.querySelectorAll(".chip")];
  const status = document.querySelector(".status");
  const empty = document.querySelector(".empty");
  if (!input || !cards.length) return;

  const tasks = JSON.parse(input.dataset.tasks || "[]");
  const idle = input.placeholder;
  const list = document.getElementById("cards");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let shelf = "";
  let task = null;

  const fold = (s) =>
    s
      .toLocaleLowerCase("tr")
      .replace(/ı/g, "i")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

  /** Each query word has to start a word of the project text, so "udf" finds UDF tools but not "cloudflare". */
  const wordsOf = new Map(cards.map((c) => [c, c.dataset.search.split(/[^a-z0-9.+#]+/).filter(Boolean)]));
  /** Short words only match short words, so "mac" finds macOS apps without pulling in "machine". */
  const fits = (t, w) => t.startsWith(w) && (w.length > 3 || t.length <= w.length + 2);
  const hits = (card, words) => words.every((w) => wordsOf.get(card).some((t) => fits(t, w)));

  function apply() {
    const words = fold(input.value).split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const card of cards) {
      const inShelf = !shelf || card.dataset.shelves.split(" ").includes(shelf);
      const hit = inShelf && hits(card, words);
      card.hidden = !hit;
      if (hit) shown++;
    }
    empty.hidden = shown > 0;
    status.textContent = words.length || shelf ? `${shown} of ${cards.length} projects` : "";
    /** Other parameters, such as `?glass=on`, stay in the URL. */
    const params = new URLSearchParams(location.search);
    params.delete("q");
    params.delete("shelf");
    if (input.value.trim()) params.set("q", input.value.trim());
    if (shelf) params.set("shelf", shelf);
    history.replaceState(null, "", params.size ? `?${params}` : location.pathname);
  }

  /** The cards slide to their new places when the browser can animate the change. */
  function update() {
    if (!still && document.startViewTransition) document.startViewTransition(apply);
    else apply();
  }

  function setShelf(id) {
    shelf = id;
    for (const chip of chips) chip.setAttribute("aria-pressed", String(chip.dataset.shelf === id));
  }

  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      if (timer) stopTyping();
      setShelf(chip.dataset.shelf);
      update();
    }),
  );
  input.addEventListener("input", update);
  /** Search fills in the task on screen when the field is empty, then brings the matches into view. */
  input.form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!input.value.trim() && task) {
      input.value = task.q;
      stopTyping();
      update();
    }
    list.scrollIntoView({ behavior: still ? "auto" : "smooth" });
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      input.value = "";
      update();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== input && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      input.focus();
    }
  });

  /** Placeholder typing: one task at a time, paused while the visitor types or after they filter. */
  let timer = 0;
  function stopTyping() {
    clearTimeout(timer);
    timer = 0;
    input.placeholder = idle;
    input.form.classList.remove("typing");
  }
  function typeTasks() {
    if (still || !tasks.length) {
      task = tasks[0] || null;
      if (task) input.placeholder = task.text;
      return;
    }
    let t = 0;
    let n = 0;
    let deleting = false;
    input.form.classList.add("typing");
    const step = () => {
      task = tasks[t];
      const text = task.text;
      n += deleting ? -1 : 1;
      input.placeholder = text.slice(0, n);
      let wait = deleting ? 22 : 48;
      if (!deleting && n === text.length) {
        deleting = true;
        wait = 2600;
      } else if (deleting && n === 0) {
        deleting = false;
        t = (t + 1) % tasks.length;
        wait = 350;
      }
      timer = setTimeout(step, wait);
    };
    step();
  }

  input.addEventListener("focus", () => {
    if (timer) stopTyping();
  });

  const params = new URLSearchParams(location.search);
  if (params.get("shelf")) setShelf(params.get("shelf"));
  if (params.get("q")) input.value = params.get("q");
  if (params.has("q") || params.has("shelf")) apply();
  else typeTasks();
})();

/** Liquid Glass controls (public/glass/, halit.org's bundle) mount over the finished buttons once the page has loaded. */
(() => {
  if (!document.querySelector("[data-glass-island]")) return;

  /** The glass reads a `dark` class on <html> to draw itself dark, as the page's own colours follow the system. */
  const darkScheme = matchMedia("(prefers-color-scheme: dark)");
  const setDark = () => document.documentElement.classList.toggle("dark", darkScheme.matches);
  setDark();
  darkScheme.addEventListener("change", setDark);

  /** WebGL2 on a real GPU; a software renderer draws the glass on the CPU at seconds per frame. `?glass=on` skips the check for screenshots. */
  function hardwareWebGL2() {
    if (new URLSearchParams(location.search).get("glass") === "on") return true;
    try {
      const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
      if (!gl) return false;
      const info = gl.getExtension("WEBGL_debug_renderer_info");
      const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      return !/swiftshader|llvmpipe|softpipe|software/i.test(renderer);
    } catch {
      return false;
    }
  }

  /** Without a GPU nothing is fetched and the page stays as it is. */
  const start = () => hardwareWebGL2() && import("/glass/glass.js").catch(() => {});
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start, { once: true });
})();
