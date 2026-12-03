(function () {
  "use strict";
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  var ICON_PREV = '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M13 8H3M7.5 3.5 3 8l4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="square"/></svg>';
  var ICON_NEXT = '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3 8h10M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="square"/></svg>';

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function bi(v) {
    if (v && typeof v === "object") {
      return '<span data-l="ru">' + esc(v.ru) + '</span><span data-l="en">' + esc(v.en || v.ru) + "</span>";
    }
    return esc(v);
  }
  function plain(v) { return v && typeof v === "object" ? (v.en || v.ru || "") : String(v || ""); }
  function pad(n) { return n < 10 ? "0" + n : String(n); }

  /* tags come from meta, split by "·" */
  function tagList(str, lang) {
    var items = String(str || "").split("·").map(function (t) { return t.trim(); }).filter(Boolean);
    if (!items.length) return "";
    return '<ul class="tags"' + (lang ? ' data-l="' + lang + '"' : "") + ">" +
      items.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>";
  }
  function tags(meta) {
    if (meta && typeof meta === "object") return tagList(meta.ru, "ru") + tagList(meta.en || meta.ru, "en");
    return tagList(meta, "");
  }

  function slides(p) {
    var out = [];
    if (p.images && p.images.length) {
      p.images.forEach(function (im) {
        var o = typeof im === "string" ? { src: im } : im;
        var dim = o.w && o.h ? ' width="' + o.w + '" height="' + o.h + '"' : "";
        var ar = o.w && o.h ? ' style="aspect-ratio:' + o.w + "/" + o.h + '"' : "";
        var alt = (o.ref ? "Reference: " : "") + (o.alt || plain(p.title));
        out.push('<figure class="slide' + (o.ref ? " ref" : "") + '"' + (o.ref ? ' data-ref="1"' : "") + ">" +
          (o.ref ? '<figcaption class="rlabel">' + bi({ ru: "Референс", en: "Reference" }) + "</figcaption>" : "") +
          '<div class="shot"' + ar + '><img src="' + esc(o.src) + '" alt="' + esc(alt) + '"' + dim + ' loading="lazy" decoding="async" draggable="false"></div></figure>');
      });
    } else {
      var n = p.slots || 3;
      for (var i = 1; i <= n; i++) {
        out.push('<figure class="slide"><div class="shot ph" style="aspect-ratio:3/4" data-n="(' + pad(i) + ')"></div></figure>');
      }
    }
    return out.join("");
  }
  function caseHtml(p, i) {
    var done = "";
    if (p.done && p.done.length) {
      done = '<ul class="done">' + p.done.map(function (d) { return "<li>" + bi(d) + "</li>"; }).join("") + "</ul>";
    }
    return '<article class="case" id="case-' + esc(p.id) + '"><div class="wrap">' +
      '<div class="case-top"><span class="idx">(' + pad(i + 1) + ")</span>" + tags(p.meta) + "</div>" +
      '<div class="case-head">' +
        '<h2 class="case-title">' + bi(p.title) + "</h2>" +
        '<div class="case-body"><p class="ctx">' + bi(p.description) + "</p>" + done + "</div>" +
      "</div>" +
      '<div class="gallery shape-' + esc(p.shape || "p") + '" data-gallery>' +
        '<div class="gal-bar"><span class="cnt" aria-hidden="true"></span></div>' +
        '<div class="stage">' +
          '<div class="track" tabindex="0">' + slides(p) + "</div>" +
          '<button class="nav prev" type="button">' + ICON_PREV + '<span class="sr">' + bi({ ru: "Назад", en: "Previous" }) + "</span></button>" +
          '<button class="nav next" type="button">' + ICON_NEXT + '<span class="sr">' + bi({ ru: "Вперёд", en: "Next" }) + "</span></button>" +
        "</div>" +
      "</div>" +
    "</div></article>";
  }
  var host = document.getElementById("cases");
  if (host) host.innerHTML = (window.PROJECTS || []).map(caseHtml).join("");

  /* language */
  var langBtns = Array.prototype.slice.call(document.querySelectorAll(".lang button"));
  function applyLang(l) {
    root.setAttribute("data-lang", l);
    root.setAttribute("lang", l);
    langBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === l)); });
  }
  applyLang(root.getAttribute("data-lang") === "en" ? "en" : "ru");
  langBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      var l = b.getAttribute("data-lang");
      applyLang(l);
      try { localStorage.setItem("aa-lang", l); } catch (e) {}
    });
  });

  /* galleries */
  Array.prototype.forEach.call(document.querySelectorAll("[data-gallery]"), function (g) {
    var track = g.querySelector(".track");
    var prev = g.querySelector(".prev");
    var next = g.querySelector(".next");
    var cnt = g.querySelector(".cnt");
    var slides = Array.prototype.slice.call(track.children);
    var results = slides.filter(function (s) { return !s.hasAttribute("data-ref"); });
    var raf = 0;
    function update() {
      var max = track.scrollWidth - track.clientWidth;
      g.setAttribute("data-static", max <= 2 ? "1" : "0");
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max - 2;
      var L = track.scrollLeft, R = L + track.clientWidth, first = 0, last = 0;
      results.forEach(function (s, i) {
        var c = s.offsetLeft + s.offsetWidth / 2;
        if (c >= L && c <= R) { if (!first) first = i + 1; last = i + 1; }
      });
      if (!first) { first = last = 1; }
      cnt.textContent = (first === last ? pad(first) : pad(first) + "–" + pad(last)) + " / " + pad(results.length);
    }
    function go(dir) {
      var L = track.scrollLeft, t = null, i;
      if (dir > 0) {
        for (i = 0; i < slides.length; i++) { if (slides[i].offsetLeft > L + 4) { t = slides[i]; break; } }
      } else {
        for (i = slides.length - 1; i >= 0; i--) { if (slides[i].offsetLeft < L - 4) { t = slides[i]; break; } }
      }
      if (t) track.scrollTo({ left: t.offsetLeft, behavior: reduce.matches ? "auto" : "smooth" });
    }
    prev.addEventListener("click", function () { go(-1); });
    next.addEventListener("click", function () { go(1); });
    track.addEventListener("scroll", function () {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    }, { passive: true });
    window.addEventListener("resize", update);
    update();
  });
})();
