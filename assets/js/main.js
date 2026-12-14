(function () {
  "use strict";

  /* ---------- English dictionary (Arabic is the source text in the HTML) ---------- */
  var EN = {
    "brand.name": "Daggig Trading & Investment",
    "nav.about": "About",
    "nav.vision": "Vision & Mission",
    "nav.services": "Services",
    "nav.group": "Daggig Group",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "cta.call": "Call us",
    "hero.eyebrow": "Contracting · Trading · Investment",
    "hero.title": "Daggig Trading & Investment Co. Ltd",
    "hero.lead": "A trusted partner in general contracting, import & export, logistics, and the supply of petroleum products and building materials in Sudan.",
    "hero.cta1": "Explore our services",
    "hero.cta2": "Contact us",
    "facts.years": "Years of experience",
    "facts.fields": "Integrated business lines",
    "facts.subs": "Subsidiary companies",
    "facts.branches": "Branches: Khartoum & El Obeid",
    "about.badge": "Years of work and delivery",
    "about.eyebrow": "About us",
    "about.title": "Sudanese expertise in contracting and trade for more than ten years",
    "about.p1": "Daggig Trading & Investment Co. Ltd is a Sudanese company headquartered in Khartoum, working in general contracting, trading and investment. We have delivered projects for government bodies, hospitals and residential and commercial towers, and we supply our clients with petroleum products, building materials, import & export services and logistics support.",
    "about.p2": "We rely on a specialised technical team and a network of trusted suppliers and partners, and we hold every project to clear standards of quality, safety and schedule.",
    "about.chairName": "Sir Al-Khatim Mohammed Suleiman Daggig",
    "about.chairRole": "Chairman of the Board — Founder & CEO",
    "vision.eyebrow": "Our direction",
    "vision.title": "Vision, Mission and Values",
    "vision.vTitle": "Our Vision",
    "vision.vText": "To lead in general contracting and trade and become our clients' first choice, through sustainability, innovative solutions and professional excellence in every service we deliver.",
    "vision.mTitle": "Our Mission",
    "vision.mText": "To achieve excellence by delivering high-quality, safe services that meet the demands of the work environment and our clients' needs, using the latest methods and expertise.",
    "values.quality": "Quality",
    "values.safety": "Health & Safety",
    "values.sustain": "Sustainability",
    "values.innov": "Innovative solutions",
    "values.pro": "Professionalism",
    "services.eyebrow": "Our services",
    "services.title": "Six business lines under one roof",
    "services.intro": "We give our clients integrated solutions, from supply and transport to execution and handover, saving time and keeping one standard of quality at every stage.",
    "s1.t": "General Contracting",
    "s1.d": "Construction of residential, commercial, government and healthcare buildings, from structure through finishing and handover.",
    "s2.t": "Import & Export",
    "s2.d": "Importing equipment and materials from reliable sources and exporting Sudanese products, including customs clearance and documentation.",
    "s3.t": "Logistics Support",
    "s3.d": "Transporting, storing and delivering goods and equipment to project sites across Sudan's states, safely and on time.",
    "s4.t": "Petroleum Products",
    "s4.d": "Supplying fuel and petroleum derivatives to projects, factories and institutions in steady volumes and certified quality.",
    "s5.t": "Building & Finishing Materials",
    "s5.d": "Supplying steel, cement and finishing materials to standard specifications at competitive prices, delivered to site.",
    "s6.t": "Electrical Works",
    "s6.d": "Electrical installations, distribution boards, lighting and power systems for buildings and facilities, to safety standards.",
    "group.eyebrow": "Daggig Group",
    "group.title": "Our subsidiaries",
    "group.intro": "Daggig grows through specialised companies serving vital sectors of the Sudanese economy.",
    "g1.d": "Supply and distribution of fuel and petroleum products.",
    "g2.t": "Daggig for Mining",
    "g2.d": "Investment in mining and minerals.",
    "g3.t": "Daggig Food",
    "g3.d": "Trading and supply of food products.",
    "projects.eyebrow": "Projects & clients",
    "projects.title": "Projects we are proud to have delivered for leading institutions",
    "projects.intro": "The trust of our clients in the public and private sectors is our real asset. Among the institutions and projects we have worked with:",
    "p1": "Rotana Tower",
    "p2": "Ahmed Gasim Hospital",
    "p3": "The Judiciary of Sudan",
    "p4": "Al-Baraha Hospital",
    "p5": "Nasser Extension Tower",
    "p6": "Khartoum State Water Corporation",
    "p7": "Residential homes and compounds",
    "tag.tower": "Towers",
    "tag.health": "Healthcare",
    "tag.gov": "Government",
    "tag.infra": "Infrastructure",
    "tag.res": "Residential",
    "cta.title": "Have a project or a supply request?",
    "cta.text": "Talk to our team today and we will prepare an offer that fits your needs.",
    "cta.wa": "Message us on WhatsApp",
    "cta.call2": "Call now",
    "contact.eyebrow": "Contact us",
    "contact.title": "At your service in Khartoum and El Obeid",
    "contact.phone": "Phone",
    "contact.unified": "Unified number",
    "contact.email": "Email",
    "contact.whatsapp": "WhatsApp",
    "contact.hq": "Head office — Khartoum",
    "contact.hqAddr": "Africa Street, east of Al Salam Bank",
    "contact.branch": "El Obeid branch",
    "contact.branchAddr": "El Obeid Stadium — Office No. 4",
    "footer.links": "Quick links",
    "footer.services": "Services",
    "footer.contact": "Contact",
    "footer.addr": "Sudan — Khartoum — Africa Street",
    "footer.rights": "Daggig Trading & Investment Co. Ltd. All rights reserved.",
    "footer.credits": "Photo credits: Unsplash & Wikimedia Commons"
  };

  var META = {
    ar: { title: "شركة دقق للتجارة والاستثمار المحدودة | Daggig Trading & Investment", toggle: "EN", menu: "القائمة" },
    en: { title: "Daggig Trading & Investment Co. Ltd | شركة دقق للتجارة والاستثمار", toggle: "عربي", menu: "Menu" }
  };

  var nodes = document.querySelectorAll("[data-i18n]");
  var AR = {};
  nodes.forEach(function (el) { AR[el.getAttribute("data-i18n")] = el.textContent; });

  function setLang(lang) {
    var dict = lang === "en" ? EN : AR;
    nodes.forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (dict[k] != null) el.textContent = dict[k];
    });
    var html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "en" ? "ltr" : "rtl";
    document.title = META[lang].title;
    var t = document.getElementById("langToggle");
    t.textContent = META[lang].toggle;
    t.setAttribute("aria-label", lang === "en" ? "التبديل إلى العربية" : "Switch to English");
    try { localStorage.setItem("daggig-lang", lang); } catch (e) {}
  }

  var params = new URLSearchParams(location.search);
  var initial = params.get("lang");
  if (!initial) { try { initial = localStorage.getItem("daggig-lang"); } catch (e) {} }
  if (initial === "en") setLang("en");

  document.getElementById("langToggle").addEventListener("click", function () {
    setLang(document.documentElement.lang === "en" ? "ar" : "en");
  });

  /* ---------- Header state ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() { header.classList.toggle("scrolled", window.scrollY > 40); }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.getElementById("menuToggle");
  function closeMenu() { document.body.classList.remove("menu-open"); menuBtn.setAttribute("aria-expanded", "false"); }
  menuBtn.addEventListener("click", function () {
    var open = document.body.classList.toggle("menu-open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll(".nav a").forEach(function (a) { a.addEventListener("click", closeMenu); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  /* ---------- Active nav link ---------- */
  var links = {};
  document.querySelectorAll(".nav a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && links[en.target.id]) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove("active"); });
          links[en.target.id].classList.add("active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { io.observe(s); });
  }

  /* ---------- Year ---------- */
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
