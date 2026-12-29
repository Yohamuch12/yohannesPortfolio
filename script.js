// 1. Scroll reveal animation
const sections = document.querySelectorAll("section");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  sections.forEach((section) => observer.observe(section));
} else {
  sections.forEach((section) => section.classList.add("visible"));
}

// 2. Mobile menu toggle
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// 3. Live English / Amharic language switcher
const langToggle = document.getElementById("langToggle");
let currentLang = "en";

if (langToggle) {
  langToggle.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "am" : "en";
    document.documentElement.lang = currentLang;
    langToggle.textContent = currentLang === "en" ? "አማርኛ" : "English";

    document.querySelectorAll("[data-en][data-am]").forEach((el) => {
      el.textContent = el.getAttribute(`data-${currentLang}`);
    });
  });
}

// 4. Interactive Page Brief & Turnaround Estimator -> Telegram
const pageTypeSelect = document.getElementById("pageType");
const addonChecks = document.querySelectorAll(".addon-check");
const turnaroundOutput = document.getElementById("turnaroundOutput");
const sendBriefBtn = document.getElementById("sendBriefBtn");

function updateBriefLink() {
  if (!pageTypeSelect || !turnaroundOutput || !sendBriefBtn) return;

  const selectedOption = pageTypeSelect.options[pageTypeSelect.selectedIndex];
  const pageName = selectedOption.value;
  const days = selectedOption.getAttribute("data-days") || "2–4 Days";

  const selectedAddons = Array.from(addonChecks)
    .filter((box) => box.checked)
    .map((box) => box.value);

  turnaroundOutput.textContent = days;

  const addonText =
    selectedAddons.length > 0 ? selectedAddons.join(", ") : "Standard setup";

  const message = `Selam Yohannes, I would like a quote for:\n- Page Type: ${pageName}\n- Features: ${addonText}\n- Target Turnaround: ${days}`;
  sendBriefBtn.href = `https://t.me/+251988983822?text=${encodeURIComponent(
    message
  )}`;
}

if (pageTypeSelect) {
  pageTypeSelect.addEventListener("change", updateBriefLink);
  addonChecks.forEach((box) => box.addEventListener("change", updateBriefLink));
  updateBriefLink();
}

// 5. Dynamic copyright year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}