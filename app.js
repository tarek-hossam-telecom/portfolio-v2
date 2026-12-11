/* TAREK HOSSAM — PORTFOLIO v2 — renders content.js into the page. */
(function () {
  var S = window.SITE;
  var qlang = (location.search.match(/[?&]lang=(ar|en)/) || [])[1];
  var lang = qlang || localStorage.getItem("th_lang") || "en";
  var $ = function (id) { return document.getElementById(id); };
  var L = function (v) { return v && typeof v === "object" && !Array.isArray(v) ? (v[lang] || v.en) : v; };
  var esc = function (s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); };

  var ARW = '<svg class="arw" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12h13M13 6l6 6-6 6"/></svg>';
  var ICONS = {
    wa: '<svg viewBox="0 0 24 24"><path d="M21 11.5a8.5 8.5 0 0 1-12.7 7.4L3 21l2.2-5.2A8.5 8.5 0 1 1 21 11.5z"/><path d="M8.8 9.2c.2 2.3 2 4.1 4.3 4.3"/></svg>',
    in: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2.5"/><path d="M8 10.5V17M8 7.5v.01M12 17v-3.6c0-1.4 1-2.4 2.3-2.4S16.5 12 16.5 13.4V17"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/></svg>'
  };

  function fill(id, html) { var el = $(id); if (el) el.innerHTML = html; }

  function render() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    /* nav */
    fill("nav",
      '<a class="mark" href="#top" aria-label="' + esc(L(S.brand.name)) + '">' + S.brand.mark + "</a>" +
      '<div class="nav-links">' + S.nav.map(function (n) {
        return '<a href="' + n.href + '">' + esc(L(n.label)) + "</a>";
      }).join("") + "</div>" +
      '<button class="lang" id="langBtn">' + (lang === "en" ? "ع" : "EN") + "</button>" +
      '<a class="btn btn-brass btn-sm" href="' + S.links.whatsapp + '" target="_blank" rel="noopener">' + esc(L(S.hero.btn1)) + ARW + "</a>"
    );

    /* rail */
    fill("rail", S.socials.map(function (s) {
      return '<a href="' + s.href + '" target="_blank" rel="noopener" aria-label="' + s.label + '" title="' + s.label + '">' + (ICONS[s.icon] || "") + "</a>";
    }).join(""));

    /* hero */
    fill("heroMeta",
      '<span class="mono">' + esc(L(S.hero.place)) + '</span>' +
      '<span class="status mono"><span class="dot"></span>' + esc(L(S.hero.status)) + "</span>");
    /* hero name: word masks, italic second word, upright capital H */
    var nmWords = esc(L(S.brand.name)).split(" ");
    fill("heroName", nmWords.map(function (w, i) {
      var last = i === nmWords.length - 1;
      if (last && lang === "en") {
        return '<span class="w"><i class="it"><span class="cap">' + w.charAt(0) + "</span>" + w.slice(1) + "</i></span>";
      }
      return '<span class="w"><i>' + w + "</i></span>";
    }).join(" "));
    var inN1 = $("introN1"), inN2 = $("introN2"), inMeta = $("introMeta");
    if (inN1 && inN2) {
      inN1.textContent = nmWords[0] || "";
      var inLast = nmWords.slice(1).join(" ") || "";
      if (lang === "en" && inLast) {
        inN2.innerHTML = '<span class="cap">' + inLast.charAt(0) + "</span>" + inLast.slice(1);
      } else {
        inN2.textContent = inLast;
      }
    }
    if (inMeta) inMeta.textContent = L(S.hero.place) || "";
    fill("heroA", esc(L(S.hero.lineA)));
    fill("heroB", esc(L(S.hero.lineB)) + ' <em>' + esc(L(S.hero.lineC)) + "</em>");
    fill("heroLead", esc(L(S.hero.lead)));
    var wa = '<a class="btn btn-ink" href="' + S.links.whatsapp + '" target="_blank" rel="noopener">' + esc(L(S.hero.btn1)) + ARW + "</a>";
    var see = '<a class="btn btn-ghost" href="#work">' + esc(L(S.hero.btn2)) + ARW + "</a>";
    fill("heroBtns", wa + see);
    fill("heroBtns2", '<p class="hero-note mono">' + (lang === "ar" ? "نموذج مجاني قبل أي دفع" : "Free sample before you pay") +
      '</p><a class="btn btn-ghost" href="#services">' + (lang === "ar" ? "الأسعار" : "Prices") + ARW + "</a>");
    fill("heroFootL", esc(L(S.footer.tagline)));
    fill("heroFootR", esc(L(S.hero.scroll)));

    /* marquee */
    var items = S.marquee[lang] || S.marquee.en;
    var row = items.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("");
    fill("track", "<div>" + row + "</div><div>" + row + "</div>");

    /* stats */
    fill("stats", S.stats.map(function (s) {
      return '<div class="stat"><div class="n">' + esc(s.n) + (L(s.unit) ? " <small>" + esc(L(s.unit)) + "</small>" : "") +
        '</div><div class="l">' + esc(L(s.label)) + "</div></div>";
    }).join(""));

    /* about */
    fill("aboutEyebrow", esc(L(S.about.eyebrow)));
    fill("aboutTitle", esc(L(S.about.title)));
    fill("aboutP1", esc(L(S.about.p1)));
    fill("aboutP2", esc(L(S.about.p2)));
    fill("aboutDoesLabel", esc(L(S.about.doesLabel)));
    fill("aboutList", (S.about.does[lang] || S.about.does.en).map(function (d) { return "<li>" + esc(d) + "</li>"; }).join(""));

    /* why */
    fill("whyEyebrow", esc(L(S.why.eyebrow)));
    fill("whyTitle", esc(L(S.why.title)));
    fill("whyList", S.why.items.map(function (w) {
      return '<div class="why-row"><div class="why-n">' + w.n + '</div><div class="why-t">' + esc(L(w.t)) +
        '</div><div class="why-d">' + esc(L(w.d)) + "</div></div>";
    }).join(""));

    /* services */
    fill("svcEyebrow", esc(L(S.services.eyebrow)));
    fill("svcTitle", esc(L(S.services.title)));
    fill("svcNote", esc(L(S.services.note)));
    fill("svcExcl", esc(L(S.services.excl)));
    fill("svcGrid", S.services.items.map(function (s) {
      return '<div class="svc' + (s.feat ? " feat" : "") + '"><h3>' + esc(L(s.t)) + "</h3><p>" + esc(L(s.d)) + "</p>" +
        (s.note ? '<div class="note">' + esc(L(s.note)) + "</div>" : "") +
        '<div class="price">' + esc(L(s.price)) + '</div><div class="time">' + esc(L(s.time)) + "</div></div>";
    }).join(""));

    /* work */
    fill("workEyebrow", esc(L(S.work.eyebrow)));
    fill("workTitle", esc(L(S.work.title)));
    fill("workHint", esc(L(S.work.hint)));
    fill("workGrid", S.work.items.filter(function (p) { return p.feat; }).map(function (p) {
      return '<button class="card" data-id="' + p.id + '"><div class="shot"><img src="' + p.img + '" alt="' + esc(L(p.t)) +
        '" loading="lazy"><span class="tag">' + esc(L(p.tag)) + "</span></div>" +
        '<div class="meta"><h3>' + esc(L(p.t)) + "</h3><span>" + esc(L(p.sub)) + "</span></div>" +
        '<span class="open">' + (lang === "ar" ? "دراسة الحالة" : "Case study") + " " + ARW + "</span></button>";
    }).join(""));

    /* full work list */
    fill("moreTitle", esc(L(S.work.moreTitle)));
    fill("moreHint", esc(L(S.work.moreHint)));
    fill("workEarlier", esc(L(S.work.earlier)));
    fill("workList", S.work.more.map(function (r) {
      var label = r.link ? (lang === "ar" ? "افتح" : "Open") : (lang === "ar" ? "خاص" : "Private");
      var inner = '<div class="nm">' + esc(L(r.t)) + "<span>" + esc(L(r.k)) + "</span></div>" +
        '<div class="ds">' + esc(L(r.d)) + "</div>" +
        '<span class="go">' + label + (r.link ? ARW : "") + "</span>";
      if (r.link) return '<a class="wrow" href="' + r.link + '" target="_blank" rel="noopener">' + inner + "</a>";
      return '<div class="wrow soon">' + inner + "</div>";
    }).join(""));

    /* path */
    fill("pathEyebrow", esc(L(S.path.eyebrow)));
    fill("pathTitle", esc(L(S.path.title)));
    fill("pathLead", esc(L(S.path.lead)));
    fill("pathList", S.path.items.map(function (x) {
      return '<div class="tl"><div class="yr">' + esc(x.y) + '</div><div class="tt">' + esc(L(x.t)) +
        '</div><div class="td">' + esc(L(x.d)) + "</div></div>";
    }).join(""));

    /* tools */
    fill("toolsEyebrow", esc(L(S.tools.eyebrow)));
    fill("toolsTitle", esc(L(S.tools.title)));
    fill("toolGrid", S.tools.groups.map(function (g) {
      return '<div class="tool"><div class="l">' + esc(L(g.l)) + "</div><ul>" +
        g.v.map(function (v) { return "<li>" + esc(v) + "</li>"; }).join("") + "</ul></div>";
    }).join(""));

    /* process */
    fill("procEyebrow", esc(L(S.process.eyebrow)));
    fill("procTitle", esc(L(S.process.title)));
    fill("procGrid", S.process.steps.map(function (s) {
      return '<div class="proc-step"><div class="n">' + s.n + "</div><h3>" + esc(L(s.t)) + "</h3><p>" + esc(L(s.d)) + "</p></div>";
    }).join(""));

    /* faq */
    fill("faqEyebrow", esc(L(S.faq.eyebrow)));
    fill("faqTitle", esc(L(S.faq.title)));
    fill("faqList", S.faq.items.map(function (f) {
      return "<details class=\"faq-item\"><summary>" + esc(L(f.q)) + '<span class="pm">+</span></summary><div class="ans">' +
        esc(L(f.a)) + "</div></details>";
    }).join(""));

    /* cta + contact */
    fill("ctaEyebrow", esc(L(S.cta.eyebrow)));
    fill("ctaTitle", esc(L(S.cta.title)).replace(/different|مختلفة/, function (m) { return "<em>" + m + "</em>"; }));
    fill("ctaSub", esc(L(S.cta.sub)));
    fill("ctaBtns",
      '<a class="btn btn-brass" href="' + S.links.whatsapp + '" target="_blank" rel="noopener">' + esc(L(S.cta.btn1)) + ARW + "</a>" +
      '<a class="btn btn-ghost" href="' + S.links.email + '">' + esc(L(S.cta.btn2)) + ARW + "</a>");
    fill("contactGrid", S.contact.cards.map(function (c) {
      return '<a class="c-card" href="' + c.href + '"' + (c.href.indexOf("http") === 0 ? ' target="_blank" rel="noopener"' : "") +
        '><div class="lbl">' + esc(L(c.label)) + '</div><div class="val">' + esc(L(c.value)) + "</div></a>";
    }).join(""));
    fill("qrRow", S.contact.qr.map(function (q) {
      return '<div class="qr"><img src="' + q.img + '" alt="' + esc(L(q.caption)) + '"><div><div class="cap">' +
        esc(L(q.caption)) + '</div><div class="hint">' + esc(L(q.hint)) + "</div></div></div>";
    }).join(""));

    /* footer */
    fill("footBrand", esc(L(S.brand.name)) + '<div class="tagline">' + esc(L(S.footer.tagline)) + "</div>");
    fill("footPlace", esc(L(S.footer.place)));
    fill("footLinksLabel", esc(L(S.footer.linksLabel)));
    fill("footContactLabel", esc(L(S.footer.contactLabel)));
    fill("footLinks", S.nav.map(function (n) { return '<li><a href="' + n.href + '">' + esc(L(n.label)) + "</a></li>"; }).join(""));
    fill("footContact", '<li><a href="' + S.links.whatsapp + '" target="_blank" rel="noopener">WhatsApp</a></li>' +
      '<li><a href="mailto:tarekhossamb@gmail.com">tarekhossamb@gmail.com</a></li>' +
      '<li><a href="https://www.linkedin.com/in/tarek-hossam-telecom" target="_blank" rel="noopener">LinkedIn</a></li>');
    fill("footRights", esc(L(S.footer.rights)));
    fill("footYear", "© " + new Date().getFullYear());

    document.title = L(S.brand.name) + " — " + (lang === "ar" ? "مواقع للمشاريع الصغيرة" : "Websites for small businesses");

    /* wire */
    $("langBtn").addEventListener("click", function () {
      lang = lang === "en" ? "ar" : "en";
      localStorage.setItem("th_lang", lang);
      render(); reveal();
    });
    document.querySelectorAll(".card").forEach(function (c) {
      c.addEventListener("click", function () { openCase(c.dataset.id); });
    });
    reveal();
  }

  /* case study overlay */
  function openCase(id) {
    var p = S.work.items.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    $("ovTag").textContent = L(p.tag) + " · " + L(p.sub);
    $("ovCloseLabel").textContent = lang === "ar" ? "إغلاق" : "Close";
    $("ovBody").innerHTML =
      "<h2>" + esc(L(p.t)) + "</h2><div class=\"ov-sub\">" + esc(L(p.sub)) + "</div>" +
      '<p class="ov-intro">' + esc(L(p.intro)) + "</p>" +
      '<div class="ov-points">' + p.points.map(function (pt) {
        return '<div class="ov-point"><h4>' + esc(L(pt.t)) + "</h4><p>" + esc(L(pt.d)) + "</p></div>";
      }).join("") + "</div>" +
      (p.shots && p.shots.length ? '<div class="ov-shots">' + p.shots.map(function (s) {
        var cls = /mobile/.test(s) ? " full" : "";
        return '<img class="' + cls.trim() + '" src="' + s + '" alt="" loading="lazy">';
      }).join("") + "</div>" : "") +
      (p.link ? '<a class="btn btn-ink ov-link" href="' + p.link + '" target="_blank" rel="noopener">' +
        esc(L(p.linkLabel)) + ARW + "</a>" : "");
    if (/[?&]static=1/.test(location.search)) { $("ov").style.transition = "none"; document.body.classList.add("static"); }
    $("ov").classList.add("on");
    $("ov").setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $("ov").scrollTop = 0;
  }
  function closeCase() {
    $("ov").classList.remove("on");
    $("ov").setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  $("ovClose").addEventListener("click", closeCase);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeCase(); });

  /* reveal on scroll */
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" }) : null;
  function reveal() {
    if (/[?&]static=1/.test(location.search)) {
      document.querySelectorAll(".rv").forEach(function (el) { el.classList.add("in"); });
      return;
    }
    if (!io) return;
    document.querySelectorAll(".sec-head, .about-grid > *, .why-row, .svc, .card, .proc-step, .faq-item, .cta h2, .cta p, .contact-grid, .qr-row, .stats, .wrow, .tl, .tool, .more-head")
      .forEach(function (el, i) {
        if (el.classList.contains("in")) return;
        el.classList.add("rv");
        el.style.setProperty("--d", ((i % 6) * 0.055).toFixed(3) + "s");
        io.observe(el);
      });
  }

  /* ---------- opening ---------- */
  function startIntro() {
    var el = $("intro");
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    var staticMode = /[?&]static=1/.test(location.search);
    var noIntro = /[?&]nointro=1/.test(location.search);
    var seen = false;
    try { seen = !!sessionStorage.getItem("th_intro"); } catch (e) {}
    if (!el || reduce || staticMode || noIntro || seen) {
      if (el && el.parentNode) el.parentNode.removeChild(el);
      document.body.classList.add("ready");
      return;
    }
    try { sessionStorage.setItem("th_intro", "1"); } catch (e) {}
    setTimeout(function () {
      el.classList.add("out");
      document.body.classList.add("ready");
    }, 1150);
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 2050);
  }

  /* ---------- scroll motion ---------- */
  function startMotion() {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    if (reduce || /[?&]static=1/.test(location.search)) return;
    var prog = $("prog"), portrait = document.querySelector(".hero-portrait .ph");
    var ticking = false;
    function frame() {
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      var vh = window.innerHeight || 800;
      var max = Math.max(1, (document.documentElement.scrollHeight || 0) - vh);
      if (prog) prog.style.transform = "scaleX(" + Math.min(1, y / max).toFixed(4) + ")";
      if (portrait && y < vh * 1.4) portrait.style.transform = "translate3d(0," + (y * 0.07).toFixed(1) + "px,0)";
      ticking = false;
    }
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(frame);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    frame();
  }

  render();
  startIntro();
  startMotion();
  var qopen = (location.search.match(/[?&]open=([a-z0-9-]+)/) || [])[1];
  if (qopen) openCase(qopen);
})();
