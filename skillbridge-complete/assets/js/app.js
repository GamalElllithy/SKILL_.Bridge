const skillBridge = window.SkillBridgeData || {};

document.addEventListener("DOMContentLoaded", () => {
  setupNav();
  setupReveal();
  renderLanding();
  renderOnboarding();
  renderTalentDna();
  renderPassport();
  renderOpportunities();
  renderCompanyDashboard();
  renderJobDna();
});

function setupNav() {
  const toggle = document.querySelector("[data-nav-toggle]");
  const links = document.querySelector("[data-nav-links]");

  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  document.querySelectorAll("[data-nav-page]").forEach((link) => {
    if (document.body.dataset.page === link.dataset.navPage) {
      link.classList.add("is-current");
    }
  });
}

function setupReveal() {
  const items = document.querySelectorAll("[data-reveal]");
  if (!items.length || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((item) => observer.observe(item));
}

function renderLanding() {
  const data = skillBridge.landing;
  if (!data) return;

  fillText("[data-hero-title]", data.hero.title);
  fillText("[data-hero-subtitle]", data.hero.subtitle);
  fillList("[data-hero-highlights]", data.hero.highlights, (item) => `<li>${item}</li>`);
  fillList(
    "[data-landing-stats]",
    data.stats,
    (item) => `
      <article class="stat-card">
        <strong>${item.value}</strong>
        <span>${item.label}</span>
      </article>
    `
  );
  fillList(
    "[data-pillars]",
    data.pillars,
    (item) => `
      <article class="feature-card">
        <span class="feature-tag">${item.tag}</span>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </article>
    `
  );
  fillList(
    "[data-audiences]",
    data.audiences,
    (item) => `
      <article class="audience-card">
        <h3>${item.title}</h3>
        <p>${item.note}</p>
      </article>
    `
  );
  fillList(
    "[data-platform-flow]",
    data.flow,
    (item) => `
      <article class="flow-card">
        <span>${item.step}</span>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </article>
    `
  );
}

function renderOnboarding() {
  const data = skillBridge.student?.onboarding;
  const profile = skillBridge.student?.profile;
  if (!data || !profile) return;

  fillText("[data-student-name]", profile.name);
  fillText("[data-student-degree]", profile.degree);
  fillText("[data-student-goal]", profile.goal);
  fillText("[data-profile-progress]", `${profile.completion}%`);
  fillList(
    "[data-onboarding-steps]",
    data.steps,
    (item, index) => `
      <article class="process-card">
        <span class="process-index">${index + 1}</span>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </article>
    `
  );
  fillList("[data-onboarding-checklist]", data.checklist, (item) => `<li>${item}</li>`);
  fillList(
    "[data-form-preview]",
    data.formPreview,
    (item) => `
      <article class="detail-card">
        <span>${item.label}</span>
        <strong>${item.value}</strong>
      </article>
    `
  );
}

function renderTalentDna() {
  const data = skillBridge.student?.dna;
  const profile = skillBridge.student?.profile;
  if (!data || !profile) return;

  fillText("[data-dna-score]", `${profile.dnaScore}%`);
  fillText("[data-dna-archetype]", data.archetype);
  fillText("[data-dna-summary]", data.summary);
  fillList(
    "[data-dna-signals]",
    data.signals,
    (item) => `
      <article class="metric-card">
        <div class="metric-head">
          <strong>${item.label}</strong>
          <span>${item.value}%</span>
        </div>
        <div class="progress"><span style="width:${item.value}%"></span></div>
        <p>${item.detail}</p>
      </article>
    `
  );
  fillList("[data-dna-strengths]", data.strengths, (item) => `<li>${item}</li>`);
  fillList("[data-dna-gaps]", data.gaps, (item) => `<li>${item}</li>`);
  fillList(
    "[data-dna-roles]",
    data.roles,
    (item) => `
      <article class="role-card">
        <div class="metric-head">
          <strong>${item.title}</strong>
          <span>${item.fit}%</span>
        </div>
        <div class="progress"><span style="width:${item.fit}%"></span></div>
      </article>
    `
  );
  fillList(
    "[data-dna-roadmap]",
    data.roadmap,
    (item) => `
      <article class="timeline-card">
        <span>${item.phase}</span>
        <p>${item.text}</p>
      </article>
    `
  );
}

function renderPassport() {
  const data = skillBridge.student?.passport;
  const profile = skillBridge.student?.profile;
  if (!data || !profile) return;

  fillText("[data-passport-headline]", data.headline);
  fillText("[data-passport-summary]", data.summary);
  fillText("[data-passport-readiness]", `${profile.passportReadiness}%`);
  fillList(
    "[data-passport-stamps]",
    data.stamps,
    (item) => `
      <article class="stamp-card">
        <strong>${item.title}</strong>
        <span>${item.status}</span>
        <p>${item.note}</p>
      </article>
    `
  );
  fillList(
    "[data-passport-projects]",
    data.projects,
    (item) => `
      <article class="project-card">
        <h3>${item.name}</h3>
        <p>${item.impact}</p>
        <span>${item.tools}</span>
      </article>
    `
  );
  fillList("[data-passport-endorsements]", data.endorsements, (item) => `<li>${item}</li>`);
  fillList(
    "[data-passport-growth]",
    data.growth,
    (item) => `
      <article class="growth-card">
        <strong>${item.value}</strong>
        <span>${item.label}</span>
      </article>
    `
  );
}

function renderOpportunities() {
  const items = skillBridge.student?.opportunities;
  if (!items) return;

  fillList(
    "[data-opportunities]",
    items,
    (item) => `
      <article class="opportunity-card">
        <div class="opportunity-head">
          <div>
            <span class="company-name">${item.company}</span>
            <h3>${item.title}</h3>
          </div>
          <strong>${item.fit}%</strong>
        </div>
        <div class="progress"><span style="width:${item.fit}%"></span></div>
        <div class="tag-row">
          <span>${item.mode}</span>
          <span>${item.location}</span>
          ${item.tags.map((tag) => `<span>${tag}</span>`).join("")}
        </div>
        <p><strong>لماذا أنت مناسبة:</strong> ${item.why}</p>
        <p><strong>ما الذي ينقصك:</strong> ${item.missing}</p>
        <div class="opportunity-footer">
          <span>${item.next}</span>
          <a class="button button-primary button-small" href="../../../candidate-passport.html">حدّثي Passport</a>
        </div>
      </article>
    `
  );
}

function renderCompanyDashboard() {
  const company = skillBridge.company;
  if (!company) return;

  fillText("[data-company-name]", company.overview.name);
  fillText("[data-company-role]", company.overview.role);
  fillText("[data-company-fitavg]", `${company.overview.fitAvg}%`);
  fillText("[data-company-openroles]", String(company.overview.openRoles));
  fillText("[data-company-reviewed]", String(company.overview.reviewed));
  fillList(
    "[data-company-metrics]",
    company.metrics,
    (item) => `
      <article class="metric-card">
        <div class="metric-head">
          <strong>${item.title}</strong>
          <span>${item.value}</span>
        </div>
        <p>${item.note}</p>
      </article>
    `
  );
  fillList(
    "[data-company-pipeline]",
    company.pipeline,
    (item) => `
      <article class="pipeline-card">
        <strong>${item.value}</strong>
        <span>${item.stage}</span>
      </article>
    `
  );
  fillList(
    "[data-company-candidates]",
    company.candidates,
    (item) => `
      <article class="candidate-card">
        <div class="candidate-head">
          <div>
            <h3>${item.name}</h3>
            <span>${item.role}</span>
          </div>
          <strong>${item.fit}%</strong>
        </div>
        <div class="progress"><span style="width:${item.fit}%"></span></div>
        <div class="tag-row">
          ${item.badges.map((badge) => `<span>${badge}</span>`).join("")}
        </div>
        <p>${item.summary}</p>
        <p><strong>ملاحظة:</strong> ${item.risks}</p>
      </article>
    `
  );
  fillList("[data-company-insights]", company.insights, (item) => `<li>${item}</li>`);
}

function renderJobDna() {
  const job = skillBridge.jobDna;
  if (!job) return;

  fillText("[data-job-role]", job.role);
  fillText("[data-job-mission]", job.mission);
  fillList(
    "[data-job-weights]",
    job.weights,
    (item) => `
      <article class="metric-card">
        <div class="metric-head">
          <strong>${item.label}</strong>
          <span>${item.value}%</span>
        </div>
        <div class="progress"><span style="width:${item.value}%"></span></div>
      </article>
    `
  );
  fillList("[data-job-musthave]", job.mustHave, (item) => `<li>${item}</li>`);
  fillList("[data-job-behaviors]", job.behaviors, (item) => `<li>${item}</li>`);
  fillList("[data-job-deliverables]", job.deliverables, (item) => `<li>${item}</li>`);
}

function fillText(selector, value) {
  const node = document.querySelector(selector);
  if (node) node.textContent = value;
}

function fillList(selector, items, renderItem) {
  const node = document.querySelector(selector);
  if (!node || !Array.isArray(items)) return;
  node.innerHTML = items.map(renderItem).join("");
}
