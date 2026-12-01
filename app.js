(function () {
  "use strict";
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  var ICON_PREV = '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICON_NEXT = '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  /* {ru, en} -> two spans, shown by the active language */
  function bi(v) {
    if (v && typeof v === "object") {
      return '<span data-l="ru">' + esc(v.ru) + '</span><span data-l="en">' + esc(v.en || v.ru) + "</span>";
    }
    return esc(v);
  }
  function plain(v) {
    return v && typeof v === "object" ? (v.en || v.ru || "") : String(v || "");
  }
  function pad(n) { return n < 10 ? "0" + n : String(n); }

  /* ---- render cases from projects.js ---- */
  function slides(p) {
    var out = [];
    if (p.images && p.images.length) {
      p.images.forEach(function (im) {
        var o = typeof im === "string" ? { src: im } : im;
        out.push('<figure class="slide"><div class="shot"><img src="' + esc(o.src) + '" alt="' + esc(o.alt || plain(p.title)) + '" loading="lazy" decoding="async" draggable="false"></div></figure>');
      });
    } else {
      var n = p.slots || 3;
      for (var i = 1; i <= n; i++) {
        out.push('<figure class="slide"><div class="shot ph" data-n="' + pad(i) + '"></div></figure>');
      }
    }
    return out.join("");
  }
  function caseHtml(p) {
    var done = "";
    if (p.done && p.done.length) {
      done = '<ul class="done">' + p.done.map(function (d) { return "<li>" + bi(d) + "</li>"; }).join("") + "</ul>";
    }
    return '<article class="case" id="case-' + esc(p.id) + '"><div class="wrap">' +
      '<div class="case-head">' +
        '<div class="case-title"><p class="cap">' + bi(p.meta) + "</p><h2>" + bi(p.title) + "</h2></div>" +
        '<div class="case-body"><p class="ctx">' + bi(p.description) + "</p>" + done + "</div>" +
      "</div>" +
      '<div class="gallery" data-gallery>' +
        '<div class="track" tabindex="0">' + slides(p) + "</div>" +
        '<button class="nav prev" type="button">' + ICON_PREV + '<span class="sr">' + bi({ ru: "Назад", en: "Previous" }) + "</span></button>" +
        '<button class="nav next" type="button">' + ICON_NEXT + '<span class="sr">' + bi({ ru: "Вперёд", en: "Next" }) + "</span></button>" +
      "</div>" +
    "</div></article>";
  }
  var host = document.getElementById("cases");
  if (host) host.innerHTML = (window.PROJECTS || []).map(caseHtml).join("");

  /* ---- language ---- */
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

  /* ---- galleries ---- */
  Array.prototype.forEach.call(document.querySelectorAll("[data-gallery]"), function (g) {
    var track = g.querySelector(".track");
    var prev = g.querySelector(".prev");
    var next = g.querySelector(".next");
    var raf = 0;
    function step() {
      var s = track.children;
      return s.length > 1 ? s[1].offsetLeft - s[0].offsetLeft : track.clientWidth;
    }
    function update() {
      var max = track.scrollWidth - track.clientWidth;
      g.setAttribute("data-static", max <= 2 ? "1" : "0");
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max - 2;
    }
    function go(dir) {
      track.scrollBy({ left: dir * step(), behavior: reduce.matches ? "auto" : "smooth" });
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
