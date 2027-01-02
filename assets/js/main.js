/*
 * Saurav Shrestha: shared site interactions
 *
 * Theme contract:
 * - themes: "light" | "dark" | "anime"; persisted in localStorage key "ss-theme"
 * - anime sub-modes: "onepiece" | "jjk" (default "jjk"); persisted in
 *   localStorage key "ss-anime-sub-v2"; a saved "bleach" value migrates to "jjk"
 * - <html data-theme="..."> drives all theming CSS; the
 *   meta[name="theme-color"] tag is updated to match the active theme
 *
 * This file is referenced from every page with a ?v=YYYYMMDDx cache-busting
 * query string (see README "Deploying"); bump it in every HTML file on each
 * deploy that touches this file.
 */
(function () {
  "use strict";

  var root = document.documentElement;

  /* ---------- theme ---------- */
  var THEME_KEY = "ss-theme";
  var THEMES = ["light", "dark", "anime"];
  var THEME_COLORS = { light: "#FBFBF9", dark: "#0C0C0E", anime: "#0A0A1C" };
  var metaTheme = document.querySelector('meta[name="theme-color"]');
  var toggleBtn = document.getElementById("theme-toggle");
  var animeBtn = document.getElementById("anime-toggle");
  var lastNormal = "light"; /* last non-anime theme, used when leaving anime mode */
  var SUB_KEY = "ss-anime-sub-v2"; /* v2: default sub-mode is now JJK */
  var animeSub = "jjk"; /* anime sub-mode: "onepiece" | "jjk" */
  var subBar = document.getElementById("anime-sub");
  var animeTransitionTimers = [];
  var animeTransitionOverlay = null;
  var pendingAnimeEntry = false; /* entry transition started, theme not applied yet */
  var KICKERS = {
    onepiece: { jp: "第1話", en: "THE DEVELOPER ARC" },
    jjk: { jp: "呪術廻戦", en: "MALEVOLENT SHRINE" }
  };

  function updateToggleLabel(theme) {
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-label", "Switch theme (currently " + theme + ")");
    }
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (metaTheme) {
      metaTheme.setAttribute("content", THEME_COLORS[theme] || THEME_COLORS.light);
    }
    if (theme === "light" || theme === "dark") { lastNormal = theme; }
    if (animeBtn) {
      animeBtn.classList.toggle("active", theme === "anime");
      animeBtn.setAttribute("aria-pressed", theme === "anime" ? "true" : "false");
    }
    updateToggleLabel(theme);
    if (theme === "anime") {
      root.setAttribute("data-anime", animeSub);
      if (subBar) { subBar.hidden = false; }
      startPetals();
    } else {
      if (subBar) { subBar.hidden = true; }
      stopPetals();
    }
  }

  /* anime sub-modes: One Piece / Jujutsu Kaisen */
  function syncSubUI() {
    root.setAttribute("data-anime", animeSub);
    if (subBar) {
      var btns = subBar.querySelectorAll(".sub-tab");
      for (var i = 0; i < btns.length; i++) {
        var isActive = btns[i].getAttribute("data-sub") === animeSub;
        btns[i].classList.toggle("is-active", isActive);
        btns[i].setAttribute("aria-pressed", isActive ? "true" : "false");
      }
    }
    var kicker = document.querySelector(".anime-kicker");
    if (kicker && KICKERS[animeSub]) {
      /* Keep the Japanese half in a lang="ja" span (static strings only)
         so screen readers do not read it with an English voice. */
      kicker.innerHTML = '<span lang="ja">' + KICKERS[animeSub].jp + "</span> · " + KICKERS[animeSub].en;
    }
  }

  /* Sukuna's domain chant - PARKED: voice removed for now.
     The user will supply their own audio; drop it in as
     assets/audio/ryoiki-tenkai.mp3 and call playDomainChant()
     from the JJK sub-tab click and the anime-mode entry. */
  var domainAudio = null;
  function assetUrl(path) {
    var scripts = document.getElementsByTagName("script");
    for (var i = scripts.length - 1; i >= 0; i--) {
      var s = scripts[i].getAttribute("src") || "";
      var m = s.match(/^(.*)assets\/js\/main\.js/);
      if (m) { return m[1] + path; }
    }
    return path;
  }
  function playDomainChant() {
    try {
      warmDomainChant();
      domainAudio.currentTime = 0;
      var p = domainAudio.play();
      if (p && p.catch) { p.catch(function () { /* autoplay blocked; ignore */ }); }
    } catch (e) { /* audio unsupported; stay silent */ }
  }
  function warmDomainChant() {
    try {
      if (!domainAudio) {
        domainAudio = new Audio(assetUrl("assets/audio/ryoiki-tenkai.mp3"));
        domainAudio.preload = "auto";
        domainAudio.volume = 0.9;
      }
    } catch (e) { /* ignore */ }
  }

  function setAnimeSub(sub) {
    if (sub !== "onepiece" && sub !== "jjk") { return; }
    animeSub = sub;
    try { localStorage.setItem(SUB_KEY, sub); } catch (e) { /* ignore */ }
    syncSubUI();
    if (root.getAttribute("data-theme") === "anime") { restartPetals(); }
  }

  if (subBar) {
    subBar.addEventListener("click", function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest(".sub-tab") : null;
      if (!btn || !btn.getAttribute("data-sub")) { return; }
      var sub = btn.getAttribute("data-sub");
      setAnimeSub(sub);
    });
  }

  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) { /* ignore */ }
    try {
      var savedSub = localStorage.getItem(SUB_KEY);
      if (savedSub === "bleach") {
        savedSub = "jjk"; /* Bleach retired; carry fans into the shrine */
        try { localStorage.setItem(SUB_KEY, "jjk"); } catch (e) { /* ignore */ }
      }
      if (savedSub === "onepiece" || savedSub === "jjk") { animeSub = savedSub; }
    } catch (e) { /* ignore */ }
    syncSubUI();
    var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (THEMES.indexOf(saved) !== -1) {
      if (saved === "anime") { lastNormal = prefersDark ? "dark" : "light"; }
      applyTheme(saved);
    } else if (prefersDark) {
      applyTheme("dark");
    } else {
      applyTheme("light");
    }
  }

  /* Follow OS light/dark changes live for visitors who never picked a
     theme: initTheme reads prefers-color-scheme once at load, so an OS
     switch mid-session (scheduled dark mode) left the site in the old
     scheme until reload. A saved choice always wins; in anime mode only
     the theme it will exit back to is updated. */
  var colorSchemeQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  if (colorSchemeQuery) {
    var onColorSchemeChange = function () {
      var next = colorSchemeQuery.matches ? "dark" : "light";
      var saved = null;
      try { saved = localStorage.getItem(THEME_KEY); } catch (e) { /* ignore */ }
      if (THEMES.indexOf(saved) !== -1) {
        if (saved === "anime") { lastNormal = next; }
        return;
      }
      if (root.getAttribute("data-theme") === "anime") { lastNormal = next; return; }
      applyTheme(next);
    };
    if (colorSchemeQuery.addEventListener) {
      colorSchemeQuery.addEventListener("change", onColorSchemeChange);
    } else if (colorSchemeQuery.addListener) {
      colorSchemeQuery.addListener(onColorSchemeChange);
    }
  }

  /* Sync theme choices made in another tab: the toggles persist to
     localStorage, but an already-open tab kept its old theme (and anime
     sub-mode) until reload. The storage event only fires in other tabs,
     so applying it here cannot loop. A cleared theme falls back to the
     OS scheme, matching initTheme. */
  window.addEventListener("storage", function (ev) {
    if (ev.key === null) {
      /* localStorage.clear() in another tab reports a null key; both
         saved choices are gone, so reset to the defaults initTheme
         would pick on a fresh visit. */
      cancelAnimeTransition();
      animeSub = "jjk";
      syncSubUI();
      applyTheme(colorSchemeQuery && colorSchemeQuery.matches ? "dark" : "light");
    } else if (ev.key === THEME_KEY) {
      cancelAnimeTransition();
      if (ev.newValue === null) {
        applyTheme(colorSchemeQuery && colorSchemeQuery.matches ? "dark" : "light");
      } else if (THEMES.indexOf(ev.newValue) !== -1) {
        var cur = root.getAttribute("data-theme");
        if (ev.newValue === "anime" && (cur === "light" || cur === "dark")) {
          lastNormal = cur;
        }
        applyTheme(ev.newValue);
      }
    } else if (ev.key === SUB_KEY) {
      /* A removed sub-mode (null) falls back to the jjk default, matching
         initTheme on a fresh visit; bleach migrates the same way. */
      var sub = (ev.newValue === null || ev.newValue === "bleach") ? "jjk" : ev.newValue;
      if (sub === "onepiece" || sub === "jjk") {
        animeSub = sub;
        syncSubUI();
        if (root.getAttribute("data-theme") === "anime") { restartPetals(); }
      }
    }
  });

  /* light/dark toggle (also exits anime mode back to the previous theme) */
  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      cancelAnimeTransition();
      var cur = root.getAttribute("data-theme");
      var next = cur === "anime" ? lastNormal : (cur === "dark" ? "light" : "dark");
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* ignore */ }
    });
  }

  /* dedicated anime mode button */
  if (animeBtn) {
    animeBtn.addEventListener("click", function () {
      /* A second click during the entry transition is a toggle-off, even
         though data-theme has not flipped to anime yet. */
      var wasPending = pendingAnimeEntry;
      cancelAnimeTransition();
      var cur = root.getAttribute("data-theme");
      var next = (wasPending || cur === "anime") ? lastNormal : "anime";
      if (next === "anime" && !reduceMotion) {
        playAnimeTransition(next);
      } else {
        applyTheme(next);
      }
      try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* ignore */ }
    });
  }

  /* ---------- dramatic entry transition into anime mode ---------- */
  function cancelAnimeTransition() {
    for (var i = 0; i < animeTransitionTimers.length; i++) {
      window.clearTimeout(animeTransitionTimers[i]);
    }
    animeTransitionTimers = [];
    if (animeTransitionOverlay && animeTransitionOverlay.parentNode) {
      animeTransitionOverlay.parentNode.removeChild(animeTransitionOverlay);
    }
    animeTransitionOverlay = null;
    pendingAnimeEntry = false;
  }

  function playAnimeTransition(next) {
    cancelAnimeTransition();
    pendingAnimeEntry = true;
    var ov = document.createElement("div");
    ov.className = "anime-transition";
    ov.setAttribute("aria-hidden", "true");
    var flash = document.createElement("div");
    flash.className = "at-flash";
    var burst = document.createElement("div");
    burst.className = "at-burst";
    var don = document.createElement("span");
    don.className = "at-don";
    don.textContent = animeSub === "jjk" ? "領域展開" : "ドン！";
    if (animeSub === "jjk") { ov.classList.add("at-jjk"); }
    var sub = document.createElement("span");
    sub.className = "at-sub";
    sub.textContent = animeSub === "jjk" ? "MALEVOLENT SHRINE" : "ANIME MODE";
    burst.appendChild(don);
    burst.appendChild(sub);
    ov.appendChild(flash);
    ov.appendChild(burst);
    document.body.appendChild(ov);
    animeTransitionOverlay = ov;
    animeTransitionTimers.push(window.setTimeout(function () {
      pendingAnimeEntry = false;
      applyTheme(next);
    }, 200));
    animeTransitionTimers.push(window.setTimeout(function () { ov.classList.add("at-out"); }, 950));
    animeTransitionTimers.push(window.setTimeout(function () {
      if (ov.parentNode) { ov.parentNode.removeChild(ov); }
      if (animeTransitionOverlay === ov) { animeTransitionOverlay = null; }
      animeTransitionTimers = [];
    }, 1350));
  }

  /* ---------- sakura petals (anime mode only) ---------- */
  var petalCanvas = null;
  var petalCtx = null;
  var petalViewW = 0; /* CSS-pixel viewport size; the canvas backing
     store is scaled by devicePixelRatio in resizePetals, so petal
     coordinates stay in CSS pixels while the drawing stays sharp
     on retina screens instead of being upscaled and blurry. */
  var petalViewH = 0;
  var petalRaf = 0;
  var petals = [];
  var PARTICLE_MODES = {
    onepiece: { colors: ["#FFB3C7", "#FFC9D9", "#FF8FAB"], shape: "petal", rise: false, count: 28, glow: 0 },
    jjk: { colors: ["#FF6B6B", "#E5383B", "#FF8C42"], shape: "orb", rise: true, count: 42, glow: 12 }
  };
  var particleMode = PARTICLE_MODES.jjk;
  var reduceMotionQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var reduceMotion = !!(reduceMotionQuery && reduceMotionQuery.matches);
  /* Honour the setting if it changes mid-session too: enabling reduced
     motion stops a running petal canvas at once, disabling it resumes
     petals when anime mode is active. */
  if (reduceMotionQuery) {
    var onReduceMotionChange = function () {
      reduceMotion = reduceMotionQuery.matches;
      if (reduceMotion) {
        stopPetals();
        /* Enabling reduced motion during the anime entry transition
           left the flash/burst overlay playing out (the click-time
           check had already passed). Drop the overlay at once; if
           the theme had not flipped yet, apply anime instantly,
           since the visitor already chose it. */
        var wasPending = pendingAnimeEntry;
        if (wasPending || animeTransitionOverlay) {
          cancelAnimeTransition();
          if (wasPending) { applyTheme("anime"); }
        }
      } else if (root.getAttribute("data-theme") === "anime") {
        startPetals();
      }
    };
    if (reduceMotionQuery.addEventListener) {
      reduceMotionQuery.addEventListener("change", onReduceMotionChange);
    } else if (reduceMotionQuery.addListener) {
      reduceMotionQuery.addListener(onReduceMotionChange);
    }
  }

  function newPetal(anywhere) {
    var colors = particleMode.colors;
    return {
      x: Math.random() * petalViewW,
      y: anywhere ? Math.random() * petalViewH : (particleMode.rise ? petalViewH + 20 : -20),
      size: 6 + Math.random() * 9,
      speed: 30 + Math.random() * 55,
      sway: 20 + Math.random() * 40,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 3,
      color: colors[(Math.random() * colors.length) | 0],
      alpha: 0.55 + Math.random() * 0.35
    };
  }

  function resizePetals() {
    if (!petalCanvas) { return; }
    petalViewW = window.innerWidth;
    petalViewH = window.innerHeight;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    petalCanvas.width = Math.round(petalViewW * dpr);
    petalCanvas.height = Math.round(petalViewH * dpr);
    /* Setting canvas.width resets the transform, so re-apply the
       device-pixel scale after every resize. */
    if (petalCtx) { petalCtx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    /* Keep live petals inside the new bounds: shrinking the window
       (or rotating a phone) left petals beyond the right edge, and
       drawPetals only recycles on the vertical axis, so they stayed
       invisible and the field thinned out until each one cycled. */
    for (var i = 0; i < petals.length; i++) {
      petals[i].x = Math.min(Math.max(petals[i].x, 0), petalViewW);
      petals[i].y = Math.min(Math.max(petals[i].y, 0), petalViewH);
    }
  }

  function drawPetals(dt, t) {
    petalCtx.clearRect(0, 0, petalViewW, petalViewH);
    for (var i = 0; i < petals.length; i++) {
      var p = petals[i];
      p.y += (particleMode.rise ? -1 : 1) * p.speed * dt;
      p.x += Math.sin(t * 1.4 + p.phase) * p.sway * dt;
      p.rot += p.rotSpeed * dt;
      var out = particleMode.rise ? (p.y < -24) : (p.y > petalViewH + 24);
      if (out) { petals[i] = newPetal(false); continue; }
      petalCtx.save();
      petalCtx.translate(p.x, p.y);
      petalCtx.rotate(p.rot);
      petalCtx.globalAlpha = p.alpha;
      petalCtx.fillStyle = p.color;
      var s = p.size;
      petalCtx.beginPath();
      if (particleMode.shape === "orb") {
        petalCtx.shadowBlur = particleMode.glow;
        petalCtx.shadowColor = p.color;
        petalCtx.arc(0, 0, s * 0.45, 0, Math.PI * 2);
      } else {
        petalCtx.moveTo(0, -s);
        petalCtx.bezierCurveTo(s * 0.9, -s * 0.6, s * 0.7, s * 0.6, 0, s);
        petalCtx.bezierCurveTo(-s * 0.7, s * 0.6, -s * 0.9, -s * 0.6, 0, -s);
      }
      petalCtx.fill();
      petalCtx.shadowBlur = 0;
      petalCtx.restore();
    }
  }

  function startPetals() {
    if (reduceMotion || petalCanvas) { return; }
    particleMode = PARTICLE_MODES[animeSub] || PARTICLE_MODES.onepiece;
    petalCanvas = document.createElement("canvas");
    petalCanvas.id = "petals";
    petalCanvas.setAttribute("aria-hidden", "true");
    petalCtx = petalCanvas.getContext("2d");
    if (!petalCtx) {
      /* No 2d context (canvas blocked or unsupported): drawPetals would
         throw on its first frame and the dead canvas left in
         petalCanvas would block every later retry. Skip the petals;
         the theme itself has already applied. */
      petalCanvas = null;
      return;
    }
    document.body.appendChild(petalCanvas);
    resizePetals();
    window.addEventListener("resize", resizePetals);
    petals = [];
    for (var i = 0; i < particleMode.count; i++) { petals.push(newPetal(true)); }
    var last = performance.now();
    function frame(now) {
      var dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      drawPetals(dt, now / 1000);
      petalRaf = requestAnimationFrame(frame);
    }
    petalRaf = requestAnimationFrame(frame);
  }

  function restartPetals() {
    stopPetals();
    startPetals();
  }

  function stopPetals() {
    if (petalRaf) { cancelAnimationFrame(petalRaf); petalRaf = 0; }
    window.removeEventListener("resize", resizePetals);
    if (petalCanvas && petalCanvas.parentNode) { petalCanvas.parentNode.removeChild(petalCanvas); }
    petalCanvas = null;
    petalCtx = null;
    petals = [];
  }

  /* ---------- optional JJK portrait art ----------
     If assets/img/profile-jjk.jpg exists next to profile-anime.jpg,
     it becomes the JJK-mode portrait automatically; otherwise JJK
     mode falls back to the curse-tinted photo. */
  (function initJjkArt() {
    var card = document.querySelector(".portrait-card");
    var ref = document.querySelector(".profile-anime");
    if (!card || !ref) { return; }
    var src = ref.getAttribute("src");
    if (!src || src.indexOf("profile-anime.jpg") === -1) { return; }
    var img = document.createElement("img");
    img.className = "profile-jjk";
    img.alt = ""; /* decorative duplicate of the labelled portrait */
    img.setAttribute("aria-hidden", "true");
    /* Same intrinsic size and async decoding as the static
       profile-anime img beside it, so the browser reserves the
       right box instead of guessing until the file arrives. */
    img.width = 1164;
    img.height = 1200;
    img.decoding = "async";
    /* Only anime/JJK mode ever shows this art, but the eager load
       fetched its 91KB on every home/about visit, light theme
       included. Lazy loading defers it until the portrait is
       actually displayed, like the static profile-anime img. */
    img.loading = "lazy";
    img.addEventListener("load", function () {
      card.classList.add("has-jjk-art");
    });
    img.src = src.replace("profile-anime.jpg", "profile-jjk.jpg");
    card.insertBefore(img, ref);
  })();

  /* ---------- pill nav: hide on scroll down, show on scroll up ---------- */
  var nav = document.querySelector(".pill-nav");
  var lastY = window.scrollY || 0;
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || 0;
    if (nav) {
      if (y > 140 && y > lastY + 4) {
        nav.classList.add("nav-hidden");
      } else if (y < lastY - 4 || y <= 140) {
        nav.classList.remove("nav-hidden");
      }
    }
    lastY = y;
    ticking = false;
  }

  window.addEventListener("scroll", function () {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });

  /* ---------- reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

  /* ---------- boot ---------- */
  initTheme();
})();
