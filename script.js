const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark") root.dataset.theme = "dark";
function updateThemeButton() {
  const dark = root.dataset.theme === "dark";
  themeToggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  themeToggle.querySelector(".theme-icon").textContent = dark ? "☀" : "◐";
}
updateThemeButton();
themeToggle.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("portfolio-theme", root.dataset.theme);
  updateThemeButton();
});
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  menuButton.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
  navLinks.classList.toggle("is-open", !open);
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation");
  navLinks.classList.remove("is-open");
}));
const cards = [...document.querySelectorAll(".project-card")];
const filters = [...document.querySelectorAll(".filter-button")];
const searchInput = document.getElementById("project-search");
let activeFilter = "all";
function filterProjects() {
  const query = searchInput.value.trim().toLowerCase();
  cards.forEach(card => {
    const matchesCategory = activeFilter === "all" || card.dataset.category.split(" ").includes(activeFilter);
    const matchesSearch = !query || card.textContent.toLowerCase().includes(query);
    card.classList.toggle("is-hidden", !(matchesCategory && matchesSearch));
  });
}
filters.forEach(button => button.addEventListener("click", () => {
  activeFilter = button.dataset.filter;
  filters.forEach(item => {
    const active = item === button;
    item.classList.toggle("is-active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  filterProjects();
}));
searchInput.addEventListener("input", filterProjects);
document.addEventListener("keydown", event => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});
const dialog = document.getElementById("project-dialog");
const dialogTitle = document.getElementById("dialog-title");
const dialogDescription = document.getElementById("dialog-description");
const dialogKicker = document.getElementById("dialog-kicker");
const dialogFeatures = document.getElementById("dialog-features");
const dialogTags = document.getElementById("dialog-tags");
const dialogLink = document.getElementById("dialog-link");
document.querySelectorAll(".quick-view").forEach(button => button.addEventListener("click", () => {
  const card = button.closest(".project-card");
  dialogTitle.textContent = card.querySelector("h3").textContent;
  dialogKicker.textContent = card.querySelector(".project-topline").textContent.trim();
  dialogDescription.textContent = card.querySelector(".project-body > p").textContent;
  dialogFeatures.replaceChildren(...[...card.querySelectorAll(".project-highlights li")].map(item => {
    const li = document.createElement("li");
    li.textContent = item.textContent;
    return li;
  }));
  dialogTags.replaceChildren(...[...card.querySelectorAll(".tag-row span")].map(item => {
    const tag = document.createElement("span");
    tag.textContent = item.textContent;
    return tag;
  }));
  const repo = card.querySelector('a[href*="github.com"]');
  dialogLink.hidden = !repo;
  if (repo) dialogLink.href = repo.href;
  dialog.showModal();
}));
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
cards.forEach(card => card.addEventListener("pointermove", event => {
  const box = card.getBoundingClientRect();
  card.style.setProperty("--pointer-x", ((event.clientX - box.left) / box.width * 100) + "%");
  card.style.setProperty("--pointer-y", ((event.clientY - box.top) / box.height * 100) + "%");
}));
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("contact-form").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent("Portfolio enquiry from " + data.get("name"));
  const body = encodeURIComponent(["Name: " + data.get("name"), "Email: " + data.get("email"), "", data.get("message")].join(String.fromCharCode(10)));
  window.location.href = "mailto:shawsrishti61@gmail.com?subject=" + subject + "&body=" + body;
});
const progressBar = document.getElementById("reading-progress-bar");
const backToTop = document.getElementById("back-to-top");
function updateScrollState() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (maxScroll > 0 ? window.scrollY / maxScroll * 100 : 0) + "%";
  backToTop.classList.toggle("is-visible", window.scrollY > 500);
}
window.addEventListener("scroll", updateScrollState, { passive: true });
window.addEventListener("resize", updateScrollState);
updateScrollState();
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  }), { threshold: 0.12 });
  document.querySelectorAll(".section-head,.project-card,.toolkit-card,.timeline-item,.recognition-row,.intro-content")
    .forEach(item => { item.classList.add("reveal"); observer.observe(item); });
  document.documentElement.classList.add("reveal-ready");
}
