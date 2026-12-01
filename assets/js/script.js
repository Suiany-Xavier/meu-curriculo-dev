/* ─── Datas dinâmicas ─────────────────────────────────────────────────────── */
const currentDate = new Date();
const currentYear = currentDate.getFullYear();
const currentMonthYear = `${String(currentDate.getMonth() + 1).padStart(2, "0")}.${currentYear}`;

document.querySelectorAll("[data-current-year]").forEach((el) => {
  el.textContent = currentYear;
});

document.querySelectorAll("[data-current-month-year]").forEach((el) => {
  el.textContent = currentMonthYear;
  el.dateTime = `${currentYear}-${String(currentDate.getMonth() + 1).padStart(2, "0")}`;
});

/* ─── Tema claro/escuro ───────────────────────────────────────────────────── */
const themeToggle = document.querySelector(".theme-toggle");
const storedTheme = localStorage.getItem("curriculo-theme");

if (storedTheme === "dark") {
  document.body.classList.add("dark");
  themeToggle?.setAttribute("aria-pressed", "true");
}

themeToggle?.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  themeToggle.setAttribute("aria-pressed", String(isDark));
  localStorage.setItem("curriculo-theme", isDark ? "dark" : "light");
});

/* ─── Reveal on scroll ────────────────────────────────────────────────────── */
const revealObserver = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target); // para de observar após revelar
      }
    });
  },
  { threshold: 0.12 },
);

document
  .querySelectorAll(".reveal")
  .forEach((el) => revealObserver.observe(el));

/* ─── Nav ativa conforme seção visível ───────────────────────────────────── */
const navLinks = document.querySelectorAll(".main-nav a");
const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) =>
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${entry.target.id}`,
        ),
      );
    });
  },
  { rootMargin: "-25% 0px -65% 0px" },
);

document
  .querySelectorAll("main section[id]")
  .forEach((section) => navObserver.observe(section));

/* ─── Menu hamburger mobile ──────────────────────────────────────────────── */
const hamburgerBtn = document.querySelector(".hamburger");
const mobileNav = document.querySelector(".mobile-nav");

function openMobileNav() {
  mobileNav?.classList.add("open");
  hamburgerBtn?.setAttribute("aria-expanded", "true");
  hamburgerBtn?.setAttribute("aria-label", "Fechar menu de navegação");
  document.body.classList.add("nav-open");
}

function closeMobileNav() {
  mobileNav?.classList.remove("open");
  hamburgerBtn?.setAttribute("aria-expanded", "false");
  hamburgerBtn?.setAttribute("aria-label", "Abrir menu de navegação");
  document.body.classList.remove("nav-open");
}

hamburgerBtn?.addEventListener("click", () => {
  const isOpen = mobileNav?.classList.contains("open");
  isOpen ? closeMobileNav() : openMobileNav();
});

// Fechar ao clicar em um link do menu mobile
mobileNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMobileNav);
});

// Fechar ao clicar no fundo escuro
mobileNav
  ?.querySelector(".mobile-nav-overlay")
  ?.addEventListener("click", closeMobileNav);

// Fechar com tecla Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMobileNav();
});
