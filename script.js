const root = document.documentElement;
const body = document.body;
const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const themeToggle = document.querySelector("[data-theme-toggle]");
const year = document.querySelector("[data-year]");
const filterButtons = [...document.querySelectorAll("[data-filter]")];
const projectList = document.querySelector("[data-project-list]");
const canvas = document.querySelector("[data-hero-canvas]");
const portfolioData = window.PORTFOLIO_DATA;

if (year) {
  year.textContent = new Date().getFullYear();
}

function setText(selector, value) {
  if (!value) return;
  document.querySelectorAll(selector).forEach((element) => {
    element.textContent = value;
  });
}

function setMeta(name, content) {
  if (!content) return;
  const meta = document.querySelector(`meta[name="${name}"]`);
  if (meta) {
    meta.setAttribute("content", content);
  }
}

function createProjectCard(project) {
  const card = document.createElement("article");
  card.className = "project-card";
  card.dataset.category = project.category;

  const tags = project.stack.map((item) => `<li>${item}</li>`).join("");
  const projectUrl = project.url || portfolioData.githubUrl;

  card.innerHTML = `
    <div class="project-media ${project.visual}" aria-hidden="true">
      <span></span>
      <span></span>
      <span></span>
    </div>
    <div class="project-content">
      <p class="project-type">${project.type}</p>
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <ul class="tag-list" aria-label="Tech stack">${tags}</ul>
      <div class="project-links">
        <a href="${projectUrl}" target="_blank" rel="noreferrer">코드</a>
        <a href="#contact">문의</a>
      </div>
    </div>
  `;

  return card;
}

function applyPortfolioData() {
  if (!portfolioData) return;

  document.title = `${portfolioData.displayName} | Portfolio`;
  setMeta("description", portfolioData.metaDescription);
  setText("[data-profile='displayName']", portfolioData.displayName);
  setText("[data-profile='heroLead']", portfolioData.heroLead);

  document.querySelectorAll("[data-github-url]").forEach((link) => {
    link.href = portfolioData.githubUrl;
  });

  const avatar = document.querySelector("[data-profile-avatar]");
  if (avatar) {
    avatar.src = portfolioData.avatarUrl;
    avatar.alt = `${portfolioData.displayName} GitHub avatar`;
  }

  const contactPrimary = document.querySelector("[data-contact-primary]");
  if (contactPrimary) {
    if (portfolioData.contactEmail) {
      contactPrimary.href = `mailto:${portfolioData.contactEmail}`;
      contactPrimary.innerHTML = '<i data-lucide="mail"></i>이메일 보내기';
    } else {
      contactPrimary.href = portfolioData.githubUrl;
      contactPrimary.innerHTML = '<i data-lucide="send"></i>GitHub로 연락';
    }
  }

  if (projectList && portfolioData.projects?.length) {
    projectList.replaceChildren(...portfolioData.projects.map(createProjectCard));
  }
}

applyPortfolioData();

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme) {
  root.dataset.theme = savedTheme;
}

function refreshIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function setThemeIcon() {
  if (!themeToggle) return;
  const isDark = root.dataset.theme === "dark";
  themeToggle.innerHTML = `<i data-lucide="${isDark ? "moon" : "sun"}"></i>`;
  themeToggle.setAttribute("aria-label", isDark ? "밝은 테마로 전환" : "어두운 테마로 전환");
  refreshIcons();
}

setThemeIcon();
window.addEventListener("load", refreshIcons);

themeToggle?.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = nextTheme;
  localStorage.setItem("portfolio-theme", nextTheme);
  setThemeIcon();
});

menuToggle?.addEventListener("click", () => {
  const isOpen = body.classList.toggle("nav-open");
  menuToggle.setAttribute("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");
  menuToggle.innerHTML = `<i data-lucide="${isOpen ? "x" : "menu"}"></i>`;
  refreshIcons();
});

nav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    body.classList.remove("nav-open");
    menuToggle?.setAttribute("aria-label", "메뉴 열기");
    if (menuToggle) {
      menuToggle.innerHTML = '<i data-lucide="menu"></i>';
      refreshIcons();
    }
  }
});

window.addEventListener("scroll", () => {
  header?.classList.toggle("scrolled", window.scrollY > 8);
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    const projectCards = [...document.querySelectorAll("[data-category]")];

    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });

    projectCards.forEach((card) => {
      const categories = card.dataset.category?.split(" ") ?? [];
      card.classList.toggle("is-hidden", filter !== "all" && !categories.includes(filter));
    });
  });
});

const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".site-nav a")];

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const activeLink = navLinks.find((link) => link.getAttribute("href") === `#${entry.target.id}`);
      navLinks.forEach((link) => link.classList.toggle("active", link === activeLink));
    });
  },
  { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
);

sections.forEach((section) => observer.observe(section));

function initHeroCanvas() {
  if (!canvas) return;

  const context = canvas.getContext("2d");
  if (!context) return;

  let width = 0;
  let height = 0;
  let points = [];
  let animationFrame = 0;

  function resize() {
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    canvas.width = width * pixelRatio;
    canvas.height = height * pixelRatio;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    const count = width < 720 ? 36 : 58;
    points = Array.from({ length: count }, (_, index) => ({
      x: (width / count) * index + Math.random() * 40,
      y: Math.random() * height,
      speed: 0.18 + Math.random() * 0.32,
      size: 1.5 + Math.random() * 2.6,
      phase: Math.random() * Math.PI * 2,
    }));
  }

  function draw() {
    context.clearRect(0, 0, width, height);

    const isDark = root.dataset.theme === "dark";
    const dotColor = isDark ? "rgba(50, 194, 157, 0.75)" : "rgba(14, 143, 115, 0.65)";
    const lineColor = isDark ? "rgba(255, 122, 88, 0.22)" : "rgba(241, 93, 63, 0.22)";

    points.forEach((point, index) => {
      point.y -= point.speed;
      point.x += Math.sin(point.phase) * 0.12;
      point.phase += 0.012;

      if (point.y < -20) {
        point.y = height + 20;
      }

      for (let next = index + 1; next < points.length; next += 1) {
        const target = points[next];
        const distance = Math.hypot(point.x - target.x, point.y - target.y);
        if (distance < 135) {
          context.strokeStyle = lineColor;
          context.globalAlpha = 1 - distance / 135;
          context.beginPath();
          context.moveTo(point.x, point.y);
          context.lineTo(target.x, target.y);
          context.stroke();
        }
      }

      context.globalAlpha = 1;
      context.fillStyle = dotColor;
      context.beginPath();
      context.arc(point.x, point.y, point.size, 0, Math.PI * 2);
      context.fill();
    });

    animationFrame = requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener("resize", resize);
  window.addEventListener("beforeunload", () => cancelAnimationFrame(animationFrame));
}

initHeroCanvas();
