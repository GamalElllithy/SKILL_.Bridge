const loader = document.getElementById("siteLoader");
const loaderProgress = document.getElementById("loaderProgress");
const navbar = document.querySelector(".custom-navbar");
const reveals = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll(".counter");
const timelineIndicator = document.getElementById("timelineIndicator");
const navLinks = document.querySelectorAll(".custom-navbar .nav-link[href^='#']");
const studentForm = document.getElementById("studentForm");
const msg = document.getElementById("msg");

function initLoader() {
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 18;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(() => {
        loader.classList.add("hidden");
        loader.setAttribute("aria-hidden", "true");
      }, 220);
    }
    loaderProgress.style.width = `${progress}%`;
  }, 140);
}

function initParticles() {
  const canvas = document.getElementById("particlesCanvas");
  const ctx = canvas.getContext("2d");
  const particles = [];
  let animationFrameId;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function seedParticles() {
    particles.length = 0;
    const total = Math.min(44, Math.floor(window.innerWidth / 28));
    for (let i = 0; i < total; i += 1) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.8 + 0.5,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((particle, index) => {
      particle.x += particle.vx;
      particle.y += particle.vy;

      if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
      if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(151, 247, 238, 0.5)";
      ctx.fill();

      for (let j = index + 1; j < particles.length; j += 1) {
        const other = particles[j];
        const dx = particle.x - other.x;
        const dy = particle.y - other.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 110) {
          ctx.beginPath();
          ctx.moveTo(particle.x, particle.y);
          ctx.lineTo(other.x, other.y);
          ctx.strokeStyle = `rgba(91, 95, 238, ${(1 - distance / 110) * 0.35})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    });

    animationFrameId = requestAnimationFrame(draw);
  }

  resizeCanvas();
  seedParticles();
  draw();

  window.addEventListener("resize", () => {
    cancelAnimationFrame(animationFrameId);
    resizeCanvas();
    seedParticles();
    draw();
  });
}

function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.15 });

  reveals.forEach((element) => observer.observe(element));
}

function updateNavbarState() {
  navbar.classList.toggle("scrolled", window.scrollY > 24);

  const sections = [...document.querySelectorAll("section[id], footer[id]")];
  const offset = 140;
  let currentId = "home";

  sections.forEach((section) => {
    const top = section.offsetTop - offset;
    const bottom = top + section.offsetHeight;
    if (window.scrollY >= top && window.scrollY < bottom) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${currentId}`;
    link.classList.toggle("active", isActive);
  });
}

let countersStarted = false;
function animateCounters() {
  if (countersStarted) return;

  const statsSection = document.querySelector(".stat-box");
  if (!statsSection) return;
  const top = statsSection.getBoundingClientRect().top;

  if (top < window.innerHeight * 0.85) {
    countersStarted = true;
    counters.forEach((counter) => {
      const target = Number(counter.dataset.target);
      const duration = 1400;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        counter.textContent = Math.floor(progress * target).toLocaleString("en-US");
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          counter.textContent = target.toLocaleString("en-US");
        }
      };

      requestAnimationFrame(tick);
    });
  }
}

function updateTimelineProgress() {
  const timeline = document.querySelector(".timeline");
  if (!timeline || window.innerWidth <= 991) return;

  const rect = timeline.getBoundingClientRect();
  const visible = window.innerHeight - rect.top;
  const ratio = Math.min(Math.max(visible / (rect.height + window.innerHeight * 0.2), 0), 1);
  timelineIndicator.style.height = `${ratio * 100}%`;
}

function initChart() {
  const canvas = document.getElementById("skillsChart");
  if (!canvas) return;

  new Chart(canvas, {
    type: "line",
    data: {
      labels: ["Start", "Month 1", "Month 2", "Month 3", "Month 4", "Month 5"],
      datasets: [
        {
          label: "Technical Growth",
          data: [22, 36, 48, 61, 74, 88],
          borderColor: "#5b5fee",
          backgroundColor: "rgba(91,95,238,0.16)",
          fill: true,
          tension: 0.35,
          borderWidth: 3
        },
        {
          label: "Career Readiness",
          data: [18, 32, 43, 56, 67, 82],
          borderColor: "#1fb6a6",
          backgroundColor: "rgba(31,182,166,0.14)",
          fill: true,
          tension: 0.35,
          borderWidth: 3
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: {
            color: "#eef4ff"
          }
        }
      },
      scales: {
        x: {
          ticks: { color: "rgba(224,235,255,0.72)" },
          grid: { color: "rgba(255,255,255,0.08)" }
        },
        y: {
          beginAtZero: true,
          max: 100,
          ticks: { color: "rgba(224,235,255,0.72)" },
          grid: { color: "rgba(255,255,255,0.08)" }
        }
      }
    }
  });
}

function initForm() {
  studentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const field = document.getElementById("field").value.trim();

    if (!name || !email || !password || !field) {
      msg.textContent = "من فضلك كمّل كل البيانات المطلوبة.";
      msg.style.color = "#ffb4b4";
      return;
    }

    if (password.length < 8) {
      msg.textContent = "كلمة المرور لازم تكون 8 أحرف على الأقل.";
      msg.style.color = "#ffb4b4";
      return;
    }

    msg.textContent = `تم تسجيل بياناتك يا ${name} بنجاح. جاهزين نبدأ رحلة ${field}.`;
    msg.style.color = "#97f7ee";
    studentForm.reset();
  });
}

function initRipples() {
  document.querySelectorAll(".ripple-btn").forEach((button) => {
    button.addEventListener("click", (event) => {
      const ripple = document.createElement("span");
      const diameter = Math.max(button.clientWidth, button.clientHeight);
      const rect = button.getBoundingClientRect();

      ripple.className = "ripple";
      ripple.style.width = `${diameter}px`;
      ripple.style.height = `${diameter}px`;
      ripple.style.left = `${event.clientX - rect.left - diameter / 2}px`;
      ripple.style.top = `${event.clientY - rect.top - diameter / 2}px`;

      button.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

function handleScroll() {
  updateNavbarState();
  animateCounters();
  updateTimelineProgress();
}

initLoader();
initParticles();
initReveal();
initChart();
initForm();
initRipples();
handleScroll();

window.addEventListener("scroll", handleScroll, { passive: true });
window.addEventListener("resize", handleScroll);
