/* ============================================================
   TAREK HOSSAM — PORTFOLIO v3 — APP
   Everything on the page is rendered from content.js
   ============================================================ */
(function () {
  "use strict";

  var S = window.SITE;
  var IMGS = Object.assign({}, window.IMGS_1 || {}, window.IMGS_2 || {}, window.IMGS_3 || {});

  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(pointer: fine)").matches;
  var lang = localStorage.getItem("th_lang") === "ar" ? "ar" : "en";

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  function L(o) {
    if (o == null) return "";
    if (typeof o === "string" || typeof o === "number") return String(o);
    if (Array.isArray(o)) return o;
    return o[lang] != null ? o[lang] : (o.en != null ? o.en : "");
  }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function words(text, cls) {
    return String(text).split(" ").map(function (w, i) {
      return '<span class="' + (cls || "w") + '" style="--d:' + (i * 55) + 'ms"><i>' + esc(w) + "</i></span>";
    }).join(" ");
  }

  /* ---------------- language ---------------- */
  function applyLang(next) {
    lang = next;
    localStorage.setItem("th_lang", lang);
    root.lang = lang === "ar" ? "ar" : "en";
    root.dir = lang === "ar" ? "rtl" : "ltr";
    $("#langBtn").textContent = L(S.langLabel);
    render();
    requestAnimationFrame(function () { measureWork(); });
  }

  /* ---------------- render ---------------- */
  function render() {
    var b = S.brand;
    $("#brandName").textContent = L(b.name);
    $("#introPlace").textContent = L(S.intro.place);
    $("#introFoot").textContent = L(S.intro.foot);
    $("#introFoot2").textContent = L(S.intro.foot2);

    $("#navLinks").innerHTML = S.nav.map(function (n) {
      return '<a href="' + n.href + '">' + esc(L(n.label)) + "</a>";
    }).join("");
    $("#navCta").textContent = L(S.navCta);

    // hero
    $("#heroPlace").textContent = L(S.hero.place);
    $("#heroStatus").textContent = L(S.hero.status);
    $("#heroTitle").innerHTML = S.hero.lines.map(function (line, i) {
      return '<span class="hl"><i class="hl-in" style="--d:' + (i * 110) + 'ms">' + esc(L(line)) + "</i></span>";
    }).join("");
    $("#heroLead").textContent = L(S.hero.lead);
    $("#heroCta").innerHTML =
      '<a class="btn btn-solid mag" href="#work">' + esc(L(S.hero.btn1)) + "</a>" +
      '<a class="btn btn-line mag" href="#services">' + esc(L(S.hero.btn2)) + "</a>";
    $("#portraitCap").textContent = L(S.hero.portraitCap);
    $("#heroFoot").textContent = L(S.hero.foot);
    $("#cueText").textContent = L(S.hero.cue);

    // tools
    $("#toolsEyebrow").textContent = L(S.tools.eyebrow);
    $("#toolsNote").textContent = L(S.tools.note);
    var chip = function (t) {
      return '<span class="chip"><i class="lg" data-logo="' + t.logo + '"></i><span>' + esc(t.name) + "</span></span>";
    };
    var row = S.tools.items.map(chip).join("");
    $("#toolTrackA").innerHTML = row + row;
    $("#toolTrackB").innerHTML = S.tools.items.slice().reverse().map(chip).join("") +
      S.tools.items.slice().reverse().map(chip).join("");

    // work
    $("#workEyebrow").textContent = L(S.work.eyebrow);
    $("#workTitle").setAttribute("data-reveal","head"); $("#workTitle").innerHTML = words(L(S.work.title), "w");
    $("#workHint").textContent = L(S.work.hint);
    $("#workDrag").textContent = L(S.work.drag);
    $("#workTotal").textContent = String(S.work.items.length).padStart(2, "0");
    $("#workTrack").innerHTML = S.work.items.map(function (it, i) {
      return '<article class="card card--' + it.shape + '">' +
        '<a class="card-media" href="' + it.link + '" target="_blank" rel="noopener" aria-label="' + esc(L(it.name)) + '">' +
          '<img src="' + (IMGS[it.img] || it.img) + '" alt="' + esc(L(it.name)) + ' — ' + esc(L(it.meta)) + '" loading="' + (i > 1 ? "lazy" : "eager") + '" decoding="async">' +
          '<span class="card-shade"></span>' +
          '<span class="card-open">' + esc(L(S.work.linkLabel)) + " ↗</span>" +
        "</a>" +
        '<div class="card-body">' +
          '<div class="card-top"><span class="mono card-n">' + it.n + '</span><span class="mono card-meta">' + esc(L(it.meta)) + "</span></div>" +
          "<h3>" + esc(L(it.name)) + "</h3>" +
          "<p>" + esc(L(it.blurb)) + "</p>" +
          '<ul class="tags">' + L(it.tags).map(function (tg) { return "<li>" + esc(tg) + "</li>"; }).join("") + "</ul>" +
          (it.note ? '<p class="card-note mono">' + esc(L(it.note)) + "</p>" : "") +
        "</div></article>";
    }).join("");

    // studio
    $("#studioEyebrow").textContent = L(S.studio.eyebrow);
    $("#studioTitle").setAttribute("data-reveal","head"); $("#studioTitle").innerHTML = words(L(S.studio.title), "w");
    $("#studioP1").textContent = L(S.studio.p1);
    $("#studioP2").textContent = L(S.studio.p2);
    $("#studioList").innerHTML = L(S.studio.list).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("");
    $("#stats").innerHTML = S.studio.stats.map(function (s) {
      return '<div class="stat"><span class="stat-n">' + esc(s.n) + '<i>' + esc(L(s.unit)) + "</i></span>" +
        '<span class="stat-l">' + esc(L(s.label)) + "</span></div>";
    }).join("");

    // services
    $("#svcEyebrow").textContent = L(S.services.eyebrow);
    $("#svcTitle").setAttribute("data-reveal","head"); $("#svcTitle").innerHTML = words(L(S.services.title), "w");
    $("#svcNote").textContent = L(S.services.note);
    $("#svcExcl").textContent = L(S.services.excl);
    $("#svcGrid").innerHTML = S.services.items.map(function (s) {
      return '<div class="svc' + (s.feat ? " svc--feat" : "") + '">' +
        (s.feat ? '<span class="svc-badge mono">' + esc(lang === "ar" ? "الأكثر طلبًا" : "Most asked for") + "</span>" : "") +
        "<h3>" + esc(L(s.t)) + "</h3>" +
        "<p>" + esc(L(s.d)) + "</p>" +
        '<div class="svc-foot"><span class="svc-price">' + esc(L(s.price)) + "<i>" + esc(L(s.cur)) + "</i></span>" +
        '<span class="mono svc-time">' + esc(L(s.time)) + "</span></div></div>";
    }).join("");

    // process
    $("#procEyebrow").textContent = L(S.process.eyebrow);
    $("#procTitle").setAttribute("data-reveal","head"); $("#procTitle").innerHTML = words(L(S.process.title), "w");
    $("#steps").innerHTML = S.process.steps.map(function (s) {
      return '<li class="step"><span class="mono step-n">' + s.n + "</span>" +
        '<div><h3>' + esc(L(s.t)) + "</h3><p>" + esc(L(s.d)) + "</p></div></li>";
    }).join("");

    // contact
    $("#ctaEyebrow").textContent = L(S.contact.eyebrow);
    $("#ctaTitle").setAttribute("data-reveal","head"); $("#ctaTitle").innerHTML = words(L(S.contact.title), "w");
    $("#ctaSub").textContent = L(S.contact.sub);
    $("#ctaBtns").innerHTML =
      '<a class="btn btn-solid mag" href="' + S.links.whatsapp + '" target="_blank" rel="noopener">' + esc(L(S.contact.btn1)) + " ↗</a>" +
      '<a class="btn btn-line mag" href="' + S.links.email + '">' + esc(L(S.contact.btn2)) + "</a>";
   TAREK HOSSAM — PORTFOLIO v3 — APP
   Everything on the page is rendered from content.js
   ============================================================ */
(function () {
  "use strict";

  var S = window.SITE;
  var IMGS = Object.assign({}, window.IMGS_1 || {}, window.IMGS_2 || {}, window.IMGS_3 || {});

  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(pointer: fine)").matches;
  var lang = localStorage.getItem("th_lang") === "ar" ? "ar" : "en";

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  function L(o) {
    if (o == null) return "";
    if (typeof o === "string" || typeof o === "number") return String(o);
    if (Array.isArray(o)) return o;
    return o[lang] != null ? o[lang] : (o.en != null ? o.en : "");
  }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function words(text, cls) {
    return String(text).split(" ").map(function (w, i) {
      return '<span class="' + (cls || "w") + '" style="--d:' + (i * 55) + 'ms"><i>' + esc(w) + "</i></span>";
    }).join(" ");
  }

  /* ---------------- language ---------------- */
  function applyLang(next) {
    lang = next;
    localStorage.setItem("th_lang", lang);
    root.lang = lang === "ar" ? "ar" : "en";
    root.dir = lang === "ar" ? "rtl" : "ltr";
    $("#langBtn").textContent = L(S.langLabel);
    render();
    requestAnimationFrame(function () { measureWork(); });
  }

  /* ---------------- render ---------------- */
  function render() {
    var b = S.brand;
    $("#brandName").textContent = L(b.name);
    $("#introPlace").textContent = L(S.intro.place);
    $("#introFoot").textContent = L(S.intro.foot);
    $("#introFoot2").textContent = L(S.intro.foot2);

    $("#navLinks").innerHTML = S.nav.map(function (n) {
      return '<a href="' + n.href + '">' + esc(L(n.label)) + "</a>";
    }).join("");
    $("#navCta").textContent = L(S.navCta);

    // hero
    $("#heroPlace").textContent = L(S.hero.place);
    $("#heroStatus").textContent = L(S.hero.status);
    $("#heroTitle").innerHTML = S.hero.lines.map(function (line, i) {
      return '<span class="hl"><i class="hl-in" style="--d:' + (i * 110) + 'ms">' + esc(L(line)) + "</i></span>";
    }).join("");
    $("#heroLead").textContent = L(S.hero.lead);
    $("#heroCta").innerHTML =
      '<a class="btn btn-solid mag" href="#work">' + esc(L(S.hero.btn1)) + "</a>" +
      '<a class="btn btn-line mag" href="#services">' + esc(L(S.hero.btn2)) + "</a>";
    $("#portraitCap").textContent = L(S.hero.portraitCap);
    $("#heroFoot").textContent = L(S.hero.foot);
    $("#cueText").textContent = L(S.hero.cue);

    // tools
    $("#toolsEyebrow").textContent = L(S.tools.eyebrow);
    $("#toolsNote").textContent = L(S.tools.note);
    var chip = function (t) {
      return '<span class="chip"><i class="lg" data-logo="' + t.logo + '"></i><span>' + esc(t.name) + "</span></span>";
    };
    var row = S.tools.items.map(chip).join("");
    $("#toolTrackA").innerHTML = row + row;
    $("#toolTrackB").innerHTML = S.tools.items.slice().reverse().map(chip).join("") +
      S.tools.items.slice().reverse().map(chip).join("");

    // work
    $("#workEyebrow").textContent = L(S.work.eyebrow);
    $("#workTitle").setAttribute("data-reveal","head"); $("#workTitle").innerHTML = words(L(S.work.title), "w");
    $("#workHint").textContent = L(S.work.hint);
    $("#workDrag").textContent = L(S.work.drag);
    $("#workTotal").textContent = String(S.work.items.length).padStart(2, "0");
    $("#workTrack").innerHTML = S.work.items.map(function (it, i) {
      return '<article class="card card--' + it.shape + '">' +
        '<a class="card-media" href="' + it.link + '" target="_blank" rel="noopener" aria-label="' + esc(L(it.name)) + '">' +
          '<img src="' + (IMGS[it.img] || it.img) + '" alt="' + esc(L(it.name)) + ' — ' + esc(L(it.meta)) + '" loading="' + (i > 1 ? "lazy" : "eager") + '" decoding="async">' +
          '<span class="card-shade"></span>' +
          '<span class="card-open">' + esc(L(S.work.linkLabel)) + " ↗</span>" +
        "</a>" +
        '<div class="card-body">' +
          '<div class="card-top"><span class="mono card-n">' + it.n + '</span><span class="mono card-meta">' + esc(L(it.meta)) + "</span></div>" +
          "<h3>" + esc(L(it.name)) + "</h3>" +
          "<p>" + esc(L(it.blurb)) + "</p>" +
          '<ul class="tags">' + L(it.tags).map(function (tg) { return "<li>" + esc(tg) + "</li>"; }).join("") + "</ul>" +
          (it.note ? '<p class="card-note mono">' + esc(L(it.note)) + "</p>" : "") +
        "</div></article>";
    }).join("");

    // studio
    $("#studioEyebrow").textContent = L(S.studio.eyebrow);
    $("#studioTitle").setAttribute("data-reveal","head"); $("#studioTitle").innerHTML = words(L(S.studio.title), "w");
    $("#studioP1").textContent = L(S.studio.p1);
    $("#studioP2").textContent = L(S.studio.p2);
    $("#studioList").innerHTML = L(S.studio.list).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("");
    $("#stats").innerHTML = S.studio.stats.map(function (s) {
      return '<div class="stat"><span class="stat-n">' + esc(s.n) + '<i>' + esc(L(s.unit)) + "</i></span>" +
        '<span class="stat-l">' + esc(L(s.label)) + "</span></div>";
    }).join("");

    // services
    $("#svcEyebrow").textContent = L(S.services.eyebrow);
    $("#svcTitle").setAttribute("data-reveal","head"); $("#svcTitle").innerHTML = words(L(S.services.title), "w");
    $("#svcNote").textContent = L(S.services.note);
    $("#svcExcl").textContent = L(S.services.excl);
    $("#svcGrid").innerHTML = S.services.items.map(function (s) {
      return '<div class="svc' + (s.feat ? " svc--feat" : "") + '">' +
        (s.feat ? '<span class="svc-badge mono">' + esc(lang === "ar" ? "الأكثر طلبًا" : "Most asked for") + "</span>" : "") +
        "<h3>" + esc(L(s.t)) + "</h3>" +
        "<p>" + esc(L(s.d)) + "</p>" +
        '<div class="svc-foot"><span class="svc-price">' + esc(L(s.price)) + "<i>" + esc(L(s.cur)) + "</i></span>" +
        '<span class="mono svc-time">' + esc(L(s.time)) + "</span></div></div>";
    }).join("");

    // process
    $("#procEyebrow").textContent = L(S.process.eyebrow);
    $("#procTitle").setAttribute("data-reveal","head"); $("#procTitle").innerHTML = words(L(S.process.title), "w");
    $("#steps").innerHTML = S.process.steps.map(function (s) {
      return '<li class="step"><span class="mono step-n">' + s.n + "</span>" +
        '<div><h3>' + esc(L(s.t)) + "</h3><p>" + esc(L(s.d)) + "</p></div></li>";
    }).join("");

    // contact
    $("#ctaEyebrow").textContent = L(S.contact.eyebrow);
    $("#ctaTitle").setAttribute("data-reveal","head"); $("#ctaTitle").innerHTML = words(L(S.contact.title), "w");
    $("#ctaSub").textContent = L(S.contact.sub);
    $("#ctaBtns").innerHTML =
      '<a class="btn btn-solid mag" href="' + S.links.whatsapp + '" target="_blank" rel="noopener">' + esc(L(S.contact.btn1)) + " ↗</a>" +
      '<a class="btn btn-line mag" href="' + S.links.email + '">' + esc(L(S.contact.btn2)) + "</a>";
    $("#contactCards").innerHTML = S.contact.cards.map(function (c) {
      return '<a class="ccard" href="' + c.href + '"' + (c.href.indexOf("http") === 0 ? ' target="_blank" rel="noopener"' : "") + ">" +
        '<span class="mono ccard-l">' + esc(L(c.label)) + "</span>" +
        '<span class="ccard-v">' + esc(L(c.value)) + "</span></a>";
    }).join("");
    $("#qrTitle").textContent = L(S.contact.qrTitle);
    $("#qrRow").innerHTML = S.contact.qr.map(function (q) {
      return '<figure class="qr"><img src="' + q.img + '" alt="' + esc(L(q.caption)) + '" loading="lazy" decoding="async">' +
        "<figcaption>" + esc(L(q.caption)) + "</figcaption></figure>";
    }).join("");

    // footer
    $("#footTag").textContent = L(S.footer.tag);
    $("#footPlace").textContent = L(S.footer.place);
    $("#footRights").textContent = L(S.footer.rights);
    paintLogos();
    observe();
  }

  /* ---------------- tool logos (one sprite) ---------------- */
  var LOGO_ORDER = ["openai", "anthropic", "gemini", "lovable", "manus", "github", "vercel", "netlify", "supabase", "sheets"];
  function paintLogos() {
    $$(".lg").forEach(function (el) {
      var i = LOGO_ORDER.indexOf(el.getAttribute("data-logo"));
      el.style.setProperty("--i", i < 0 ? 0 : i);
    });
  }

  /* ---------------- reveal on scroll ---------------- */
  var io = null;
  function observe() {
    if (io) io.disconnect();
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    $$("[data-reveal]").forEach(function (el) { io.observe(el); });
  }

  /* ---------------- intro ---------------- */
  function runIntro() {
    var intro = $("#intro");
    var seen = sessionStorage.getItem("th_intro") === "1";
    if (seen || reduce) {
      intro.remove();
      document.body.classList.remove("is-loading");
      startHero();
      return;
    }
    sessionStorage.setItem("th_intro", "1");
    var count = $("#introCount");
    var bar = $("#introBar");
    var t0 = performance.now();
    var dur = 1500;
    function tick(now) {
      var p = Math.min(1, (now - t0) / dur);
      count.textContent = String(Math.round(p * 100)).padStart(2, "0");
      bar.style.transform = "scaleX(" + p + ")";
      if (p < 1) requestAnimationFrame(tick);
      else {
        setTimeout(function () {
          intro.classList.add("out");
          document.body.classList.remove("is-loading");
          startHero();
          setTimeout(function () { intro.remove(); }, 1100);
        }, 160);
      }
    }
    requestAnimationFrame(tick);
  }
  function startHero() {
    document.body.classList.add("hero-in");
  }

  /* ---------------- horizontal work ---------------- */
  var workSec, workSticky, track, viewport, bar, idxEl;
  var workTop = 0, workRange = 1, trackRange = 1;

  function measureWork() {
    workSec = $("#work"); track = $("#workTrack"); viewport = $(".work-viewport");
    if (!workSec || !track) return;
    var vw = window.innerWidth, vh = window.innerHeight;
    track.style.transform = "translate3d(0,0,0)";
    trackRange = Math.max(0, track.scrollWidth - vw);
    workSec.style.height = Math.round(vh + trackRange) + "px";
    workTop = workSec.getBoundingClientRect().top + window.pageYOffset;
    workRange = Math.max(1, workSec.offsetHeight - vh);
    onScroll();
  }

  function onScroll() {
    var y = window.pageYOffset;
    var p = Math.min(1, Math.max(0, (y - workTop) / workRange));
    if (track && !reduce) track.style.transform = "translate3d(" + (-p * trackRange).toFixed(1) + "px,0,0)";
    if (bar) bar.style.transform = "scaleX(" + p + ")";
    if (idxEl) {
      var n = S.work.items.length;
      var i = Math.min(n - 1, Math.floor(p * n + 0.35));
      idxEl.textContent = String(i + 1).padStart(2, "0");
    }
    // progress bar
    var doc = document.documentElement;
    var total = doc.scrollHeight - window.innerHeight;
    var barTop = $("#progress i");
    if (barTop) barTop.style.transform = "scaleX(" + (total > 0 ? y / total : 0) + ")";
    // parallax
    if (!reduce) {
      $$("[data-par]").forEach(function (el) {
        var r = el.getBoundingClientRect();
        var mid = r.top + r.height / 2 - window.innerHeight / 2;
        var amt = parseFloat(el.getAttribute("data-par"));
        el.style.transform = "translate3d(0," + (-mid * amt).toFixed(1) + "px,0)";
      });
    }
    // nav
    var nav = $("#nav");
    if (nav) nav.classList.toggle("solid", y > 30);
  }

  function dragWork() {
    if (!viewport) return;
    var down = false, startX = 0, startScroll = 0, moved = false;
    viewport.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      down = true; moved = false; startX = e.clientX; startScroll = window.pageYOffset;
      viewport.setPointerCapture(e.pointerId);
    });
    viewport.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      var k = dx / Math.max(1, trackRange);
      var y = startScroll - k * workRange * (root.dir === "rtl" ? -1 : 1);
      window.scrollTo(0, y);
    });
    viewport.addEventListener("pointerup", function () { down = false; });
    viewport.addEventListener("pointercancel", function () { down = false; });
    viewport.addEventListener("click", function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  }

  /* ---------------- cursor + magnetic ---------------- */
  function initPointer() {
    if (!fine || reduce) return;
    var cur = $("#cursor");
    var dot = $(".c-dot", cur), ring = $(".c-ring", cur);
    var x = window.innerWidth / 2, y = window.innerHeight / 2, rx = x, ry = y;
    document.addEventListener("pointermove", function (e) {
      x = e.clientX; y = e.clientY;
      dot.style.transform = "translate3d(" + x + "px," + y + "px,0)";
      cur.classList.add("on");
      var hot = e.target.closest("a,button,.card-media,.chip,.qr");
      cur.classList.toggle("hot", !!hot);
    });
    (function loop() {
      rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
      ring.style.transform = "translate3d(" + rx + "px," + ry + "px,0)";
      requestAnimationFrame(loop);
    })();

    document.addEventListener("pointerover", function (e) {
      var mag = e.target.closest(".mag");
      $$(".mag").forEach(function (b) { if (b !== mag) b.style.transform = ""; });
    });
    $$(".mag").forEach(function (b) {
      b.addEventListener("pointermove", function (e) {
        var r = b.getBoundingClientRect();
        var mx = (e.clientX - r.left - r.width / 2) * 0.16;
        var my = (e.clientY - r.top - r.height / 2) * 0.24;
        b.style.transform = "translate3d(" + mx.toFixed(1) + "px," + my.toFixed(1) + "px,0)";
      });
      b.addEventListener("pointerleave", function () { b.style.transform = ""; });
    });
  }

  /* ---------------- clock ---------------- */
  function clock() {
    var el = $("#footClock");
    if (!el) return;
    function paint() {
      var now = new Date();
      var t = new Intl.DateTimeFormat(lang === "ar" ? "ar-EG" : "en-GB", {
        timeZone: "Africa/Cairo", hour: "2-digit", minute: "2-digit", hour12: false
      }).format(now);
      el.textContent = L(S.footer.clock) + " · " + t + " EET";
    }
    paint();
    setInterval(paint, 20000);
  }

  /* ---------------- boot ---------------- */
  function boot() {
    applyLang(lang);
    $("#langBtn").addEventListener("click", function () { applyLang(lang === "ar" ? "en" : "ar"); });
    $("#burger").addEventListener("click", function () {
      var open = document.body.classList.toggle("menu-open");
      this.setAttribute("aria-expanded", open ? "true" : "false");
    });
    $$("#navLinks a").forEach(function (a) {
      a.addEventListener("click", function () { document.body.classList.remove("menu-open"); });
    });
    $("#portrait").setAttribute("data-par", "0.06");
    measureWork();
    dragWork();
    initPointer();
    clock();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", function () { measureWork(); });
    window.addEventListener("load", function () { measureWork(); });
    document.addEventListener("visibilitychange", function () { if (!document.hidden) measureWork(); });
    setTimeout(function(){
      $$("[data-reveal]").forEach(function(el){
        var r=el.getBoundingClientRect();
        if(r.top < window.innerHeight*0.95 && r.bottom > 0) el.classList.add("in");
      });
    },1200);
    runIntro();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
