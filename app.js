/* app.js — renders the page from window.SITE (content.js), the theme toggle and a
   Ctrl/Cmd+K command palette. No dependencies. Content is inserted as text, never as HTML. */
(function () {
  "use strict";
  var S = window.SITE;
  if (!S) return;
  var P = S.person;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- helpers ---------- */
  /** h("div", {class:"x"}, child, "text", [..]) */
  function h(tag, attrs) {
    var el = document.createElement(tag);
    for (var k in attrs || {}) {
      if (attrs[k] === null || attrs[k] === undefined || attrs[k] === false) continue;
      if (k === "class") el.className = attrs[k];
      else el.setAttribute(k, attrs[k]);
    }
    for (var i = 2; i < arguments.length; i++) add(el, arguments[i]);
    return el;
  }
  function add(el, c) {
    if (c === null || c === undefined || c === false) return;
    if (Array.isArray(c)) return c.forEach(function (x) { add(el, x); });
    el.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
  }
  /** Highlights any leftover [TODO ...] text so it cannot ship unnoticed. */
  function txt(s) {
    return String(s).split(/(\[TODO[^\]]*\])/).map(function (p) {
      return /^\[TODO/.test(p) ? h("mark", { class: "todo" }, p) : p;
    });
  }
  function ext(href, label, cls) {
    return h("a", { href: href, class: cls, target: "_blank", rel: "noopener noreferrer" }, label);
  }
  function section(id, num, title, body) {
    return h("section", { class: "wrap section", id: id, "aria-labelledby": id + "-h" },
      h("header", { class: "section-head" },
        h("span", { class: "num", "aria-hidden": "true" }, num),
        h("h2", { id: id + "-h" }, title)),
      body);
  }
  function chips(list) {
    if (!list || !list.length) return null;
    return h("ul", { class: "chips" }, list.map(function (t) { return h("li", null, txt(t)); }));
  }

  /* ---------- Hero: copy + code-editor panel ---------- */
  function sp(cls, text) { return h("span", { class: cls }, text); }
  function codeLine(n, indent, parts) {
    return h("div", { class: "line i" + indent, style: "--d:" + (n * 70) + "ms" }, parts);
  }
  function codePanel() {
    var C = S.hero.code, n = 0, lines = [];
    function push(indent, parts) { lines.push(codeLine(n++, indent, parts)); }

    push(0, [sp("k", "public class "), sp("t", C.className), sp("k", " implements "), sp("t", C.implementsName), " {"]);
    C.fields.forEach(function (f) {
      var type = f[0], name = f[1], val = f[2];
      if (type === "a") {
        push(1, [sp("t", "String[] "), sp("v", name), " = {"]);
        val.forEach(function (x, i) { push(2, [sp("s", '"' + x + '"'), i < val.length - 1 ? "," : ""]); });
        push(1, ["};"]);
      } else if (type === "b") {
        push(1, [sp("k", "boolean "), sp("v", name), " = ", sp("n", String(val)), ";"]);
      } else {
        push(1, [sp("t", "String "), sp("v", name), " = ", sp("s", '"' + val + '"'), ";"]);
      }
    });
    lines.push(codeLine(n++, 0, ["}", h("span", { class: "caret", "aria-hidden": "true" })]));

    return h("aside", { class: "editor", "aria-label": "Profile summary written as a Java class" },
      h("div", { class: "editor-bar" },
        h("span", { class: "traffic", "aria-hidden": "true" }, h("i"), h("i"), h("i")),
        h("span", { class: "tab" }, C.file)),
      h("pre", { class: "code" }, h("code", null, lines)),
      h("div", { class: "editor-status", "aria-hidden": "true" }, h("span", null, "main"), h("span", null, "UTF-8"), h("span", null, "Java")));
  }
  function hero() {
    var H = S.hero;
    return h("section", { class: "wrap hero", id: "top" },
      h("div", { class: "hero-copy" },
        h("p", { class: "eyebrow" }, h("span", { class: "prompt", "aria-hidden": "true" }, "$ "), H.eyebrow),
        h("h1", null, H.headline + " ", h("span", { class: "accent" }, H.headlineAccent), h("span", { class: "sr" }, " " + P.name)),
        h("p", { class: "lede" }, H.summary),
        h("div", { class: "cta" },
          h("a", { class: "btn primary", href: P.resume, download: "" }, "Download resume"),
          h("a", { class: "btn", href: "#contact" }, "Contact me")),
        h("ul", { class: "links", "aria-label": "Profiles" },
          h("li", null, ext(P.github, "GitHub")),
          h("li", null, ext(P.linkedin, "LinkedIn")),
          h("li", null, h("a", { href: "mailto:" + P.email }, P.email)))),
      codePanel());
  }

  /* ---------- Experience ---------- */
  function experience() {
    var items = S.experience.map(function (e) {
      return h("li", { class: "tl-item" },
        h("div", { class: "tl-meta" }, h("span", { class: "period" }, e.period)),
        h("article", { class: "card" },
          h("h3", null, e.title, h("span", { class: "at" }, " · " + e.company)),
          h("p", { class: "project" }, e.project),
          h("ul", { class: "bullets" }, e.bullets.map(function (b) { return h("li", null, txt(b)); })),
          chips(e.stack)));
    });
    var hl = h("p", { class: "callout" }, h("strong", null, S.highlight.label + ": "), S.highlight.text);
    return section("experience", "01", "Experience", [h("ol", { class: "timeline" }, items), hl]);
  }

  /* ---------- Projects ---------- */
  function flow(steps) {
    if (!steps || !steps.length) return null;
    return h("ol", { class: "flow", "aria-label": "Architecture" },
      steps.map(function (s) { return h("li", null, s); }));
  }
  function fact(label, value) {
    return value ? h("div", null, h("dt", null, label), h("dd", null, txt(value))) : null;
  }
  function projects() {
    var cards = S.projects.map(function (p) {
      return h("article", { class: "card project-card" },
        h("h3", null, p.name, h("span", { class: "sub" }, p.subtitle)),
        flow(p.flow),
        h("dl", { class: "facts" },
          fact("Problem", p.problem), fact("My role", p.role), fact("Architecture", p.highlight)),
        chips(p.stack),
        p.github ? h("p", { class: "proj-link" }, ext(p.github, "View on GitHub →")) : null);
    });
    return section("projects", "02", "Projects", h("div", { class: "grid" }, cards));
  }

  /* ---------- Skills ---------- */
  function skills() {
    var groups = S.skills.map(function (g) {
      return h("div", { class: "skill-group" }, h("h3", null, g[0]), chips(g[1]));
    });
    return section("skills", "03", "Skills", h("div", { class: "skills" }, groups));
  }

  /* ---------- Education ---------- */
  function education() {
    function list(items) { return h("ul", { class: "plain" }, items.map(function (i) { return h("li", null, i); })); }
    var edu = S.education.map(function (e) {
      return h("li", null,
        h("p", { class: "strong" }, e.title),
        h("p", null, e.place + " · " + e.period),
        h("p", { class: "muted" }, e.detail));
    });
    return section("education", "04", "Education & certifications",
      h("div", { class: "cols" },
        h("div", null, h("h3", null, "Education"), h("ul", { class: "plain edu" }, edu)),
        h("div", null,
          h("h3", null, "Certifications"), list(S.certifications),
          h("h3", null, "Achievements"), list(S.achievements),
          h("h3", null, "Positions of responsibility"), list(S.leadership))));
  }

  /* ---------- Contact ---------- */
  function field(id, label, control) {
    return h("div", { class: "field" }, h("label", { for: id }, label), control);
  }
  /** Contact form: POSTs JSON to the endpoint set in content.js (Web3Forms / Formspree). */
  function contactForm() {
    var F = S.contact.form || {};
    if (!F.endpoint) {
      return h("p", { class: "form-note" }, h("mark", { class: "todo" }, "[TODO: set contact.form.endpoint in content.js to enable the contact form]"));
    }
    var status = h("p", { class: "form-status", role: "status", "aria-live": "polite" });
    var send = h("button", { class: "btn primary send", type: "submit" }, "Send message →");
    // Honeypots: real people never see or fill these. Bots do.
    var trap1 = h("input", { type: "text", name: "botcheck", tabindex: "-1", autocomplete: "off", "aria-hidden": "true" });
    var trap2 = h("input", { type: "text", name: "_gotcha", tabindex: "-1", autocomplete: "off", "aria-hidden": "true" });
    var form = h("form", { class: "contact-form", novalidate: "", "aria-label": "Contact form" },
      h("div", { class: "form-bar", "aria-hidden": "true" },
        h("span", { class: "traffic" }, h("i"), h("i"), h("i")),
        h("span", { class: "form-title" }, "~/contact — new message")),
      h("div", { class: "form-body" },
        h("div", { class: "field-pair" },
          field("cf-name", "Name", h("input", { id: "cf-name", name: "name", type: "text", required: "", autocomplete: "name", maxlength: "100", placeholder: "Your name" })),
          field("cf-email", "Email", h("input", { id: "cf-email", name: "email", type: "email", required: "", autocomplete: "email", maxlength: "150", placeholder: "you@company.com" }))),
        field("cf-subject", "Subject (optional)", h("input", { id: "cf-subject", name: "subject", type: "text", autocomplete: "off", maxlength: "150", placeholder: "Backend engineer role at …" })),
        field("cf-msg", "Message", h("textarea", { id: "cf-msg", name: "message", rows: "6", required: "", maxlength: "3000", placeholder: "Tell me about the role or project…" })),
        h("div", { class: "trap", "aria-hidden": "true" }, trap1, trap2),
        h("div", { class: "form-row" }, send, status)));

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      status.className = "form-status";
      var name = form.name.value.trim(), email = form.email.value.trim(), message = form.message.value.trim();
      if (trap1.value || trap2.value) { status.textContent = "Thanks! Your message was sent."; return; } // silently drop bots
      if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        status.className = "form-status err";
        status.textContent = "Please fill in your name, a valid email and a message.";
        return;
      }
      var subject = form.subject.value.trim() || F.subject || "New message from your portfolio";
      var body = { name: name, email: email, message: message, subject: subject };
      if (F.accessKey) body.access_key = F.accessKey;
      send.disabled = true; status.textContent = "Sending…";
      fetch(F.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(body),
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (d) {
          if (r.ok && d.success !== false) {
            form.reset(); status.className = "form-status ok";
            status.textContent = "Thanks! Your message was sent. I'll reply to " + email + ".";
          } else { throw new Error(d.message || "Request failed"); }
        });
      }).catch(function () {
        status.className = "form-status err";
        status.textContent = "Could not send. Please email me directly at " + P.email + ".";
      }).then(function () { send.disabled = false; });
    });
    return form;
  }
  function contact() {
    var C = S.contact;
    return section("contact", "05", "Contact",
      h("div", { class: "contact" },
        h("div", { class: "contact-info" },
          h("p", { class: "big" }, C.heading),
          h("p", null, C.text),
          h("div", { class: "cta" },
            h("a", { class: "btn primary", href: "mailto:" + P.email + "?subject=" + encodeURIComponent("Opportunity for Chirag") }, "Email me"),
            h("a", { class: "btn", href: P.resume, download: "" }, "Download resume")),
          h("dl", { class: "contact-rows" },
            h("div", null, h("dt", null, "email"), h("dd", null, h("a", { href: "mailto:" + P.email }, P.email))),
            h("div", null, h("dt", null, "linkedin"), h("dd", null, ext(P.linkedin, "chirag-s-1784ab202"))),
            h("div", null, h("dt", null, "github"), h("dd", null, ext(P.github, "chirag0101"))),
            h("div", null, h("dt", null, "location"), h("dd", null, P.location)))),
        contactForm()));
  }

  var main = document.getElementById("main");
  main.textContent = "";
  [hero(), experience(), projects(), skills(), education(), contact()].forEach(function (n) { main.appendChild(n); });
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  /* ---------- Theme toggle ---------- */
  var themeBtn = document.getElementById("theme-toggle");
  function isDark() { return document.documentElement.dataset.theme === "dark"; }
  function syncTheme() { themeBtn.setAttribute("aria-label", isDark() ? "Switch to light mode" : "Switch to dark mode"); }
  function toggleTheme() {
    var next = isDark() ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
    syncTheme();
  }
  themeBtn.addEventListener("click", toggleTheme);
  syncTheme();

  /* ---------- Command palette (Ctrl/Cmd+K or "/") ---------- */
  var actions = [
    ["Go to Experience", "section", function () { go("experience"); }],
    ["Go to Projects", "section", function () { go("projects"); }],
    ["Go to Skills", "section", function () { go("skills"); }],
    ["Go to Education", "section", function () { go("education"); }],
    ["Go to Contact", "section", function () { go("contact"); }],
    ["Download resume", "file", function () { var a = h("a", { href: P.resume, download: "" }); document.body.appendChild(a); a.click(); a.remove(); }],
    ["Send email", "mailto", function () { location.href = "mailto:" + P.email; }],
    ["Open GitHub", "link", function () { window.open(P.github, "_blank", "noopener"); }],
    ["Open LinkedIn", "link", function () { window.open(P.linkedin, "_blank", "noopener"); }],
    ["Toggle light / dark theme", "theme", toggleTheme],
  ];
  function go(id) {
    var el = document.getElementById(id);
    if (el) { el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); history.replaceState(null, "", "#" + id); }
  }

  var dlg = h("dialog", { class: "palette", "aria-label": "Command palette" });
  var input = h("input", { type: "text", class: "pal-input", placeholder: "Type a command…", role: "combobox", "aria-expanded": "true", "aria-controls": "pal-list", "aria-autocomplete": "list", autocomplete: "off", spellcheck: "false" });
  var list = h("ul", { class: "pal-list", id: "pal-list", role: "listbox", "aria-label": "Commands" });
  dlg.appendChild(h("div", { class: "pal-box" }, input, list, h("p", { class: "pal-hint", "aria-hidden": "true" }, "↑↓ navigate · Enter run · Esc close")));
  document.body.appendChild(dlg);

  var shown = [], idx = 0;
  function renderList() {
    var q = input.value.trim().toLowerCase();
    shown = actions.filter(function (a) { return !q || (a[0] + " " + a[1]).toLowerCase().indexOf(q) !== -1; });
    if (idx >= shown.length) idx = 0;
    list.textContent = "";
    shown.forEach(function (a, i) {
      var li = h("li", { role: "option", id: "pal-" + i, "aria-selected": i === idx ? "true" : "false" }, h("span", null, a[0]), h("span", { class: "kind" }, a[1]));
      li.addEventListener("click", function () { run(i); });
      list.appendChild(li);
    });
    if (!shown.length) list.appendChild(h("li", { class: "empty" }, "No matching command"));
    input.setAttribute("aria-activedescendant", shown.length ? "pal-" + idx : "");
  }
  function run(i) { var a = shown[i]; if (!a) return; dlg.close(); a[2](); }
  function openPalette() {
    if (dlg.open) return;
    input.value = ""; idx = 0; renderList();
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    input.focus();
  }
  input.addEventListener("input", function () { idx = 0; renderList(); });
  input.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") { e.preventDefault(); idx = (idx + 1) % Math.max(shown.length, 1); renderList(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); idx = (idx - 1 + shown.length) % Math.max(shown.length, 1); renderList(); }
    else if (e.key === "Enter") { e.preventDefault(); run(idx); }
  });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  document.addEventListener("keydown", function (e) {
    var typing = /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || "");
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openPalette(); }
    else if (e.key === "/" && !typing && !dlg.open) { e.preventDefault(); openPalette(); }
  });
  var palBtn = document.getElementById("palette-btn");
  if (palBtn) palBtn.addEventListener("click", openPalette);

  /* ---------- Active nav link + reveal ---------- */
  if ("IntersectionObserver" in window) {
    var links = {};
    document.querySelectorAll(".nav a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && links[en.target.id]) {
          Object.keys(links).forEach(function (k) { links[k].removeAttribute("aria-current"); });
          links[en.target.id].setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { io.observe(s); });

    if (!reduce) {
      var rv = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); rv.unobserve(en.target); } });
      }, { threshold: 0.08 });
      document.querySelectorAll(".card, .skill-group").forEach(function (el) { el.classList.add("reveal"); rv.observe(el); });
    }
  }
})();
