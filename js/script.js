/**
 * JSON-Driven Personal Portfolio — Vanilla JavaScript
 *
 * Core Data Flow:
 *   data/portfolio.json -> fetch() -> response.json() -> DOM Rendering
 *
 * Interactive Features Implemented (6):
 *   1. Dark / Light Theme Toggle (persisted via localStorage)
 *   2. Responsive Mobile Navigation Menu Toggle (with Escape-key close)
 *   3. Dynamic Project Technology Filter (generated from JSON data)
 *   4. Live Project Search (filters by title, description, or technologies)
 *   5. Active Navigation Highlighting (Scrollspy via IntersectionObserver)
 *   6. Back-to-Top Button + Copy Email Action
 */

const DATA_URL = "data/portfolio.json";
const THEME_STORAGE_KEY = "portfolio-theme-preference";

const state = {
  projects: [],
  activeTech: "All",
  searchQuery: "",
};

/* ==========================================================================
   DOM Helper Utilities
   ========================================================================== */

/**
 * Safely creates an element with optional class name and text content.
 * Using textContent prevents injecting unescaped HTML from JSON strings.
 */
function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) {
    el.className = className;
  }
  if (text !== undefined && text !== null) {
    el.textContent = String(text);
  }
  return el;
}

/**
 * Computes two-letter initials from a full name for the header brand mark.
 */
function getInitials(fullName) {
  if (!fullName || typeof fullName !== "string") {
    return "P";
  }
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/* ==========================================================================
   JSON Fetching & Error / Loading States
   ========================================================================== */

function setViewState(view, errorMessage) {
  const loadingEl = document.getElementById("loading-state");
  const errorEl = document.getElementById("error-state");
  const contentEl = document.getElementById("portfolio-content");
  const errorDetailsEl = document.getElementById("error-details");

  loadingEl.hidden = view !== "loading";
  errorEl.hidden = view !== "error";
  contentEl.hidden = view !== "ready";

  if (view === "error" && errorDetailsEl) {
    errorDetailsEl.textContent = errorMessage || "An unexpected error occurred while loading portfolio data.";
  }
}

async function loadPortfolio() {
  setViewState("loading");

  try {
    const response = await fetch(DATA_URL, { cache: "no-store" });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status} (${response.statusText || "Failed to fetch"}) while loading ${DATA_URL}.`);
    }

    const data = await response.json();

    if (!data || typeof data !== "object" || !data.personalInfo) {
      throw new Error("Invalid portfolio.json format: missing required 'personalInfo' object.");
    }

    renderPortfolio(data);
    setViewState("ready");
    initScrollSpy();
  } catch (error) {
    console.error("Portfolio loading error:", error);
    setViewState("error", error.message);
  }
}

/* ==========================================================================
   Dynamic DOM Rendering Functions
   ========================================================================== */

function renderPortfolio(data) {
  const personalInfo = data.personalInfo || {};
  const skills = Array.isArray(data.skills) ? data.skills : [];
  const projects = Array.isArray(data.projects) ? data.projects : [];
  const education = Array.isArray(data.education) ? data.education : [];
  const socialLinks = Array.isArray(data.socialLinks) ? data.socialLinks : [];

  state.projects = projects;
  state.activeTech = "All";
  state.searchQuery = "";

  renderBrandAndMeta(personalInfo);
  renderHero(personalInfo);
  renderAbout(personalInfo);
  renderSkills(skills);
  renderProjectFilters(projects);
  renderProjects(projects);
  renderEducation(education);
  renderContact(personalInfo, socialLinks);
  renderFooter(personalInfo);
}

function renderBrandAndMeta(info) {
  const fullName = info.fullName || "Personal Portfolio";
  const brandName = info.brandName || fullName;

  document.title = `${fullName} | Portfolio`;

  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription && info.tagline) {
    metaDescription.setAttribute("content", `${fullName} — ${info.tagline}`);
  }

  const brandTextEl = document.getElementById("brand-name");
  const brandMarkEl = document.querySelector(".brand-mark");
  if (brandTextEl) {
    brandTextEl.textContent = brandName;
  }
  if (brandMarkEl) {
    brandMarkEl.textContent = getInitials(fullName);
  }
}

function renderHero(info) {
  const container = document.getElementById("hero-container");
  container.replaceChildren();

  const textCol = createEl("div", "hero-copy");

  if (info.availability) {
    textCol.appendChild(createEl("p", "hero-eyebrow", info.availability));
  }

  const heading = createEl("h1", "hero-name", info.fullName || "Portfolio");
  heading.id = "hero-name";
  textCol.appendChild(heading);

  if (info.role) {
    textCol.appendChild(createEl("p", "hero-role", info.role));
  }

  if (info.tagline) {
    textCol.appendChild(createEl("p", "hero-tagline", info.tagline));
  }

  const actions = createEl("div", "hero-actions");

  const primaryCta = info.ctaPrimary || { label: "View Projects", href: "#projects" };
  const primaryLink = createEl("a", "btn btn-primary", primaryCta.label || "View Projects");
  primaryLink.href = primaryCta.href || "#projects";
  actions.appendChild(primaryLink);

  if (info.ctaSecondary && info.ctaSecondary.label) {
    const secondaryLink = createEl("a", "btn btn-secondary", info.ctaSecondary.label);
    secondaryLink.href = info.ctaSecondary.href || "#contact";
    actions.appendChild(secondaryLink);
  }

  textCol.appendChild(actions);

  const visualCol = createEl("div", "hero-visual");
  const frame = createEl("figure", "profile-frame");
  frame.style.margin = "0";

  const img = createEl("img", "profile-image");
  img.src = info.profileImage || "images/profile.jpg";
  img.alt = info.profileImageAlt || `Portrait of ${info.fullName || "the portfolio author"}`;
  img.width = 480;
  img.height = 480;
  frame.appendChild(img);
  visualCol.appendChild(frame);

  container.append(textCol, visualCol);
}

function renderAbout(info) {
  const container = document.getElementById("about-container");
  container.replaceChildren();

  const about = info.about || {};

  const storyArticle = createEl("article", "about-story");
  if (about.introduction) {
    storyArticle.appendChild(createEl("p", "about-lead", about.introduction));
  }
  if (about.background) {
    storyArticle.appendChild(createEl("p", "about-paragraph", about.background));
  }
  if (about.goals) {
    storyArticle.appendChild(createEl("h3", "about-subheading", "Goals & Focus"));
    storyArticle.appendChild(createEl("p", "about-paragraph", about.goals));
  }

  const sidebar = createEl("aside", "about-sidebar");
  sidebar.setAttribute("aria-label", "Interests and personal details");

  if (Array.isArray(about.interests) && about.interests.length > 0) {
    sidebar.appendChild(createEl("h3", "about-subheading", "Areas of Interest"));
    const list = createEl("ul", "interest-list");
    about.interests.forEach((interest) => {
      list.appendChild(createEl("li", "interest-tag", interest));
    });
    sidebar.appendChild(list);
  }

  if (info.location) {
    sidebar.appendChild(createEl("h3", "about-subheading", "Based In"));
    sidebar.appendChild(createEl("p", "about-paragraph", info.location));
  }

  container.append(storyArticle, sidebar);
}

function renderSkills(skills) {
  const container = document.getElementById("skills-container");
  container.replaceChildren();

  skills.forEach((group) => {
    const card = createEl("article", "skill-card");
    card.appendChild(createEl("h3", "skill-card-title", group.category || "Skills"));

    if (group.description) {
      card.appendChild(createEl("p", "skill-card-desc", group.description));
    }

    const itemsList = createEl("ul", "skill-items");
    const items = Array.isArray(group.items) ? group.items : [];
    items.forEach((item) => {
      const label = typeof item === "string" ? item : item.name || "";
      if (label) {
        itemsList.appendChild(createEl("li", "skill-pill", label));
      }
    });

    card.appendChild(itemsList);
    container.appendChild(card);
  });
}

function renderProjectFilters(projects) {
  const filterBar = document.getElementById("project-filters");
  filterBar.replaceChildren();

  const techSet = new Set();
  projects.forEach((project) => {
    if (Array.isArray(project.technologies)) {
      project.technologies.forEach((tech) => {
        if (typeof tech === "string" && tech.trim()) {
          techSet.add(tech.trim());
        }
      });
    }
  });

  const filterOptions = ["All", ...Array.from(techSet)];

  filterOptions.forEach((tech) => {
    const btn = createEl("button", "filter-btn", tech);
    btn.type = "button";
    const isActive = tech === state.activeTech;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));

    btn.addEventListener("click", () => {
      state.activeTech = tech;
      updateFilterButtonStates(filterBar, tech);
      applyProjectFilters();
    });

    filterBar.appendChild(btn);
  });
}

function updateFilterButtonStates(filterBar, selectedTech) {
  const buttons = filterBar.querySelectorAll(".filter-btn");
  buttons.forEach((button) => {
    const isActive = button.textContent === selectedTech;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function applyProjectFilters() {
  const query = state.searchQuery.trim().toLowerCase();

  const filtered = state.projects.filter((project) => {
    const technologies = Array.isArray(project.technologies) ? project.technologies : [];
    const matchesTech =
      state.activeTech === "All" ||
      technologies.some((tech) => String(tech).toLowerCase() === state.activeTech.toLowerCase());

    if (!matchesTech) {
      return false;
    }

    if (!query) {
      return true;
    }

    const searchableText = [
      project.title || "",
      project.description || "",
      project.type || "",
      technologies.join(" "),
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(query);
  });

  renderProjects(filtered);
}

function renderProjects(projects) {
  const container = document.getElementById("projects-container");
  const countEl = document.getElementById("projects-count");
  container.replaceChildren();

  const total = state.projects.length;
  const shown = projects.length;
  if (countEl) {
    countEl.textContent =
      shown === total
        ? `Showing all ${total} ${total === 1 ? "project" : "projects"}`
        : `Showing ${shown} of ${total} projects`;
  }

  if (projects.length === 0) {
    const emptyBox = createEl("div", "empty-projects");
    emptyBox.appendChild(
      createEl("p", "", "No projects matched your current filter or search keyword.")
    );
    const resetBtn = createEl("button", "btn btn-secondary", "Reset Filters");
    resetBtn.type = "button";
    resetBtn.addEventListener("click", () => {
      state.activeTech = "All";
      state.searchQuery = "";
      const searchInput = document.getElementById("project-search");
      if (searchInput) {
        searchInput.value = "";
      }
      updateFilterButtonStates(document.getElementById("project-filters"), "All");
      applyProjectFilters();
    });
    emptyBox.appendChild(resetBtn);
    container.appendChild(emptyBox);
    return;
  }

  projects.forEach((project) => {
    const card = createEl("article", "project-card");

    const media = createEl("div", "project-media");
    const img = createEl("img", "project-image");
    img.src = project.image || "images/project1.jpg";
    img.alt = project.imageAlt || `Preview screenshot of ${project.title || "project"}`;
    img.loading = "lazy";
    img.width = 640;
    img.height = 400;
    media.appendChild(img);

    const body = createEl("div", "project-body");

    if (project.type || project.year) {
      const meta = createEl("div", "project-meta");
      meta.appendChild(createEl("span", "", project.type || "Project"));
      if (project.year) {
        meta.appendChild(createEl("span", "", project.year));
      }
      body.appendChild(meta);
    }

    body.appendChild(createEl("h3", "project-title", project.title || "Untitled Project"));
    body.appendChild(
      createEl("p", "project-description", project.description || "Project details coming soon.")
    );

    const techList = createEl("ul", "tech-list");
    techList.setAttribute("aria-label", "Technologies used");
    const technologies = Array.isArray(project.technologies) ? project.technologies : [];
    technologies.forEach((tech) => {
      techList.appendChild(createEl("li", "tech-badge", tech));
    });
    body.appendChild(techList);

    if (project.link) {
      const footer = createEl("div", "project-footer");
      const link = createEl("a", "project-link", "View Project →");
      link.href = project.link;
      if (/^https?:\/\//i.test(project.link)) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      link.setAttribute("aria-label", `View ${project.title || "project"}`);
      footer.appendChild(link);
      body.appendChild(footer);
    }

    card.append(media, body);
    container.appendChild(card);
  });
}

function renderEducation(educationRecords) {
  const container = document.getElementById("education-container");
  container.replaceChildren();

  educationRecords.forEach((record) => {
    const card = createEl("article", "education-card");
    const dateLabel = record.dates || record.year || "";
    if (dateLabel) {
      card.appendChild(createEl("p", "education-dates", dateLabel));
    }
    card.appendChild(createEl("h3", "education-program", record.program || "Academic Program"));
    if (record.institution) {
      card.appendChild(createEl("p", "education-institution", record.institution));
    }
    if (record.description) {
      card.appendChild(createEl("p", "education-description", record.description));
    }
    container.appendChild(card);
  });
}

function renderContact(info, socialLinks) {
  const container = document.getElementById("contact-container");
  container.replaceChildren();

  const emailCard = createEl("article", "contact-card");
  emailCard.appendChild(createEl("h3", "contact-card-title", "Direct Email"));
  emailCard.appendChild(
    createEl(
      "p",
      "contact-text",
      "Feel free to reach out for project feedback, academic collaborations, or web development opportunities."
    )
  );

  if (info.email) {
    const emailRow = createEl("div", "email-row");
    const emailLink = createEl("a", "email-link", info.email);
    emailLink.href = `mailto:${info.email}`;

    const copyBtn = createEl("button", "btn btn-secondary", "Copy Email");
    copyBtn.type = "button";

    const feedback = createEl("p", "copy-feedback");
    feedback.setAttribute("aria-live", "polite");

    copyBtn.addEventListener("click", async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(info.email);
          feedback.textContent = "Email address copied to clipboard.";
        } else {
          feedback.textContent = `Email: ${info.email}`;
        }
      } catch {
        feedback.textContent = `Copy unavailable — email is ${info.email}`;
      }
      window.setTimeout(() => {
        feedback.textContent = "";
      }, 3500);
    });

    emailRow.append(emailLink, copyBtn);
    emailCard.append(emailRow, feedback);
  }

  const socialCard = createEl("article", "contact-card");
  socialCard.appendChild(createEl("h3", "contact-card-title", "Online Profiles"));

  const socialList = createEl("ul", "social-list");
  socialLinks.forEach((social) => {
    const li = createEl("li");
    const anchor = createEl("a", "social-link-item");
    anchor.href = social.url || "#contact";
    if (/^https?:\/\//i.test(anchor.href)) {
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
    }

    const platform = createEl("span", "social-platform", social.label || social.platform || "Profile");
    const handle = createEl("span", "social-handle", social.handle || social.platform || "Open →");

    anchor.append(platform, handle);
    li.appendChild(anchor);
    socialList.appendChild(li);
  });

  socialCard.appendChild(socialList);
  container.append(emailCard, socialCard);
}

function renderFooter(info) {
  const container = document.getElementById("footer-container");
  container.replaceChildren();

  const year = new Date().getFullYear();
  const holder = info.copyrightHolder || info.fullName || "Portfolio";

  const copyEl = createEl("p", "footer-copy", `© ${year} ${holder}. All rights reserved.`);
  const noteEl = createEl(
    "p",
    "footer-note",
    info.footerNote || "Built with HTML5, CSS3, Vanilla JavaScript, and JSON."
  );

  container.append(copyEl, noteEl);
}

/* ==========================================================================
   Additional Interactive Features
   ========================================================================== */

/**
 * Feature 1: Dark / Light Theme Switcher with localStorage persistence
 */
function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  const root = document.documentElement;
  const iconEl = toggleBtn.querySelector(".theme-icon");
  const labelEl = toggleBtn.querySelector(".theme-label");

  function applyTheme(theme) {
    const isDark = theme === "dark";
    root.setAttribute("data-theme", theme);
    toggleBtn.setAttribute("aria-pressed", String(isDark));
    toggleBtn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    if (iconEl) {
      iconEl.textContent = isDark ? "☀" : "☽";
    }
    if (labelEl) {
      labelEl.textContent = isDark ? "Light" : "Dark";
    }
  }

  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    savedTheme = null;
  }

  const prefersDark =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  toggleBtn.addEventListener("click", () => {
    const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  });
}

/**
 * Feature 2: Accessible Mobile Navigation Menu
 */
function initMobileMenu() {
  const menuBtn = document.getElementById("menu-toggle");
  const nav = document.getElementById("site-nav");
  const navLinks = nav.querySelectorAll(".nav-link");

  function setMenuOpen(isOpen) {
    nav.classList.toggle("is-open", isOpen);
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  }

  menuBtn.addEventListener("click", () => {
    const isCurrentlyOpen = menuBtn.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isCurrentlyOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      menuBtn.focus();
    }
  });
}

/**
 * Feature 4: Live Project Search Input
 */
function initProjectSearch() {
  const searchInput = document.getElementById("project-search");
  if (!searchInput) {
    return;
  }

  searchInput.addEventListener("input", (event) => {
    state.searchQuery = event.target.value;
    applyProjectFilters();
  });
}

/**
 * Feature 5: Active Navigation Highlighting (Scrollspy)
 */
let scrollSpyObserver = null;

function initScrollSpy() {
  const sections = document.querySelectorAll("#portfolio-content > section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  if (!("IntersectionObserver" in window) || sections.length === 0) {
    return;
  }

  if (scrollSpyObserver) {
    scrollSpyObserver.disconnect();
  }

  const linkById = new Map();
  navLinks.forEach((link) => {
    const hash = link.getAttribute("href");
    if (hash && hash.startsWith("#")) {
      linkById.set(hash.slice(1), link);
    }
  });

  scrollSpyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => link.classList.remove("active"));
          const activeLink = linkById.get(entry.target.id);
          if (activeLink) {
            activeLink.classList.add("active");
          }
        }
      });
    },
    {
      rootMargin: "-30% 0px -55% 0px",
      threshold: 0,
    }
  );

  sections.forEach((section) => scrollSpyObserver.observe(section));
}

/**
 * Feature 6: Smooth Back-to-Top Button
 */
function initBackToTop() {
  const backToTopBtn = document.getElementById("back-to-top");
  if (!backToTopBtn) {
    return;
  }

  function updateVisibility() {
    backToTopBtn.hidden = window.scrollY < 320;
  }

  window.addEventListener("scroll", updateVisibility, { passive: true });
  updateVisibility();

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ==========================================================================
   Application Initialization
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initMobileMenu();
  initProjectSearch();
  initBackToTop();

  const retryBtn = document.getElementById("retry-btn");
  if (retryBtn) {
    retryBtn.addEventListener("click", loadPortfolio);
  }

  loadPortfolio();
});
