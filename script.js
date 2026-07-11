const root = document.documentElement;
const body = document.body;
const data = window.PORTFOLIO_DATA;
const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const themeToggle = document.querySelector("[data-theme-toggle]");
const projectList = document.querySelector("[data-project-list]");
const skillList = document.querySelector("[data-skill-list]");
const filterButtons = [...document.querySelectorAll("[data-filter]")];

function setProfileText(key, value) {
  document.querySelectorAll(`[data-profile="${key}"]`).forEach((element) => {
    element.textContent = value;
  });
}

function setLink(selector, href) {
  document.querySelectorAll(selector).forEach((link) => {
    link.href = href;
  });
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function renderProjects(projects) {
  if (!projectList) return;
  projectList.replaceChildren();

  projects.forEach((project) => {
    const card = createElement("article", `project-card accent-${project.accent}`);
    card.dataset.category = project.category;

    const visual = createElement("div", "project-visual");
    visual.setAttribute("aria-hidden", "true");
    visual.append(createElement("span"), createElement("span"), createElement("span"));

    const type = createElement("p", "project-type", project.type);
    const title = createElement("h3", "", project.title);
    const description = createElement("p", "project-description", project.description);

    const tagList = createElement("ul", "tag-list");
    tagList.setAttribute("aria-label", `${project.title} 기술 스택`);
    project.stack.forEach((item) => tagList.append(createElement("li", "", item)));

    const links = createElement("div", "project-links");
    const codeLink = createElement("a", "", "코드 보기");
    codeLink.href = project.url;
    codeLink.target = "_blank";
    codeLink.rel = "noreferrer";

    const contactLink = createElement("a", "", "문의하기");
    contactLink.href = "#contact";
    links.append(codeLink, contactLink);

    const content = createElement("div", "project-content");
    content.append(type, title, description, tagList, links);
    card.append(visual, content);
    projectList.append(card);
  });
}

function renderSkills(skills) {
  if (!skillList) return;
  skillList.replaceChildren();

  skills.forEach((skill) => {
    const group = createElement("article", "skill-group");
    group.append(createElement("h3", "", skill.title));

    const list = createElement("ul");
    skill.items.forEach((item) => list.append(createElement("li", "", item)));
    group.append(list);
    skillList.append(group);
  });
}

function applyData() {
  if (!data) return;

  document.title = `${data.name} | Developer Portfolio`;
  setProfileText("name", data.name);
  setProfileText("headline", data.headline);
  setProfileText("intro", data.intro);
  setProfileText("focus", data.focus);
  setProfileText("location", data.location);
  setProfileText("status", data.status);
  setProfileText("about", data.about);
  setLink('[data-profile-link="github"]', data.githubUrl);

  const avatar = document.querySelector("[data-profile-avatar]");
  if (avatar) {
    avatar.src = data.avatarUrl;
    avatar.alt = `${data.name} GitHub avatar`;
  }

  const contactLink = document.querySelector("[data-contact-link]");
  if (contactLink) {
    contactLink.href = data.email ? `mailto:${data.email}` : data.githubUrl;
    contactLink.lastChild.textContent = data.email ? "이메일 보내기" : "GitHub로 연락";
  }

  renderProjects(data.projects);
  renderSkills(data.skills);
}

function updateHeader() {
  header?.classList.toggle("scrolled", window.scrollY > 8);
}

function setThemeIcon() {
  if (!themeToggle) return;
  const isDark = root.dataset.theme === "dark";
  themeToggle.firstElementChild.textContent = isDark ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", isDark ? "밝은 테마로 전환" : "어두운 테마로 전환");
}

applyData();

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme) {
  root.dataset.theme = savedTheme;
}
setThemeIcon();
updateHeader();

document.querySelector("[data-year]").textContent = new Date().getFullYear();

themeToggle?.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = nextTheme;
  localStorage.setItem("portfolio-theme", nextTheme);
  setThemeIcon();
});

menuToggle?.addEventListener("click", () => {
  const isOpen = body.classList.toggle("nav-open");
  menuToggle.setAttribute("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");
  menuToggle.firstElementChild.textContent = isOpen ? "×" : "☰";
});

nav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    body.classList.remove("nav-open");
    menuToggle?.setAttribute("aria-label", "메뉴 열기");
    if (menuToggle?.firstElementChild) {
      menuToggle.firstElementChild.textContent = "☰";
    }
  }
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    document.querySelectorAll("[data-category]").forEach((card) => {
      const categories = card.dataset.category?.split(" ") ?? [];
      card.classList.toggle("hidden", filter !== "all" && !categories.includes(filter));
    });
  });
});

window.addEventListener("scroll", updateHeader, { passive: true });
