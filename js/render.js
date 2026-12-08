/* Builds the page from content/site.js. You rarely need to edit this file. */
(function () {
  const S = window.SITE;
  if (!S) { console.error("[portfolio] content files did not load."); return; }

  // Safe element builder: text is inserted as text, never as raw HTML.
  const h = (tag, attrs = {}, ...kids) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      k === "class" ? (el.className = v) : el.setAttribute(k, v);
    }
    kids.flat().forEach(c => { if (c != null && c !== false) el.append(c); });
    return el;
  };
  const ext = (href, text, cls) => h("a", { href, class: cls, target: "_blank", rel: "noopener noreferrer" }, text);
  // Validation: skip an entry (and tell you in the console) if a required field is missing.
  const valid = (obj, keys, label) => {
    const missing = keys.filter(k => !obj[k]);
    if (missing.length) console.warn(`[content] ${label} skipped. Missing: ${missing.join(", ")}`);
    return !missing.length;
  };
  const host = u => { try { return new URL(u).host; } catch (e) { return ""; } };
  let count = 0;
  const wrap = (id, title, ...kids) => {
    count += 1;
    return h("section", { id, "aria-labelledby": id + "-h" }, h("div", { class: "container" },
      h("span", { class: "eyebrow", "aria-hidden": "true" }, String(count).padStart(2, "0") + " /"),
      h("h2", { id: id + "-h" }, title), ...kids));
  };

  const P = S.profile;
  const enabled = (S.sections || []).filter(s => s.enabled);
  const has = id => enabled.some(s => s.id === id);

  // Contact form: posts to YOUR Google Apps Script (see CONTACT_SETUP.md). No third-party form service.
  const contactForm = endpoint => {
    const status = h("p", { class: "status", role: "status" });
    const form = h("form", {},
      h("label", {}, "Name", h("input", { name: "name", type: "text", required: "", maxlength: 100, autocomplete: "name" })),
      h("label", {}, "Email", h("input", { name: "email", type: "email", required: "", maxlength: 200, autocomplete: "email" })),
      h("label", {}, "Message", h("textarea", { name: "message", required: "", maxlength: 5000 })),
      h("input", { name: "website", type: "text", class: "hp", tabindex: "-1", autocomplete: "off", "aria-hidden": "true" }), // spam trap
      h("button", { class: "btn", type: "submit" }, "Send message"), status);
    form.addEventListener("submit", async e => {
      e.preventDefault();
      status.textContent = "Sending…";
      try {
        await fetch(endpoint, { method: "POST", mode: "no-cors", body: new URLSearchParams(new FormData(form)) });
        form.reset(); status.textContent = "Thanks, your message was sent.";
      } catch (err) { status.textContent = "Could not send. Please email me directly instead."; }
    });
    return form;
  };

  const copyText = async text => {
    try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; } } catch (e) {}
    try { // fallback for older browsers / non-secure pages
      const t = h("textarea", { readonly: "", "aria-hidden": "true", style: "position:fixed;top:0;left:0;opacity:0;font-size:16px" });
      t.value = text; document.body.append(t); t.focus(); t.select(); t.setSelectionRange(0, text.length);
      const ok = document.execCommand("copy"); t.remove(); return ok;
    } catch (e) { return false; }
  };
  const copyButton = target => {
    const b = h("button", { class: "btn secondary", type: "button" }, "Copy email");
    b.addEventListener("click", async () => {
      if (await copyText(P.email)) b.textContent = "Copied ✓";
      else { const r = document.createRange(); r.selectNodeContents(target); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); b.textContent = "Press Ctrl+C"; }
      setTimeout(() => (b.textContent = "Copy email"), 2500);
    });
    return b;
  };

  const resumeMenu = () => {
    const list = (P.resumes && P.resumes.length) ? P.resumes : (P.resume ? [{ label: "Download resume", file: P.resume }] : []);
    if (!list.length) return null;
    if (list.length === 1) return h("a", { class: "btn secondary", href: list[0].file, download: "" }, "Download resume");
    return h("details", { class: "dd" }, h("summary", { class: "btn secondary" }, "Download resume ▾"),
      h("ul", { class: "dd-menu" }, list.map(r => h("li", {}, h("a", { href: r.file, download: "" }, r.label)))));
  };

  const projectCard = p =>
    h("article", { class: "card project" },
      p.image ? h("div", { class: "shot" }, h("div", { class: "win" },
        h("div", { class: "win-bar", "aria-hidden": "true" }, h("span", { class: "lights" }, h("i"), h("i"), h("i")), h("span", {}, host(p.live))),
        h("img", { src: p.image, alt: p.imageAlt || "", width: 800, height: 450, loading: "lazy" }))) : h("div", { class: "ph", "aria-hidden": "true" }, "</>"),
      h("div", { class: "body" },
        p.status && h("span", { class: "badge" }, p.status),
        h("h3", {}, p.title),
        h("p", {}, p.summary),
        p.tech && h("div", { class: "chips" }, p.tech.map(t => h("span", { class: "chip" }, t))),
        h("div", { class: "links" }, p.live && ext(p.live, "Live demo ↗"), p.code && ext(p.code, "Source code ↗"))));

  const builders = {
    about: s => wrap("about", s.title, (P.about || []).map(t => h("p", {}, t)),
      P.tracks && h("div", { class: "grid tracks" }, P.tracks.map(t =>
        h("div", { class: "card" }, h("h3", {}, t.title), h("ul", { class: "bullets" }, (t.points || []).map(x => h("li", {}, x))))))),

    experience: s => wrap("experience", s.title, h("ol", { class: "timeline" },
      (S.experience || []).filter(e => valid(e, ["role", "company", "dates"], "Experience")).map(e =>
        h("li", { class: "tl-item" + (e.current ? " current" : "") },
          h("p", { class: "tl-date" }, e.dates, e.current && h("span", { class: "now" }, "Current")),
          h("details", { class: "card tl-card", open: e.open ? "" : null },
            h("summary", {},
              h("span", { class: "tl-role" }, e.role),
              h("span", { class: "meta" }, e.company),
              e.summary && h("span", { class: "tl-sum" }, e.summary),
              e.highlights && h("span", { class: "chips" }, e.highlights.map(x => h("span", { class: "chip" }, x)))),
            e.bullets && h("ul", { class: "bullets" }, e.bullets.map(x => h("li", {}, x))))))) ),

    skills: s => {
      const groups = (S.skills || []).filter(g => valid(g, ["group", "items"], "Skill group"));
      const cards = groups.map(g => h("div", { class: "card" }, h("h3", {}, g.group), h("div", { class: "chips" }, g.items.map(i => h("span", { class: "chip" }, i)))));
      const filters = S.skillFilters || [];
      let bar = null;
      if (filters.length > 1) {
        const btns = filters.map(f => h("button", { type: "button", class: "tab", "aria-pressed": "false" }, f.label));
        const apply = i => {
          btns.forEach((b, j) => b.setAttribute("aria-pressed", j === i));
          groups.forEach((g, k) => (cards[k].hidden = !(filters[i].id === "all" || !g.tracks || g.tracks.includes(filters[i].id))));
        };
        btns.forEach((b, i) => b.addEventListener("click", () => apply(i)));
        apply(0);
        bar = h("div", { class: "tabs", role: "group", "aria-label": "Filter skills by role type" }, btns);
      }
      return wrap("skills", s.title, bar, h("div", { class: "grid" }, cards));
    },

    projects: s => {
      const items = (S.projects || []).filter(p => valid(p, ["title", "summary"], "Project")).map(p => ({ p, el: projectCard(p) }));
      const limit = (S.settings && S.settings.projectsVisible) || 6;
      const cats = (S.projectCategories || []).filter(c => c.id === "all" || items.some(i => i.p.category === c.id));
      let current = "all", expanded = false;
      const more = h("button", { class: "btn secondary", type: "button", "aria-expanded": "false" });
      const moreWrap = h("div", { class: "actions" }, more);
      const update = () => {
        const match = items.filter(i => current === "all" || i.p.category === current);
        const shown = expanded ? match : match.slice(0, limit);
        items.forEach(i => (i.el.hidden = !shown.includes(i)));
        moreWrap.hidden = match.length <= limit;
        more.textContent = expanded ? "Show fewer" : `Show all projects (${match.length})`;
        more.setAttribute("aria-expanded", expanded);
      };
      more.addEventListener("click", () => { expanded = !expanded; update(); });
      let bar = null;
      if (cats.length > 2) {   // "All" plus at least two real categories
        const btns = cats.map((c, i) => h("button", { type: "button", class: "tab", "aria-pressed": String(i === 0) }, c.label));
        btns.forEach((b, i) => b.addEventListener("click", () => { current = cats[i].id; expanded = false; btns.forEach((x, j) => x.setAttribute("aria-pressed", j === i)); update(); }));
        bar = h("div", { class: "tabs", role: "group", "aria-label": "Filter projects" }, btns);
      }
      update();
      return wrap("projects", s.title, bar, h("div", { class: "grid" }, items.map(i => i.el)), moreWrap);
    },

    education: s => wrap("education", s.title, h("div", { class: "grid" },
      (S.education || []).filter(e => valid(e, ["degree", "school"], "Education")).map(e =>
        h("div", { class: "card" }, h("h3", {}, e.degree), h("p", {}, [e.school, e.year, e.detail].filter(Boolean).join(" · ")))),
      S.certifications && h("div", { class: "card" }, h("h3", {}, "Certifications"),
        h("div", { class: "chips" }, S.certifications.map(c => c.url ? ext(c.url, c.name + " ↗", "chip") : h("span", { class: "chip" }, c.name || c)))))),

    learning: s => wrap("learning", s.title, h("div", { class: "grid" },
      (S.learning || []).filter(l => valid(l, ["title", "note"], "Learning item")).map(l =>
        h("div", { class: "card" }, l.status && h("span", { class: "badge" }, l.status), h("h3", {}, l.title), h("p", {}, l.note),
          l.url && h("div", { class: "links" }, ext(l.url, (l.linkLabel || "View") + " ↗")))))),

    contact: s => { const mailLink = h("a", { href: "mailto:" + P.email }, P.email); return wrap("contact", s.title,
      h("div", { class: "contact-panel" + (P.contactEndpoint ? " has-form" : "") },
        h("div", {},
          h("p", { class: "big" }, P.contactTitle || "Let's talk."),
          h("p", {}, P.contactNote || "The best way to reach me is email."),
          h("p", { class: "mail" }, mailLink),
          h("div", { class: "actions" }, h("a", { class: "btn", href: "mailto:" + P.email }, "Email me"), copyButton(mailLink)),
          h("div", { class: "links" }, (P.links || []).filter(l => valid(l, ["label", "url"], "Link")).map(l => ext(l.url, l.label + " ↗")))),
        P.contactEndpoint && contactForm(P.contactEndpoint))); }
  };

  // Hero (always first)
  const title = () => {
    const t = P.headline, hl = P.highlight;
    if (hl && t.includes(hl)) { const [a, b] = t.split(hl); return [a, h("span", { class: "grad" }, hl), b]; }
    return t;
  };
  const snapshot = sn => h("aside", { class: "snap", "aria-label": sn.title },
    h("div", { class: "snap-head" }, h("span", { class: "lights", "aria-hidden": "true" }, h("i"), h("i"), h("i")), h("span", {}, sn.title)),
    h("dl", {}, (sn.rows || []).map(([k, v]) => h("div", {}, h("dt", {}, k), h("dd", {}, v)))),
    h("ul", { class: "checks" }, (sn.checks || []).map((c, i) => h("li", { style: "--i:" + i }, c))));

  const hero = h("section", { id: "top", class: "hero-sec" }, h("div", { class: "container hero" },
    h("div", {},
      h("div", { class: "hello" },
        P.photo && h("img", { class: "avatar", src: P.photo, alt: P.photoAlt || "Portrait of " + P.name, width: 76, height: 76 }),
        h("div", {}, h("p", { class: "hi" }, "Hi, I'm " + (P.shortName || P.name)),
          P.status && h("p", { class: "pill" }, h("span", { class: "dot", "aria-hidden": "true" }), P.status))),
      h("h1", {}, title()),
      h("p", { class: "lead" }, P.intro),
      h("div", { class: "actions" },
        has("projects") && h("a", { class: "btn", href: "#projects" }, "View projects"),
        resumeMenu(),
        has("contact") && h("a", { class: "btn secondary", href: "#contact" }, "Contact me"))),
    P.snapshot && snapshot(P.snapshot)));

  document.getElementById("main").append(hero, ...enabled.filter(s => builders[s.id]).map(s => builders[s.id](s)));
  document.getElementById("brand").textContent = P.shortName || P.name;
  document.getElementById("nav").append(...enabled.map(s => h("li", {}, h("a", { href: "#" + s.id }, s.title))));
  document.getElementById("footer").append(h("span", {}, `© ${new Date().getFullYear()} ${P.name}`), h("a", { href: "#top" }, "Back to top ↑"));

  // Mobile menu
  const menu = document.getElementById("menu"), navBox = document.getElementById("site-nav");
  const setMenu = open => { navBox.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); menu.setAttribute("aria-label", open ? "Close menu" : "Open menu"); menu.firstChild.textContent = open ? "✕" : "☰"; };
  menu.addEventListener("click", () => setMenu(!navBox.classList.contains("open")));
  navBox.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  document.addEventListener("click", e => document.querySelectorAll("details.dd[open]").forEach(d => { if (!d.contains(e.target)) d.open = false; }));
  document.addEventListener("keydown", e => { if (e.key === "Escape") document.querySelectorAll("details.dd[open]").forEach(d => (d.open = false)); });

  // Theme toggle (remembers choice; otherwise follows the device setting)
  document.getElementById("theme").addEventListener("click", () => {
    const root = document.documentElement;
    const dark = (root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark";
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  });

  // Gentle reveal on scroll (content stays visible if this is unsupported)
  const items = [...document.querySelectorAll(".card, .snap, .contact-panel")];
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.1 });
    items.forEach(el => { el.classList.add("reveal"); io.observe(el); });
  }
})();
