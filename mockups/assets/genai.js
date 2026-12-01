/*
 * Shared helpers for the GenAIClub.ro mockups. Each variant renders the same
 * content (assets/data.js) with its own markup and styling.
 */
(function () {
  const D = window.GENAI;
  const TZ = "Europe/Bucharest";
  const byStart = (a, b) => new Date(a.start_at) - new Date(b.start_at);
  const isUpcoming = (e) => e.placeholder || new Date(e.end_at) > new Date();

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  const fmt = (iso, opts, locale = "en-GB") =>
    new Intl.DateTimeFormat(locale, { timeZone: TZ, ...opts }).format(new Date(iso));

  const G = {
    data: D,
    links: D.links,
    calendar: D.calendar,
    esc,
    events: D.events.slice().sort(byStart),

    upcoming() {
      return this.events.filter(isUpcoming);
    },
    past() {
      return this.events.filter((e) => !isUpcoming(e)).reverse();
    },
    recorded() {
      return this.past().filter((e) => e.recording);
    },
    next() {
      return this.upcoming()[0] || null;
    },
    byId(id) {
      return this.events.find((e) => e.id === id);
    },
    title(e) {
      return e.short_name || e.name;
    },

    speaker(id) {
      return D.speakers[id];
    },
    speakerIds(e) {
      return [...new Set((e.agenda || []).flatMap((a) => a.speakers || []))];
    },
    allSpeakers() {
      return Object.entries(D.speakers).map(([id, s]) => ({ id, ...s, talks: this.talksBy(id) }));
    },
    talksBy(id) {
      return this.past().flatMap((e) =>
        (e.agenda || []).filter((a) => (a.speakers || []).includes(id)).map((a) => ({ event: e, item: a }))
      );
    },
    names(ids, key = "short") {
      return (ids || []).map((id) => D.speakers[id]?.[key] || D.speakers[id]?.name).join(" & ");
    },
    talks(e) {
      return (e.agenda || []).filter((a) => a.speakers && a.speakers.length);
    },

    fmt,
    parts(iso, locale = "en-GB") {
      return {
        d: fmt(iso, { day: "2-digit" }, locale),
        day: fmt(iso, { day: "numeric" }, locale),
        m: fmt(iso, { month: "short" }, locale).replace(".", ""),
        month: fmt(iso, { month: "long" }, locale),
        mm: fmt(iso, { month: "2-digit" }, locale),
        y: fmt(iso, { year: "numeric" }, locale),
        wd: fmt(iso, { weekday: "short" }, locale),
        weekday: fmt(iso, { weekday: "long" }, locale),
        time: fmt(iso, { hour: "2-digit", minute: "2-digit", hour12: false }, locale),
        tz: fmt(iso, { timeZoneName: "short" }, locale).split(" ").pop(),
      };
    },
    longDate(iso, locale = "en-GB") {
      return fmt(iso, { weekday: "long", day: "numeric", month: "long", year: "numeric" }, locale);
    },
    shortDate(iso, locale = "en-GB") {
      return fmt(iso, { day: "numeric", month: "short", year: "numeric" }, locale);
    },
    timeRange(e) {
      const a = this.parts(e.start_at), b = this.parts(e.end_at);
      return `${a.time}–${b.time} ${a.tz}`;
    },
    where(e) {
      if (e.location_type === "offline") return `${e.venue.name}, ${e.venue.city || ""}`.replace(/, $/, "");
      return e.venue?.name || "Online";
    },
    duration(min) {
      const h = Math.floor(min / 60), m = min % 60;
      return h ? `${h}h ${String(m).padStart(2, "0")}m` : `${m}m`;
    },
    clock(sec) {
      const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
      const mm = String(m).padStart(h ? 2 : 1, "0"), ss = String(s).padStart(2, "0");
      return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
    },

    stats() {
      const past = this.past();
      const minutes = past.reduce((n, e) => n + (e.recording?.minutes || 0), 0);
      const talks = past.reduce((n, e) => n + this.talks(e).length, 0);
      return {
        events: past.length,
        recordings: past.filter((e) => e.recording).length,
        hours: Math.round(minutes / 60),
        minutes,
        talks,
        speakers: Object.keys(D.speakers).length,
        since: this.parts(this.events[0].start_at).y,
      };
    },
    tags() {
      return [...new Set(this.past().flatMap((e) => e.tags || []))];
    },

    countdown(iso) {
      const ms = Math.max(0, new Date(iso) - new Date());
      return {
        ms,
        days: Math.floor(ms / 864e5),
        hours: Math.floor((ms % 864e5) / 36e5),
        minutes: Math.floor((ms % 36e5) / 6e4),
        seconds: Math.floor((ms % 6e4) / 1e3),
      };
    },
    tick(fn) {
      fn();
      return setInterval(fn, 1000);
    },

    /* ---------- YouTube ---------- */
    ytUrl(id, t = 0) {
      return `https://www.youtube.com/watch?v=${id}${t ? `&t=${t}s` : ""}`;
    },
    ytThumb(id) {
      return `assets/video/${id}.jpg`;
    },
    // YouTube embeds refuse to play without an http(s) referrer, so when the
    // mockup is opened from disk we fall back to opening YouTube directly.
    play(container, id, t = 0) {
      if (!/^https?:$/.test(location.protocol)) {
        window.open(this.ytUrl(id, t), "_blank", "noopener");
        return false;
      }
      container.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&start=${t}" title="GenAIClub.ro recording" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe>`;
      return true;
    },
    // Any element with data-play="<youtubeId>" [data-t="<seconds>"] [data-into="<selector>"]
    wirePlayers(root = document) {
      root.addEventListener("click", (ev) => {
        const btn = ev.target.closest("[data-play]");
        if (!btn) return;
        ev.preventDefault();
        const target = btn.dataset.into ? document.querySelector(btn.dataset.into) : btn.closest("[data-player]") || btn;
        this.play(target, btn.dataset.play, Number(btn.dataset.t || 0));
        target.scrollIntoView?.({ behavior: "smooth", block: "nearest" });
      });
    },

    /* ---------- Luma ---------- */
    registerHref(e) {
      return e.url || D.calendar.url;
    },
    // Attributes for Luma's checkout overlay (https://embed.lu.ma/checkout-button.js)
    registerAttrs(e) {
      if (!e.api_id || !isUpcoming(e) || e.placeholder) return `href="${this.registerHref(e)}" target="_blank" rel="noopener"`;
      return `href="https://luma.com/event/${e.api_id}" data-luma-action="checkout" data-luma-event-id="${e.api_id}"`;
    },
    lumaEmbed(height = 450, style = "", theme = "light") {
      return `<iframe src="${D.calendar.embed_url}?lt=${theme}" width="100%" height="${height}" frameborder="0" style="border:0;${style}" allowfullscreen aria-hidden="false" tabindex="0" title="GenAIClub.ro events on Luma"></iframe>`;
    },
    loadLuma() {
      if (document.getElementById("luma-checkout")) return;
      const s = document.createElement("script");
      s.id = "luma-checkout";
      s.src = "https://embed.lu.ma/checkout-button.js";
      document.body.appendChild(s);
    },

    /* ---------- Calendar export ---------- */
    ics(e) {
      const stamp = (iso) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
      const text = (s) => String(s || "").replace(/[\\;,]/g, (c) => "\\" + c).replace(/\n/g, "\\n");
      const lines = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//GenAIClub.ro//Website//EN",
        "BEGIN:VEVENT",
        `UID:${e.id}@genaiclub.ro`,
        `DTSTAMP:${stamp(new Date().toISOString())}`,
        `DTSTART:${stamp(e.start_at)}`,
        `DTEND:${stamp(e.end_at)}`,
        `SUMMARY:${text("GenAIClub.ro · " + e.name)}`,
        `DESCRIPTION:${text(e.summary + "\n\n" + this.registerHref(e))}`,
        `LOCATION:${text(e.venue?.address ? `${e.venue.name}, ${e.venue.address}` : e.venue?.name)}`,
        `URL:${this.registerHref(e)}`,
        "END:VEVENT",
        "END:VCALENDAR",
      ];
      const blob = new Blob([lines.join("\r\n")], { type: "text/calendar" });
      const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: `${e.id}.ics` });
      document.body.appendChild(a);
      a.click();
      a.remove();
    },
    // Any element with data-ics="<eventId>"
    wireIcs(root = document) {
      root.addEventListener("click", (ev) => {
        const btn = ev.target.closest("[data-ics]");
        if (!btn) return;
        ev.preventDefault();
        this.ics(this.byId(btn.dataset.ics));
      });
    },

    init() {
      this.wirePlayers();
      this.wireIcs();
      if (document.querySelector("[data-luma-action]")) this.loadLuma();
    },
  };

  window.G = G;
})();
