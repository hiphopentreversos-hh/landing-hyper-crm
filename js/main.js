(function () {
  "use strict";

  var CONFIG = window.CRM_CONFIG || {};
  var DICT = window.I18N || {};
  var LANGS = ["es", "en"];
  var STORAGE_KEY = "crm-landing-lang";

  // ---------- Idioma ----------
  function readSavedLang() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function saveLang(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* sin storage: no pasa nada */ }
  }
  function initialLang() {
    var fromUrl = new URLSearchParams(location.search).get("lang");
    if (LANGS.indexOf(fromUrl) !== -1) return fromUrl;
    var saved = readSavedLang();
    if (LANGS.indexOf(saved) !== -1) return saved;
    if (CONFIG.followBrowserLang) {
      var nav = (navigator.language || "").slice(0, 2).toLowerCase();
      if (LANGS.indexOf(nav) !== -1) return nav;
    }
    return CONFIG.defaultLang || "es";
  }

  function fill(str) {
    return String(str).replace(/\{product\}/g, CONFIG.productName || "");
  }

  function applyLang(lang) {
    var t = DICT[lang] || DICT.es || {};
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (!(key in t)) return;
      if (/_html$/.test(key)) el.innerHTML = fill(t[key]);
      else el.textContent = fill(t[key]);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (key in t) el.setAttribute("aria-label", fill(t[key]));
    });
    document.querySelectorAll("[data-product]").forEach(function (el) {
      el.textContent = CONFIG.productName || "";
    });

    if (t["meta.title"]) document.title = fill(t["meta.title"]);
    var desc = document.querySelector('meta[name="description"]');
    if (desc && t["meta.desc"]) desc.setAttribute("content", fill(t["meta.desc"]));

    document.querySelectorAll(".lang__btn").forEach(function (b) {
      var on = b.getAttribute("data-lang") === lang;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  document.querySelectorAll(".lang__btn").forEach(function (b) {
    b.addEventListener("click", function () {
      var lang = b.getAttribute("data-lang");
      saveLang(lang);
      applyLang(lang);
    });
  });

  // ---------- Destinos de los CTA ----------
  function setLinks(selector, url) {
    document.querySelectorAll(selector).forEach(function (a) {
      a.setAttribute("href", url);
      if (/^https?:/.test(url)) { a.target = "_blank"; a.rel = "noopener"; }
    });
  }
  setLinks('[data-cta="demo"]', CONFIG.demoUrl || "#demo");
  setLinks('[data-cta="whatsapp"]', CONFIG.whatsappUrl || "#demo");

  // "Prueba gratis" (o "Suscribirme" con el link de pago de Stripe) e
  // "Iniciar sesión" solo aparecen si hay URL configurada. Con cualquiera de
  // los dos, la demo pasa a botón secundario (como en la referencia) y se
  // ocultan los botones de reemplazo (.js-nosignup).
  // Botones de cada plan: link de pago de Stripe, o la demo si falta.
  var PLANS = CONFIG.plans || {};
  var hasPlans = false;
  document.querySelectorAll("[data-plan]").forEach(function (a) {
    var url = PLANS[a.getAttribute("data-plan")];
    if (url) hasPlans = true;
    a.setAttribute("href", url || CONFIG.demoUrl || "#demo");
    if (/^https?:/.test(url || CONFIG.demoUrl || "")) { a.target = "_blank"; a.rel = "noopener"; }
  });

  var signupUrl = CONFIG.signupUrl || CONFIG.subscribeUrl || (hasPlans ? "#planes" : "");
  if (signupUrl) {
    if (!CONFIG.signupUrl) {
      // Pago directo o planes: cambia la clave de texto antes de aplicar el idioma.
      var suffix = signupUrl === "#planes" ? ".seeplans" : ".subscribe";
      document.querySelectorAll('[data-cta="signup"]').forEach(function (a) {
        a.setAttribute("data-i18n", a.getAttribute("data-i18n").replace(/\.signup$/, suffix));
      });
    }
    setLinks('[data-cta="signup"]', signupUrl);
    document.querySelectorAll('[data-cta="signup"]').forEach(function (a) { a.hidden = false; });
    document.querySelectorAll('.btn[data-cta="demo"]').forEach(function (a) {
      a.classList.remove("btn--primary");
      a.classList.add("btn--outline");
    });
    document.querySelectorAll(".js-nosignup").forEach(function (el) { el.hidden = true; });
  }
  if (CONFIG.loginUrl) {
    setLinks('[data-cta="login"]', CONFIG.loginUrl);
    document.querySelectorAll('[data-cta="login"]').forEach(function (a) { a.hidden = false; });
  }

  // ---------- Menú móvil ----------
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // ---------- Recorrido (pestañas) ----------
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".tour__tab"));
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute("aria-controls"));
      if (panel) {
        panel.hidden = !on;
        panel.classList.toggle("is-active", on);
      }
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { selectTab(tab); });
    tab.addEventListener("keydown", function (e) {
      var next = null;
      if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
      if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (next) { e.preventDefault(); selectTab(next, true); }
    });
  });

  // ---------- Funciones con scroll fijo ----------
  // En escritorio la sección mide 3 pantallas y el escenario queda fijo:
  // según cuánto se scrolleó se muestra la función 1, 2 o 3.
  // En móvil (CSS) las tres se apilan y esto no hace nada.
  var fs = document.getElementById("fs");
  if (fs) {
    var items = fs.querySelectorAll(".fs__item");
    var dots = fs.querySelectorAll(".fs__progress li");
    var desktop = window.matchMedia("(min-width: 920px)");
    var current = -1;
    var ticking = false;

    var setStep = function (n) {
      if (n === current) return;
      current = n;
      items.forEach(function (it, i) { it.classList.toggle("is-active", i === n); });
      dots.forEach(function (d, i) { d.classList.toggle("is-active", i <= n); });
    };
    var update = function () {
      ticking = false;
      if (!desktop.matches) return;
      var r = fs.getBoundingClientRect();
      var span = r.height - window.innerHeight;
      var p = span > 0 ? Math.min(Math.max(-r.top / span, 0), 0.999) : 0;
      setStep(Math.floor(p * items.length));
    };
    var onScroll = function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    setStep(0);
    update();
  }

  // ---------- Animación de entrada ----------
  var reveals = document.querySelectorAll(".reveal");
  if (!document.documentElement.classList.contains("js-reveal")) {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  applyLang(initialLang());
})();
