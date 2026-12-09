/*
  Builds the lists on the page from window.SITE (js/data.js).
  You should not need to edit this file to add projects, quotes or skills.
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

  /* ---- pieces shared by projects and websites ---- */

  var LINK_TYPES = [
    ["live", "Live site", "external"],
    ["github", "Code on GitHub", "github"],
    ["linkedin", "LinkedIn page", "linkedin"],
    ["video", "Watch demo", "external"]
  ];

  function links(item) {
    var l = item.links || {};
    var made = LINK_TYPES.filter(function (t) { return l[t[0]]; }).map(function (t) {
      return el("a", { href: l[t[0]], target: "_blank", rel: "noopener" }, icon(t[2]), t[1]);
    });
    return made.length ? el("p", { class: "links" }, made) : null;
  }

  function stack(item) {
    return item.stack && item.stack.length
      ? el("p", { class: "built" }, "Built with " + item.stack.join(", ") + ".")
      : null;
  }

  function media(m) {
    if (!m) return null;
    if (m.video) {
      return el("video", {
        class: "video" + (m.portrait ? " portrait" : ""),
        controls: true, preload: "metadata", poster: m.poster, src: m.video, "aria-label": m.alt
      });
    }
    if (m.image) {
      return el("img", { class: "shot", src: m.image, alt: m.alt || "", loading: "lazy" });
    }
    return null;
  }

  function text(item) {
    return el("div", { class: "text" }, el("h3", {}, item.title), el("p", {}, item.summary), stack(item), links(item));
  }

  /* ---- projects: large rows when there is media, compact list otherwise ---- */

  var projects = SITE.projects.filter(function (p) { return p.type === "project"; });
  var withMedia = projects.filter(function (p) { return p.media; });
  var plain = projects.filter(function (p) { return !p.media; });

  mount("projects-list", [
    withMedia.map(function (p) {
      return el("article", { class: "feature" + (p.media.portrait ? " is-portrait" : "") }, media(p.media), text(p));
    }),
    plain.length ? el("div", { class: "mini-grid" }, plain.map(function (p) {
      return el("article", { class: "mini" }, text(p));
    })) : null
  ]);

  /* ---- websites: a gallery ---- */

  mount("websites-list", SITE.projects.filter(function (p) { return p.type === "website"; }).map(function (p) {
    return el("article", { class: "site" }, media(p.media), text(p));
  }));

  /* ---- quotes ---- */

  mount("quotes-list", SITE.testimonials.map(function (t) {
    return el("blockquote", {}, el("p", {}, t.quote), el("footer", {}, el("strong", {}, t.by), " " + (t.about || "")));
  }));

  /* ---- skills ---- */

  mount("skills-list", SITE.skills.map(function (s) {
    return [el("dt", {}, s.label), el("dd", {}, s.items.join(", "))];
  }).reduce(function (a, b) { return a.concat(b); }, []));

  /* ---- contact logos (icon only, label for screen readers and tooltip) ---- */

  mount("contact-links", SITE.contacts.map(function (c) {
    var external = c.href.indexOf("http") === 0;
    return el("li", {}, el("a", {
      class: "logo-btn", href: c.href, "aria-label": c.label, title: c.label,
      target: external ? "_blank" : null, rel: external ? "noopener" : null
    }, icon(c.id)));
  }));
})();
