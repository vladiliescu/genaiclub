// Everything here is progressive enhancement: the page is fully rendered by Hugo
// and every control is a real link that still works without JavaScript.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pad = (n) => String(n).padStart(2, "0");

  /* ---------- hero typing ---------- */
  const typed = $("[data-typed]");
  if (typed && !reduced) {
    const msg = typed.textContent.trim();
    const sr = Object.assign(document.createElement("span"), { className: "sr-only", textContent: msg });
    const shown = document.createElement("span");
    shown.setAttribute("aria-hidden", "true");
    typed.replaceChildren(sr, shown, Object.assign(document.createElement("span"), { className: "c" }));
    let i = 0;
    (function type() {
      shown.textContent = msg.slice(0, i);
      if (i++ < msg.length) setTimeout(type, 14 + Math.random() * 22);
    })();
  }

  /* ---------- countdowns ---------- */
  $$("[data-countdown]").forEach((el) => {
    const start = new Date(el.dataset.countdown), end = new Date(el.dataset.end || start);
    const tick = () => {
      const now = new Date();
      if (now >= end) { el.innerHTML = `<span class="c-3">ended</span>`; return clearInterval(timer); }
      if (now >= start) { el.innerHTML = `<span class="badge live c-r">live now</span>`; return; }
      const ms = start - now;
      el.innerHTML = `${Math.floor(ms / 864e5)}<small>d</small> ${pad(Math.floor((ms % 864e5) / 36e5))}<small>h</small> ${pad(Math.floor((ms % 36e5) / 6e4))}<small>m</small> ${pad(Math.floor((ms % 6e4) / 1e3))}<small>s</small>`;
    };
    const timer = setInterval(tick, 1000);
    tick();
  });

  /* ---------- tag filter (home page) ---------- */
  const filters = $("#filters");
  const label = $("#rec-filter-label");
  function filterTag(tag) {
    tag = tag || "";
    $$("#filters [data-tag]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.tag === tag)));
    let shown = 0;
    $$(".rec").forEach((r) => {
      r.hidden = !!tag && !r.dataset.tags.split("|").includes(tag);
      if (!r.hidden) shown++;
    });
    const empty = $("#rec-empty");
    if (empty) empty.hidden = shown > 0;
    if (label) label.textContent = tag ? `| grep "${tag}"` : "";
    const url = new URL(location.href);
    tag ? url.searchParams.set("tag", tag) : url.searchParams.delete("tag");
    history.replaceState(null, "", url);
  }
  if (filters) {
    const initial = new URLSearchParams(location.search).get("tag");
    if (initial) filterTag(initial.toLowerCase());
  }

  /* ---------- YouTube players ---------- */
  // YouTube embeds refuse to play without an http(s) referrer, so a page opened
  // from disk just follows the link to youtube.com instead.
  function play(target, id, t = 0) {
    if (!/^https?:$/.test(location.protocol)) return false;
    const rec = target.closest(".rec");
    if (rec?.hidden) filterTag("");
    const f = document.createElement("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&start=${t}`;
    f.title = "GenAIClub.ro recording";
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    target.replaceChildren(f);
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest" });
    return true;
  }

  document.addEventListener("click", (ev) => {
    if (ev.defaultPrevented || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button > 0) return;
    const p = ev.target.closest("[data-play]");
    if (p) {
      const target = (p.dataset.into && $(p.dataset.into)) || p.closest("[data-player]");
      if (target && play(target, p.dataset.play, Number(p.dataset.t || 0))) ev.preventDefault();
      return;
    }
    const t = ev.target.closest("[data-tag]");
    if (t && filters) {
      ev.preventDefault();
      filterTag(t.dataset.tag);
      if (!t.closest("#filters")) $("#recordings").scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    }
  });

  /* ---------- command palette ---------- */
  // Commands are collected from the page: any element with data-cmd="label"
  // (plus data-cmd-group / data-cmd-kind) becomes an entry.
  const bg = $("#pal-bg"), input = $("#pal-in"), list = $("#pal-list");
  if (bg) {
    const order = ["nav", "link", "ics", "event", "tag", "play", "talk", "speaker"];
    const seen = new Set();
    const cmds = $$("[data-cmd]")
      .map((el) => ({ el, label: el.dataset.cmd, group: el.dataset.cmdGroup || "", kind: el.dataset.cmdKind || "nav" }))
      .filter((c) => !seen.has(c.label) && seen.add(c.label))
      .sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind));
    let sel = 0, shown = cmds;

    const paint = () => {
      list.replaceChildren(...shown.slice(0, 60).map((c, i) => {
        const li = document.createElement("li");
        li.setAttribute("role", "option");
        li.setAttribute("aria-selected", String(i === sel));
        li.dataset.i = i;
        const a = document.createElement("span"), g = document.createElement("span");
        a.textContent = c.label;
        g.textContent = c.group;
        g.className = "g";
        li.append(a, g);
        return li;
      }));
      if (!shown.length) list.innerHTML = `<li class="c-3">command not found</li>`;
      $('[aria-selected="true"]', list)?.scrollIntoView({ block: "nearest" });
    };
    const openPal = () => { bg.classList.add("open"); input.value = ""; shown = cmds; sel = 0; paint(); setTimeout(() => input.focus(), 10); };
    const closePal = () => bg.classList.remove("open");
    const run = (c) => {
      closePal();
      if (!c) return;
      const el = c.el;
      if (el.matches("a, button")) {
        el.click();
        const s = el.dataset.cmdScroll && $(el.dataset.cmdScroll);
        if (s) s.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
      } else {
        el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
        el.classList.remove("flash");
        void el.offsetWidth;
        el.classList.add("flash");
      }
    };

    input.addEventListener("input", () => {
      const q = input.value.toLowerCase().trim().split(/\s+/);
      shown = cmds.filter((c) => q.every((w) => `${c.label} ${c.group}`.toLowerCase().includes(w)));
      sel = 0;
      paint();
    });
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { sel = Math.min(sel + 1, shown.length - 1); paint(); e.preventDefault(); }
      if (e.key === "ArrowUp") { sel = Math.max(sel - 1, 0); paint(); e.preventDefault(); }
      if (e.key === "Enter") run(shown[sel]);
    });
    list.addEventListener("click", (e) => { const li = e.target.closest("[data-i]"); if (li) run(shown[+li.dataset.i]); });
    bg.addEventListener("click", (e) => { if (e.target === bg) closePal(); });
    $$("[data-open-pal]").forEach((b) => b.addEventListener("click", openPal));
    document.addEventListener("keydown", (e) => {
      const typing = /input|textarea|select/i.test(document.activeElement?.tagName || "");
      if ((e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) { e.preventDefault(); openPal(); }
      if (e.key === "Escape") closePal();
    });
  }

  /* ---------- Luma checkout overlay ---------- */
  if ($("[data-luma-action]")) {
    const s = document.createElement("script");
    s.id = "luma-checkout";
    s.src = "https://embed.lu.ma/checkout-button.js";
    document.body.append(s);
  }
})();
