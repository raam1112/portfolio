/**
 * ============================================================================
 *  PORTFOLIO INTERACTIVE LOGIC
 *  Reads data from `js/data.js` (PORTFOLIO_DATA) and powers:
 *  - Dynamic section rendering (Hero, About, Skills, Projects, Timeline, Contact)
 *  - Dark / Light theme toggle (saved in localStorage)
 *  - Project category filter buttons
 *  - Mobile menu drawer & active scroll navigation
 *  - Copy email button & contact form handling
 *  - Scroll-reveal animations
 * ============================================================================
 */

(function () {
  "use strict";

  if (typeof PORTFOLIO_DATA === "undefined") {
    console.error("PORTFOLIO_DATA not found. Make sure js/data.js is loaded before js/main.js.");
    return;
  }

  const data = PORTFOLIO_DATA;

  const ICONS = {
    github:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>',
    twitter:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    sun:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
  };

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && value !== undefined && value !== null) {
      el.textContent = value;
    }
  }

  function createSocialLinks(containerId) {
    const container = document.getElementById(containerId);
    if (!container || !Array.isArray(data.socials)) return;
    container.innerHTML = "";

    data.socials.forEach((social) => {
      if (!social.url) return;
      const a = document.createElement("a");
      a.className = "social-link";
      a.href = social.url;
      if (!social.url.startsWith("mailto:")) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      const iconHtml = ICONS[social.icon] || "";
      a.innerHTML = iconHtml;
      const span = document.createElement("span");
      span.textContent = social.name;
      a.appendChild(span);
      container.appendChild(a);
    });
  }

  /* ===================== RENDER PROFILE & HERO ===================== */
  function renderProfile() {
    const p = data.profile;
    document.title = `${p.name} | ${p.role}`;

    setText("brand-initials", p.initials);
    setText("brand-name", p.name);
    setText("hero-status", p.statusBadge);
    setText("hero-role", p.role);
    setText("hero-name", p.name);
    setText("hero-headline", p.headline);
    setText("hero-bio", p.bio);

    setText("card-name", p.name);
    setText("card-role", p.role);
    setText("card-location", p.location);

    const resumeBtn = document.getElementById("hero-resume");
    if (resumeBtn) {
      if (p.resumeUrl && p.resumeUrl !== "" && p.resumeUrl !== "#") {
        resumeBtn.href = p.resumeUrl;
      } else {
        resumeBtn.style.display = "none";
      }
    }

    const avatarFrame = document.getElementById("hero-avatar");
    if (avatarFrame) {
      avatarFrame.innerHTML = "";
      if (p.avatarImage) {
        const img = document.createElement("img");
        img.src = p.avatarImage;
        img.alt = `${p.name} profile photo`;
        img.onerror = () => {
          avatarFrame.textContent = p.initials || "YN";
        };
        avatarFrame.appendChild(img);
      } else {
        avatarFrame.textContent = p.initials || "YN";
      }
    }

    createSocialLinks("hero-socials");
    createSocialLinks("contact-socials");

    setText("footer-name", p.name);
    setText("footer-year", String(new Date().getFullYear()));
  }

  /* ===================== RENDER ABOUT ===================== */
  function renderAbout() {
    const paragraphsEl = document.getElementById("about-paragraphs");
    if (paragraphsEl && Array.isArray(data.about?.paragraphs)) {
      paragraphsEl.innerHTML = "";
      data.about.paragraphs.forEach((text) => {
        const p = document.createElement("p");
        p.textContent = text;
        paragraphsEl.appendChild(p);
      });
    }

    const highlightsEl = document.getElementById("about-highlights");
    if (highlightsEl && Array.isArray(data.about?.highlights)) {
      highlightsEl.innerHTML = "";
      data.about.highlights.forEach((item) => {
        const card = document.createElement("div");
        card.className = "highlight-card";

        const val = document.createElement("span");
        val.className = "highlight-value";
        val.textContent = item.value;

        const label = document.createElement("span");
        label.className = "highlight-label";
        label.textContent = item.label;

        card.append(val, label);
        highlightsEl.appendChild(card);
      });
    }
  }

  /* ===================== RENDER SKILLS ===================== */
  function renderSkills() {
    const grid = document.getElementById("skills-grid");
    if (!grid || !Array.isArray(data.skills)) return;
    grid.innerHTML = "";

    data.skills.forEach((group) => {
      const card = document.createElement("article");
      card.className = "skill-card reveal";

      const title = document.createElement("h3");
      title.className = "skill-card-title";
      title.textContent = group.category;

      const desc = document.createElement("p");
      desc.className = "skill-card-desc";
      desc.textContent = group.description || "";

      const list = document.createElement("div");
      list.className = "tag-list";

      (group.items || []).forEach((skill) => {
        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = skill;
        list.appendChild(tag);
      });

      card.append(title, desc, list);
      grid.appendChild(card);
    });
  }

  /* ===================== RENDER PROJECTS & FILTERS ===================== */
  let activeCategory = "All";

  function renderProjectFilters() {
    const bar = document.getElementById("project-filters");
    if (!bar || !Array.isArray(data.projects)) return;

    const categories = ["All", ...new Set(data.projects.map((p) => p.category).filter(Boolean))];
    bar.innerHTML = "";

    categories.forEach((category) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-btn${category === activeCategory ? " active" : ""}`;
      btn.role = "tab";
      btn.setAttribute("aria-selected", String(category === activeCategory));
      btn.textContent = category;

      btn.addEventListener("click", () => {
        activeCategory = category;
        renderProjectFilters();
        renderProjects();
      });

      bar.appendChild(btn);
    });
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    if (!grid || !Array.isArray(data.projects)) return;

    const filtered =
      activeCategory === "All"
        ? data.projects
        : data.projects.filter((p) => p.category === activeCategory);

    grid.innerHTML = "";

    filtered.forEach((project) => {
      const card = document.createElement("article");
      card.className = "project-card";

      // Thumbnail / preview banner
      const thumb = document.createElement("div");
      thumb.className = "project-thumb";

      if (project.image) {
        const img = document.createElement("img");
        img.src = project.image;
        img.alt = `${project.title} preview`;
        img.loading = "lazy";
        thumb.appendChild(img);
      } else {
        const placeholder = document.createElement("span");
        placeholder.className = "project-placeholder";
        placeholder.textContent = project.title.split("—")[0].trim();
        thumb.appendChild(placeholder);
      }

      if (project.category) {
        const badge = document.createElement("span");
        badge.className = "project-category-badge";
        badge.textContent = project.category;
        thumb.appendChild(badge);
      }

      // Card body
      const body = document.createElement("div");
      body.className = "project-body";

      const title = document.createElement("h3");
      title.className = "project-title";
      title.textContent = project.title;

      const desc = document.createElement("p");
      desc.className = "project-desc";
      desc.textContent = project.description;

      const techList = document.createElement("div");
      techList.className = "tag-list project-tech";
      (project.tech || []).forEach((t) => {
        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = t;
        techList.appendChild(tag);
      });

      const links = document.createElement("div");
      links.className = "project-links";

      if (project.liveUrl) {
        const live = document.createElement("a");
        live.className = "project-link";
        live.href = project.liveUrl;
        live.target = "_blank";
        live.rel = "noopener noreferrer";
        live.textContent = "Live Demo ↗";
        links.appendChild(live);
      }

      if (project.repoUrl) {
        const repo = document.createElement("a");
        repo.className = "project-link project-link-muted";
        repo.href = project.repoUrl;
        repo.target = "_blank";
        repo.rel = "noopener noreferrer";
        repo.textContent = "Source Code ↗";
        links.appendChild(repo);
      }

      body.append(title, desc, techList, links);
      card.append(thumb, body);
      grid.appendChild(card);
    });
  }

  /* ===================== RENDER TIMELINE ===================== */
  function renderTimeline() {
    const list = document.getElementById("timeline-list");
    if (!list || !Array.isArray(data.timeline)) return;
    list.innerHTML = "";

    data.timeline.forEach((item) => {
      const el = document.createElement("article");
      el.className = "timeline-item reveal";

      const meta = document.createElement("div");
      meta.className = "timeline-meta";

      const type = document.createElement("span");
      type.className = "timeline-type";
      type.textContent = item.type;

      const period = document.createElement("span");
      period.className = "timeline-period";
      period.textContent = item.period;

      meta.append(type, period);

      const title = document.createElement("h3");
      title.className = "timeline-title";
      title.textContent = item.title;

      const org = document.createElement("p");
      org.className = "timeline-org";
      org.textContent = item.organization;

      el.append(meta, title, org);
      if (item.description) {
        const desc = document.createElement("p");
        desc.className = "timeline-desc";
        desc.textContent = item.description;
        el.appendChild(desc);
      } else {
        org.style.marginBottom = "0";
      }
      list.appendChild(el);
    });
  }

  /* ===================== CONTACT SECTION & FORM ===================== */
  function initContact() {
    setText("contact-heading", data.contact?.heading);
    setText("contact-subheading", data.contact?.subheading);
    setText("contact-location", data.profile.location);

    const emailLink = document.getElementById("contact-email");
    if (emailLink) {
      emailLink.textContent = data.profile.email;
      emailLink.href = `mailto:${data.profile.email}`;
    }

    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(data.profile.email);
          copyBtn.textContent = "Copied!";
          setTimeout(() => {
            copyBtn.textContent = "Copy Email";
          }, 2000);
        } catch {
          copyBtn.textContent = data.profile.email;
        }
      });
    }

    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("form-feedback");
    if (!form || !feedback) return;

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      feedback.className = "form-feedback";
      feedback.textContent = "";

      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const message = form.elements.message.value.trim();

      if (!name || !email || !message) {
        feedback.classList.add("error");
        feedback.textContent = "Please fill in your name, email, and message.";
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        feedback.classList.add("error");
        feedback.textContent = "Please enter a valid email address.";
        return;
      }

      const endpoint = data.contact?.formEndpoint;
      if (endpoint) {
        try {
          feedback.textContent = "Sending...";
          const res = await fetch(endpoint, {
            method: "POST",
            headers: { Accept: "application/json", "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, message }),
          });
          if (!res.ok) throw new Error("Request failed");
          feedback.classList.add("success");
          feedback.textContent = "Thanks! Your message has been sent.";
          form.reset();
        } catch {
          feedback.classList.add("error");
          feedback.textContent = "Something went wrong. Please email me directly instead.";
        }
      } else {
        const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
        window.location.href = `mailto:${data.profile.email}?subject=${subject}&body=${body}`;
        feedback.classList.add("success");
        feedback.textContent = "Opening your email client to send the message...";
        form.reset();
      }
    });
  }

  /* ===================== THEME TOGGLE ===================== */
  function initTheme() {
    const toggleBtn = document.getElementById("theme-toggle");
    const iconSlot = document.getElementById("theme-icon");

    const saved = localStorage.getItem("portfolio-theme");
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    let currentTheme = saved || (prefersDark ? "dark" : "light");

    function applyTheme(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      if (iconSlot) {
        iconSlot.innerHTML = theme === "dark" ? ICONS.sun : ICONS.moon;
      }
      if (toggleBtn) {
        toggleBtn.setAttribute(
          "aria-label",
          theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
        );
      }
    }

    applyTheme(currentTheme);

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        currentTheme = currentTheme === "dark" ? "light" : "dark";
        localStorage.setItem("portfolio-theme", currentTheme);
        applyTheme(currentTheme);
      });
    }
  }

  /* ===================== MOBILE NAV & SCROLL SPY ===================== */
  function initNavigation() {
    const menuToggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("primary-nav");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));

    if (menuToggle && nav) {
      menuToggle.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
      });

      navLinks.forEach((link) => {
        link.addEventListener("click", () => {
          nav.classList.remove("open");
          menuToggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Highlight active section in navbar on scroll
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === id);
            });
          });
        },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      sections.forEach((sec) => spy.observe(sec));
    }
  }

  /* ===================== SCROLL REVEAL ===================== */
  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ===================== INITIALIZE ===================== */
  renderProfile();
  renderAbout();
  renderSkills();
  renderProjectFilters();
  renderProjects();
  renderTimeline();
  initContact();
  initTheme();
  initNavigation();
  initReveal();
})();
