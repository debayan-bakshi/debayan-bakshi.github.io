// Mobile navigation menu
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close the menu after selecting a section (useful on phones)
document.querySelectorAll("#navigation a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Image viewer for certificates and photos
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");
let lastFocused = null;

function openLightbox(link) {
  lastFocused = link;
  lightboxImg.setAttribute("src", link.getAttribute("href"));
  lightboxImg.setAttribute("alt", link.dataset.caption || "");
  lightboxCaption.textContent = link.dataset.caption || "";
  lightbox.classList.add("open");
  document.body.style.overflow = "hidden";
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightboxImg.removeAttribute("src");
  document.body.style.overflow = "";
  if (lastFocused) lastFocused.focus();
}

document.querySelectorAll("[data-lightbox]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    openLightbox(link);
  });
});
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
lightboxClose.addEventListener("click", closeLightbox);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
});

// Automatically display the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// Light / dark switch
document.getElementById("themeToggle").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// Fade sections in as they are scrolled to, and highlight the current one in the menu
if ("IntersectionObserver" in window) {
  const fade = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); fade.unobserve(entry.target); }
    });
  }, { rootMargin: "0px 0px -60px 0px" });
  document.querySelectorAll(".section-heading, .about-grid, .news-list li, .interest-card, .project-row, .timeline-item, .skill-group, .beyond-card, .shot").forEach((el) => {
    el.classList.add("reveal");
    fade.observe(el);
  });

  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll("#navigation a").forEach((a) => a.classList.toggle("current", a.getAttribute("href") === "#" + entry.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section").forEach((s) => spy.observe(s));
}

// No pinch zoom on pictures in iPhone Safari, which may ignore the CSS rule
["gesturestart", "gesturechange"].forEach((type) => {
  document.addEventListener(type, (event) => {
    if (event.target.closest("img, .lightbox")) event.preventDefault();
  }, { passive: false });
});
