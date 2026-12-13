/*
  Builds the lists on the page from window.SITE (js/data.js).
  You should not need to edit this file to add work or quotes.
*/
(function () {
  "use strict";
  var SITE = window.SITE;
  var ICONS = window.ICONS || {};
  if (!SITE) return;

  /* Tiny helper: el("a", {href: "..."}, "text", childNode) */
  function el(tag, attrs) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false || v === "") return;
      if (k === "class") node.className = v;
      else if (k === "html") node.innerHTML = v;
      else node.setAttribute(k, v === true ? "" : v);
    });
    Array.prototype.slice.call(arguments, 2).forEach(function add(child) {
      if (child === null || child === undefined || child === false) return;
      if (Array.isArray(child)) return child.forEach(add);
      node.append(child.nodeType ? child : document.createTextNode(child));
    });
    return node;
  }

  function icon(name) {
    return el("span", { class: "ico", "aria-hidden": "true", html: ICONS[name] || "" });
  }

  function mount(id, nodes) {
    var target = document.getElementById(id);
    if (target) target.replaceChildren.apply(target, [].concat(nodes).flat(Infinity).filter(Boolean));
  }

  /* ---- recent work: big screenshot, one line, links ---- */

  var LINK_TYPES = [
    ["live", "See it live", "external"],
    ["video", "Watch the demo", "external"]
  ];

  function links(item) {
    var l = item.links || {};
    var made = LINK_TYPES.filter(function (t) { return l[t[0]]; }).map(function (t) {
      return el("a", { href: l[t[0]], target: "_blank", rel: "noopener" }, t[1]);
    });
    return made.length ? el("p", { class: "links" }, made) : null;
  }

  mount("work-list", (SITE.work || []).map(function (w) {
    return el("article", { class: "job" },
      el("img", { class: "shot", src: w.image, alt: w.alt || "", loading: "lazy" }),
      el("p", { class: "kind" }, w.kind),
      el("h3", {}, w.title),
      el("p", { class: "summary" }, w.summary),
      links(w)
    );
  }));

  /* ---- quotes ---- */

  mount("quotes-list", (SITE.testimonials || []).map(function (t) {
    return el("blockquote", {}, el("p", {}, "\u201C" + t.quote + "\u201D"), el("footer", {}, el("strong", {}, t.by), t.about ? ", " + t.about : ""));
  }));

  /* ---- contact logos (icon only, label for screen readers and tooltip) ---- */

  mount("contact-links", SITE.contacts.map(function (c) {
    var external = c.href.indexOf("http") === 0;
    return el("li", {}, el("a", {
      class: "logo-btn brand-" + c.id, href: c.href, "aria-label": c.label, title: c.label,
      target: external ? "_blank" : null, rel: external ? "noopener" : null
    }, icon(c.id)));
  }));
})();
