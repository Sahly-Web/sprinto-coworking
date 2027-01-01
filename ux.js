/* ==========================================================================
   Sprinto Co-working Space — UX Enhancements (Zero-dependency, ~3KB)
   - Auto active-nav highlight (desktop header + mobile bottom bar)
   - Sticky header scroll elevation + top reading progress bar
   - Mobile drawer close on outside click / Escape / link tap
   - Back-to-top floating button (bottom-right, opposite WhatsApp)
   - Scroll-reveal micro-interactions (prefers-reduced-motion safe)
   - Non-intrusive toast feedback for copying phone/links
   ========================================================================== */
(function () {
  "use strict";

  var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Toast helper (reuses existing #toast if present, e.g. on account.html) */
  function ensureToast() {
    var el = document.getElementById("toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "toast";
      el.className = "ux-toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    return el;
  }
  function showToast(msg) {
    var t = ensureToast();
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._tm);
    t._tm = setTimeout(function () { t.classList.remove("show"); }, 2300);
  }
  window.sprintoToast = showToast;

  /* 2. Auto active navigation link */
  var current = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  if (current === "") current = "index.html";
  document.querySelectorAll("header.site .nav-links a, .mobile-bar a").forEach(function (a) {
    var href = (a.getAttribute("href") || "").split("#")[0].split("?")[0].toLowerCase();
    if (!href) href = "index.html";
    if (href === current || (current === "course.html" && href === "courses.html")) {
      a.setAttribute("aria-current", "page");
    }
  });

  /* 3. Scroll progress bar + sticky header state + back-to-top button */
  var header = document.querySelector("header.site");
  var progressBar = document.createElement("div");
  progressBar.className = "ux-progress";
  progressBar.setAttribute("aria-hidden", "true");
  document.body.appendChild(progressBar);

  var topBtn = document.createElement("button");
  topBtn.type = "button";
  topBtn.className = "ux-top";
  topBtn.setAttribute("aria-label", "العودة للأعلى");
  topBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 15l-6-6-6 6"/></svg>';
  topBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  });
  document.body.appendChild(topBtn);

  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop || 0;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var pct = h > 0 ? Math.min(100, Math.max(0, (y / h) * 100)) : 0;
    progressBar.style.transform = "scaleX(" + (pct / 100).toFixed(4) + ")";
    if (header) header.classList.toggle("scrolled", y > 18);
    topBtn.classList.toggle("visible", y > 360);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* 4. Mobile drawer UX: close on outside click, link tap, or Escape */
  var burger = document.getElementById("burger");
  var navLinks = document.getElementById("navLinks");
  if (burger && navLinks) {
    function closeMenu() {
      navLinks.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    }
    document.addEventListener("click", function (e) {
      if (!navLinks.classList.contains("open")) return;
      if (!navLinks.contains(e.target) && !burger.contains(e.target)) closeMenu();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && navLinks.classList.contains("open")) {
        closeMenu();
        burger.focus();
      }
    });
    navLinks.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });
  }

  /* 5. Smooth scroll-reveal on cards */
  if (!prefersReduced && "IntersectionObserver" in window) {
    var targets = document.querySelectorAll(".sec-card, .card, .hall, .price-card, .event-card, .kpi-card, .pkg-card");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("ux-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

    targets.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.92) {
        el.classList.add("ux-reveal");
        io.observe(el);
      }
    });
  }

  /* 6. Desktop convenience: right-click or copy-button feedback on tel: links */
  if (window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll('a[href^="tel:"]').forEach(function (a) {
      a.title = "اضغط لنسخ الرقم أو الاتصال";
      a.addEventListener("click", function () {
        var num = (a.getAttribute("href") || "").replace("tel:", "").trim();
        if (num && navigator.clipboard) {
          navigator.clipboard.writeText(num).then(function () {
            showToast("تم نسخ الرقم: " + num);
          }).catch(function () {});
        }
      });
    });
  }

  /* 7. Ensure dynamic copyright year everywhere */
  var yr = String(new Date().getFullYear());
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = yr; });

  /* 8. Safe language switcher wiring (covers pages where the inline script was missing) */
  var lb = document.getElementById("langBtn");
  var lm = document.getElementById("langMenu");
  var lf = document.getElementById("langFlag");
  var FLAGS = { ar: "AR", en: "EN", zh: "ZH", ja: "JA", hi: "HI" };
  function syncLangFlag() {
    try { if (lf && window.I18N && window.I18N.lang) lf.textContent = FLAGS[window.I18N.lang] || "AR"; } catch (e) {}
  }
  if (window.I18N) {
    document.addEventListener("i18n:changed", syncLangFlag);
    var hasInlineInit = Array.prototype.some.call(document.querySelectorAll("script:not([src])"), function (sc) {
      return (sc.textContent || "").indexOf("I18N.init") > -1;
    });
    if (!hasInlineInit) { Promise.resolve(window.I18N.init()).then(syncLangFlag); }
    else { syncLangFlag(); setTimeout(syncLangFlag, 400); }
  }
  if (lb && lm && !lb.dataset.uxWired) {
    lb.dataset.uxWired = "1";
    var flags = { ar: "AR", en: "EN", zh: "ZH", ja: "JA", hi: "HI" };
    lb.addEventListener("click", function (e) {
      e.stopPropagation();
      var show = lm.hidden;
      lm.hidden = !show;
      lb.setAttribute("aria-expanded", String(show));
    });
    document.addEventListener("click", function () {
      lm.hidden = true;
      lb.setAttribute("aria-expanded", "false");
    });
    lm.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-lang]");
      if (!btn || !window.I18N) return;
      window.I18N.setLang(btn.getAttribute("data-lang"));
      lm.hidden = true;
      lb.setAttribute("aria-expanded", "false");
      if (lf) lf.textContent = flags[window.I18N.lang] || "AR";
    });
  }

  /* 9. Live Occupancy Status */
  var LIVE = window.SPRINTO_LIVE_STATUS || {
    label: "هادي دلوقتي",
    seatsLeft: 18,
    updated: "تحديث تلقائي منذ قليل",
    rooms: [
      { name: "المساحة المشتركة", status: "18 مقعد متاح", ok: true },
      { name: "قاعة الاجتماعات", status: "متاحة من 1 م", ok: true },
      { name: "قاعة المحاضرات", status: "محجوزة حتى 3 م", ok: false },
      { name: "المكتب الخاص", status: "مكتب واحد متاح", ok: true }
    ]
  };
  var heroTarget = document.querySelector(".hero .eyebrow, .page-hero .crumb");
  if (heroTarget && !document.getElementById("livePillBtn")) {
    var pill = document.createElement("button");
    pill.type = "button";
    pill.id = "livePillBtn";
    pill.className = "live-pill";
    pill.innerHTML = '<span class="live-dot"></span><span>' + LIVE.label + ' · ' + LIVE.seatsLeft + ' مقعد متاح</span>';
    heroTarget.parentNode.insertBefore(pill, heroTarget.nextSibling);

    var bg = document.createElement("div");
    bg.className = "live-modal-bg";
    bg.hidden = true;
    var rowsHtml = LIVE.rooms.map(function (r) {
      return '<div class="price-row"><span>' + r.name + '</span><span class="p" style="color:' + (r.ok ? '#34D399' : '#FB7185') + '">' + r.status + '</span></div>';
    }).join("");
    bg.innerHTML = '<div class="live-modal" role="dialog" aria-modal="true" aria-label="حالة الإشغال المباشر">'
      + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">'
      + '<h3>حالة الإشغال الآن</h3>'
      + '<button type="button" class="icon-btn" id="closeLiveModal" aria-label="إغلاق">×</button></div>'
      + '<p style="margin:0 0 14px;color:var(--muted);font-size:13px">' + LIVE.updated + '</p>'
      + '<div class="price-list">' + rowsHtml + '</div>'
      + '<div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap">'
      + '<a class="btn btn-primary btn-sm" href="booking.html">احجز قاعة دلوقتي</a>'
      + '<a class="btn btn-ghost btn-sm" href="buffet.html">اطلب من البوفيه</a>'
      + '</div></div>';
    document.body.appendChild(bg);

    pill.addEventListener("click", function () { bg.hidden = false; });
    bg.addEventListener("click", function (e) { if (e.target === bg) bg.hidden = true; });
    bg.querySelector("#closeLiveModal").addEventListener("click", function () { bg.hidden = true; });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") bg.hidden = true; });
  }

  /* 10. PWA Service Worker + Optional Install Button */
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js").catch(function () {});
    });
  }
  var deferredPrompt = null;
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferredPrompt = e;
    if (document.getElementById("pwaInstallBtn")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "pwaInstallBtn";
    btn.className = "pwa-btn";
    btn.textContent = "تثبيت التطبيق";
    btn.addEventListener("click", function () {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      deferredPrompt.userChoice.finally(function () { btn.remove(); deferredPrompt = null; });
    });
    document.body.appendChild(btn);
  });
})();
