const translations = {
  en: {
    footer_services: "Services",
    footer_about: "About",
    hero_badge: "Simple IT Consulting",
    hero_title: "Optimal IT Solutions<br>for Your Business",
    hero_desc: "Pragmatic, solution-oriented technology consulting and full-stack software engineering with optimal results for your projects – based in Vienna, Austria.",
    hero_cta: "Get in Touch",
    services_title: "Our Services",
    s1_tag: "Strategy", s1_title: "Business Analysis",
    s1_desc: "Analyzing your business needs, creating a roadmap and kickstarting the project that reaches the identified goals.",
    s2_tag: "Architecture", s2_title: "Solution Design",
    s2_desc: "Choosing and evaluating the right technology depending on your requirements (as stable and current as possible without losing focus of what is already there and working).",
    s3_tag: "Management", s3_title: "Roadmap Creation",
    s3_desc: "Drafting a timetable, resource allocation plan, stakeholder presentation and implementing methodology for perpetual communication.",
    s4_tag: "Engineering", s4_title: "Development & DevOps",
    s4_desc: "Actively coding the solution as equal part of the team using agile methodology with the „Full-stack“ approach. Continuous Deployment to deliver every stage of your product up-to-date.",
    s5_tag: "Core Value", s5_title: "Simplicity",
    s5_desc: "<strong>Simple solutions:</strong> keeping track of scope and goals to avoid over-engineering and maintaining agility.",
    s6_tag: "Assurance", s6_title: "Quality Control",
    s6_desc: "Implementing quality control tech- and methodwise to guarantee robust production releases.",
    s7_tag: "Advisory", s7_title: "IT Consulting",
    s7_desc: "Evaluating and if necessary adapting current practices, legacy systems, and IT workflows in your company.",
    s8_tag: "Leadership", s8_title: "Team Lead",
    s8_desc: "Leading, mentoring, and enabling the engineering team to reach target deadlines and desired goals.",
    s9_tag: "Governance", s9_title: "Documentation & Sustainability",
    s9_desc: "Keeping track of progress and creating long-lasting, stable technical documentation so new members join seamlessly and stakeholders always have clarity.",
    cookie_title: "Cookie Notice",
    cookie_desc: 'We only use essential technical storage (e.g. your theme and language preference) to ensure the website functions properly. No marketing or tracking cookies are used. <a href="about.html#privacy">Privacy Policy</a>.',
    cookie_accept: "Accept All",
    cookie_decline: "Essential Only"
  },
  de: {
    footer_services: "Leistungen",
    footer_about: "Impressum",
    hero_badge: "Simple IT Consulting",
    hero_title: "Optimale IT-Lösungen<br>für Ihr Unternehmen",
    hero_desc: "Pragmatische, lösungsorientierte IT-Beratung und Full-Stack-Softwareentwicklung mit optimalen Ergebnissen für Ihre Projekte – aus Wien, Österreich.",
    hero_cta: "Kontakt aufnehmen",
    services_title: "Leistungen",
    s1_tag: "Strategie", s1_title: "Business-Analyse",
    s1_desc: "Analyse Ihrer geschäftlichen Anforderungen, Erstellung einer Roadmap und Kickstart für das Projekt zur Erreichung Ihrer Ziele.",
    s2_tag: "Architektur", s2_title: "Solution Design",
    s2_desc: "Auswahl und Evaluierung der passenden Technologie für Ihre Anforderungen – so stabil und modern wie möglich, ohne Bewährtes aus den Augen zu verlieren.",
    s3_tag: "Management", s3_title: "Roadmap-Erstellung",
    s3_desc: "Erstellung von Zeit- und Ressourcenplänen, Stakeholder-Präsentationen sowie Methoden für laufende Kommunikation.",
    s4_tag: "Entwicklung", s4_title: "Development & DevOps",
    s4_desc: "Aktive Umsetzung als gleichwertiger Teil des Teams nach agilen Methoden im „Full-Stack“-Ansatz. Continuous Deployment für stets aktuelle Releases.",
    s5_tag: "Kernwert", s5_title: "Einfachheit",
    s5_desc: "<strong>Einfache Lösungen:</strong> Scope und Ziele im Blick behalten, Over-Engineering vermeiden und agil bleiben.",
    s6_tag: "Qualität", s6_title: "Qualitätssicherung",
    s6_desc: "Umsetzung technischer und methodischer Qualitätskontrolle für zuverlässige Produktions-Releases.",
    s7_tag: "Beratung", s7_title: "IT-Consulting",
    s7_desc: "Bewertung und bei Bedarf Anpassung bestehender Prozesse, Legacy-Systeme und IT-Workflows in Ihrem Unternehmen.",
    s8_tag: "Führung", s8_title: "Team Lead",
    s8_desc: "Führung, Mentoring und Unterstützung des Entwicklerteams zur zuverlässigen Erreichung der Projektziele.",
    s9_tag: "Nachhaltigkeit", s9_title: "Dokumentation & Nachhaltigkeit",
    s9_desc: "Fortschrittsdokumentation und langfristig stabile technische Unterlagen, damit neue Teammitglieder schnell einsteigen und Stakeholder jederzeit Klarheit haben.",
    cookie_title: "Cookie-Hinweis",
    cookie_desc: 'Wir verwenden nur technisch notwendigen Speicher (z. B. für Design- und Sprachauswahl), damit die Website funktioniert. Es werden keine Marketing- oder Tracking-Cookies eingesetzt. <a href="about.html#privacy">Datenschutz</a>.',
    cookie_accept: "Alle akzeptieren",
    cookie_decline: "Nur notwendige"
  }
};

function applyLang(lang) {
  localStorage.setItem("lang", lang);
  document.documentElement.lang = lang === "de" ? "de-AT" : "en-GB";
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (translations[lang] && translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });
  initEmailLinks();
}

function initTheme() {
  const savedTheme = localStorage.getItem("theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  const themeSwitch = document.getElementById("theme-switch");
  if (themeSwitch) {
    themeSwitch.checked = savedTheme === "dark";
    themeSwitch.addEventListener("change", () => {
      const next = themeSwitch.checked ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
    });
  }
}

function initLangSwitcher() {
  const savedLang = localStorage.getItem("lang") || "en";
  applyLang(savedLang);

  document.addEventListener("click", (e) => {
    if (e.target.closest(".lang-switcher")) {
      const current = localStorage.getItem("lang") || "en";
      applyLang(current === "en" ? "de" : "en");
    }
  });
}

function initYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

function initCookieBanner() {
  const banner = document.getElementById("cookie-banner");
  if (!banner) return;
  if (!localStorage.getItem("cookie-consent")) {
    setTimeout(() => banner.classList.add("show"), 800);
  }
  const dismiss = (status) => {
    localStorage.setItem("cookie-consent", status);
    banner.classList.remove("show");
  };
  document.getElementById("cookie-accept")?.addEventListener("click", () => dismiss("accepted"));
  document.getElementById("cookie-decline")?.addEventListener("click", () => dismiss("essential"));
}

async function loadPartial(id, file) {
  const target = document.getElementById(id);
  if (!target) return;
  const res = await fetch(file);
  if (res.ok) target.innerHTML = await res.text();
}

document.addEventListener("DOMContentLoaded", async () => {
  await Promise.all([
    loadPartial("site-header", "header.html"),
    loadPartial("site-footer", "footer.html")
  ]);
  initTheme();
  initLangSwitcher();
  initEmailLinks();
  initYear();
  initCookieBanner();
});

function initEmailLinks() {
  const user = "alexander.franiak";
  const domain = "thinkit.at";
  const address = `${user}@${domain}`;

  document.querySelectorAll(".email-link").forEach((el) => {
    el.setAttribute("href", `mailto:${address}`);
    if (el.classList.contains("email-text")) {
      el.textContent = address;
    }
  });
}