const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark" || savedTheme === "light") root.dataset.theme = savedTheme;
function updateThemeButton() {
  const dark = root.dataset.theme === "dark";
  themeToggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  themeToggle.querySelector(".theme-icon").textContent = dark ? "☀" : "☾";
  document.querySelector('meta[name="theme-color"]').content = dark ? "#090b0a" : "#f4f5f1";
}
updateThemeButton();
themeToggle.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("portfolio-theme", root.dataset.theme);
  updateThemeButton();
});

const commandDialog = document.getElementById("command-dialog");
const commandSearch = document.getElementById("command-search");
const commandItems = [...document.querySelectorAll("#command-list a")];
function openCommandPalette() {
  if (!commandDialog.open) commandDialog.showModal();
  commandSearch.value = "";
  commandItems.forEach(item => item.hidden = false);
  requestAnimationFrame(() => commandSearch.focus());
}
document.querySelectorAll("[data-command-open]").forEach(button => button.addEventListener("click", openCommandPalette));
document.querySelector(".command-close").addEventListener("click", () => commandDialog.close());
commandDialog.addEventListener("click", event => {
  if (event.target === commandDialog) commandDialog.close();
});
commandItems.forEach(item => item.addEventListener("click", () => commandDialog.close()));
commandSearch.addEventListener("input", () => {
  const query = commandSearch.value.trim().toLowerCase();
  commandItems.forEach(item => item.hidden = !item.textContent.toLowerCase().includes(query) && !item.dataset.command.includes(query));
});
document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    commandDialog.open ? commandDialog.close() : openCommandPalette();
  }
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName) && !commandDialog.open) {
    event.preventDefault();
    searchInput.focus();
    document.getElementById("work").scrollIntoView({ behavior: "smooth" });
  }
});

const cards = [...document.querySelectorAll(".project-card")];
const filters = [...document.querySelectorAll(".filter-button")];
const searchInput = document.getElementById("project-search");
const resultLabel = document.getElementById("project-result");
const projectGrid = document.querySelector(".project-grid");
const viewButtons = [...document.querySelectorAll(".view-button")];
let activeFilter = "all";
function filterProjects() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;
  cards.forEach(card => {
    const matchesCategory = activeFilter === "all" || card.dataset.category.split(" ").includes(activeFilter);
    const matchesSearch = !query || card.textContent.toLowerCase().includes(query);
    const visible = matchesCategory && matchesSearch;
    card.classList.toggle("is-hidden", !visible);
    if (visible) visibleCount++;
  });
  resultLabel.textContent = visibleCount ? "Showing " + visibleCount + " of " + cards.length + " projects" : "No projects match that search";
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
viewButtons.forEach(button => button.addEventListener("click", () => {
  const listView = button.dataset.view === "list";
  projectGrid.classList.toggle("is-list", listView);
  viewButtons.forEach(item => {
    const active = item === button;
    item.classList.toggle("is-active", active);
    item.setAttribute("aria-pressed", String(active));
  });
}));
filterProjects();

const projectDialog = document.getElementById("project-dialog");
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
  projectDialog.showModal();
}));
projectDialog.addEventListener("click", event => {
  if (event.target === projectDialog) projectDialog.close();
});
document.querySelector(".project-dialog .dialog-close").addEventListener("click", () => projectDialog.close());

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
  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  }), { threshold: 0.12 });
  document.querySelectorAll(".section-head,.project-card,.toolkit-card,.timeline-item,.intro-content")
    .forEach(item => { item.classList.add("reveal"); revealObserver.observe(item); });
  document.documentElement.classList.add("reveal-ready");

  const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll(".nav-dock a").forEach(link => {
        const active = link.getAttribute("href") === "#" + entry.target.id;
        link.classList.toggle("is-current", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }
  }), { rootMargin: "-35% 0px -55% 0px" });
  document.querySelectorAll("main section[id]").forEach(section => sectionObserver.observe(section));
}

document.querySelectorAll(".nav-dock a").forEach(link => link.addEventListener("click", () => {
  if (commandDialog.open) commandDialog.close();
}));
