import { PORTFOLIO_DATA } from "./portfolio-data.js";
import { initScene3D } from "./scene3d.js";
import { attachTilt3D } from "./tilt3d.js";

const $ = (sel, root = document) => root.querySelector(sel);

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => {
    toast.hidden = true;
  }, 2800);
}

/* ---------------- Mobile Navigation ---------------- */
function initMobileNav() {
  const toggleBtn = $("#nav-toggle");
  const menu = $("#mobile-menu");
  const closeBtn = $("#mobile-menu-close");
  if (!toggleBtn || !menu || !closeBtn) return;

  const closeMenu = () => {
    menu.hidden = true;
    toggleBtn.setAttribute("aria-expanded", "false");
    toggleBtn.focus();
  };

  toggleBtn.addEventListener("click", () => {
    menu.hidden = false;
    toggleBtn.setAttribute("aria-expanded", "true");
    closeBtn.focus();
  });

  closeBtn.addEventListener("click", closeMenu);
  menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => (menu.hidden = true)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !menu.hidden) closeMenu();
  });
}

/* ---------------- Hero, Skills, Timeline & Footer Hydration ---------------- */
function hydrateOwnerContent() {
  const { owner, metrics, skillGroups, timeline, socials } = PORTFOLIO_DATA;

  document.querySelectorAll("[data-brand]").forEach((el) => {
    el.textContent = owner.brandName;
  });

  const availabilityEl = $("#hero-availability");
  if (availabilityEl) availabilityEl.textContent = owner.availability;

  const nameEl = $("#hero-name");
  if (nameEl) nameEl.textContent = owner.fullName;

  const roleEl = $("#hero-role");
  if (roleEl) roleEl.textContent = owner.roleHeadline;

  const taglineEl = $("#hero-tagline");
  if (taglineEl) taglineEl.textContent = owner.tagline;

  const metricsEl = $("#hero-metrics");
  if (metricsEl) {
    metricsEl.innerHTML = metrics
      .map(
        (m) => `
      <div>
        <div class="metric-value">${escapeHtml(m.value)}</div>
        <div class="metric-label">${escapeHtml(m.label)}</div>
      </div>`
      )
      .join("");
  }

  const skillsGrid = $("#skills-grid");
  if (skillsGrid) {
    skillsGrid.innerHTML = skillGroups
      .map(
        (group) => `
      <article class="glass-panel">
        <div class="skill-header">
          <h3 class="skill-title">${escapeHtml(group.title)}</h3>
        </div>
        <ul class="skill-list">
          ${group.items
            .map(
              (skill) => `
            <li>
              <div style="display:flex;justify-content:space-between;font-size:0.9rem;">
                <span>${escapeHtml(skill.name)}</span>
                <span style="font-family:var(--font-mono);color:var(--accent-primary);">${skill.level}%</span>
              </div>
              <div class="skill-bar-track" role="progressbar" aria-valuenow="${skill.level}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeHtml(skill.name)} proficiency">
                <div class="skill-bar-fill" style="width:${skill.level}%"></div>
              </div>
            </li>`
            )
            .join("")}
        </ul>
      </article>`
      )
      .join("");
  }

  const timelineList = $("#timeline-list");
  if (timelineList) {
    timelineList.innerHTML = timeline
      .map(
        (item) => `
      <li class="timeline-item">
        <div class="timeline-period">${escapeHtml(item.period)}</div>
        <div>
          <h3 style="margin:0 0 0.25rem;font-family:var(--font-display);font-size:1.15rem;">
            ${escapeHtml(item.role)} · <span style="color:var(--text-secondary);font-weight:500;">${escapeHtml(item.company)}</span>
          </h3>
          <p style="margin:0;color:var(--text-secondary);font-size:0.95rem;">${escapeHtml(item.notes)}</p>
        </div>
      </li>`
      )
      .join("");
  }

  const yearEl = $("#footer-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const socialWrap = $("#social-links");
  if (socialWrap) {
    socialWrap.innerHTML = socials
      .map(
        (s) =>
          `<a class="btn btn-ghost" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.label)}</a>`
      )
      .join("");
  }
}

/* ---------------- Projects Filter & Case-Study Modal ---------------- */
function initProjects() {
  const grid = $("#projects-grid");
  const filterRow = $("#project-filters");
  const searchInput = $("#search-projects");
  if (!grid || !filterRow) return;

  const categories = ["All", ...new Set(PORTFOLIO_DATA.projects.map((p) => p.category))];
  let activeCategory = "All";
  let query = "";

  const renderFilters = () => {
    filterRow.innerHTML = categories
      .map(
        (cat) =>
          `<button type="button" class="filter-btn" data-category="${escapeHtml(cat)}" aria-pressed="${
            cat === activeCategory
          }">${escapeHtml(cat)}</button>`
      )
      .join("");
  };

  const renderCards = () => {
    const filtered = PORTFOLIO_DATA.projects.filter((p) => {
      const catMatch = activeCategory === "All" || p.category === activeCategory;
      const q = query.trim().toLowerCase();
      const textMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.stack.some((t) => t.toLowerCase().includes(q));
      return catMatch && textMatch;
    });

    if (!filtered.length) {
      grid.innerHTML = `<div class="glass-panel" style="grid-column:span 12;"><p style="margin:0;color:var(--text-secondary);">No matching projects found. Try clearing your filter or search query.</p></div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((p, idx) => {
        const spanClass = filtered.length > 2 ? (p.featured ? "featured" : idx % 2 === 1 ? "compact" : "") : "";
        return `
        <article class="project-card ${spanClass}">
          <div class="project-visual" style="background:${p.gradient};">
            <span class="project-category">${escapeHtml(p.category)}</span>
            <span class="project-year">${escapeHtml(p.year)}</span>
          </div>
          <h3 class="project-title">${escapeHtml(p.title)}</h3>
          <p class="project-summary">${escapeHtml(p.summary)}</p>
          <ul class="tag-list" aria-label="Technologies used">
            ${p.stack.map((t) => `<li class="tag-item">${escapeHtml(t)}</li>`).join("")}
          </ul>
          <div class="card-footer">
            <button type="button" class="btn btn-primary" data-open-project="${escapeHtml(p.id)}">
              Case Study
            </button>
            <a class="btn btn-ghost" href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer">
              Live Demo
            </a>
          </div>
        </article>`;
      })
      .join("");

    attachTilt3D(".project-card");
  };

  filterRow.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-category]");
    if (!btn) return;
    activeCategory = btn.dataset.category;
    renderFilters();
    renderCards();
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      query = e.target.value;
      renderCards();
    });
  }

  // Modal Logic
  const modal = $("#project-modal");
  const modalContent = $("#modal-content");
  const modalClose = $("#modal-close");
  let lastTrigger = null;

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger) lastTrigger.focus();
  };

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-open-project]");
    if (!btn || !modal || !modalContent) return;
    const project = PORTFOLIO_DATA.projects.find((p) => p.id === btn.dataset.openProject);
    if (!project) return;

    lastTrigger = btn;
    modalContent.innerHTML = `
      <p class="eyebrow">${escapeHtml(project.category)} · ${escapeHtml(project.year)}</p>
      <h2 id="modal-title" style="margin:0 0 1rem;font-family:var(--font-display);font-size:1.75rem;">${escapeHtml(project.title)}</h2>
      <p style="color:var(--text-secondary);margin:0 0 1.25rem;">${escapeHtml(project.summary)}</p>
      <div class="glass-panel" style="margin-bottom:1rem;">
        <h3 style="margin:0 0 0.4rem;font-size:1rem;color:var(--accent-primary);">Challenge</h3>
        <p style="margin:0;color:var(--text-secondary);">${escapeHtml(project.challenge)}</p>
      </div>
      <div class="glass-panel" style="margin-bottom:1.25rem;">
        <h3 style="margin:0 0 0.4rem;font-size:1rem;color:var(--status-success);">Outcome</h3>
        <p style="margin:0;color:var(--text-secondary);">${escapeHtml(project.outcome)}</p>
      </div>
      <ul class="tag-list">${project.stack.map((t) => `<li class="tag-item">${escapeHtml(t)}</li>`).join("")}</ul>
      <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
        <a class="btn btn-primary" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Open Live Project</a>
        <a class="btn btn-ghost" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">Source Code</a>
      </div>
    `;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose?.focus();
  });

  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) closeModal();
  });

  renderFilters();
  renderCards();
}

/* ---------------- Contact Form & Copy Email ---------------- */
function initContact() {
  const copyBtn = $("#copy-email-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(PORTFOLIO_DATA.owner.email);
        showToast(`Copied ${PORTFOLIO_DATA.owner.email}`);
      } catch {
        showToast(PORTFOLIO_DATA.owner.email);
      }
    });
  }

  const form = $("#contact-form");
  const statusEl = $("#form-status");
  if (!form || !statusEl) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameInput = $("#contact-name");
    const emailInput = $("#contact-email");
    const msgInput = $("#contact-message");

    const nameErr = $("#error-name");
    const emailErr = $("#error-email");
    const msgErr = $("#error-message");

    nameErr.textContent = "";
    emailErr.textContent = "";
    msgErr.textContent = "";
    statusEl.hidden = true;

    let valid = true;
    if (!nameInput.value.trim()) {
      nameErr.textContent = "Please enter your name.";
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
      emailErr.textContent = "Please enter a valid email address.";
      valid = false;
    }
    if (msgInput.value.trim().length < 10) {
      msgErr.textContent = "Please add at least 10 characters about your project.";
      valid = false;
    }

    if (!valid) return;

    statusEl.textContent = `Thanks, ${nameInput.value.trim()}! Connect this form to Formspree, Resend, or your API endpoint to receive submissions directly.`;
    statusEl.hidden = false;
    form.reset();
  });
}

/* ---------------- Boot ---------------- */
document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  hydrateOwnerContent();
  initProjects();
  initContact();

  const heroCanvas = $("#hero-canvas");
  if (heroCanvas) initScene3D(heroCanvas, { mode: "hero" });

  const ambientCanvas = $("#ambient-canvas");
  if (ambientCanvas) initScene3D(ambientCanvas, { mode: "ambient" });
});