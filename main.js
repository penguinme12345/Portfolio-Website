const root = document.documentElement;
root.classList.add("js");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Theme toggle */
const themeToggle = document.querySelector(".theme-toggle");
function currentTheme() {
  return root.dataset.theme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
}
themeToggle?.addEventListener("click", () => {
  const next = currentTheme() === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch (e) {}
});

/* Header border once scrolled */
const header = document.querySelector(".site-header");
const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* Cursor glow (page and cards) */
if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener(
    "pointermove",
    (e) => {
      root.style.setProperty("--mx", `${e.clientX}px`);
      root.style.setProperty("--my", `${e.clientY}px`);
    },
    { passive: true }
  );
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--cx", `${e.clientX - r.left}px`);
      card.style.setProperty("--cy", `${e.clientY - r.top}px`);
    });
  });
}

/* Rotating role word */
const word = document.querySelector(".rotator-word");
const roles = ["solutions engineering", "data analytics", "product", "fintech", "automation"];
if (word && !reduceMotion) {
  let i = 0;
  setInterval(() => {
    word.classList.add("is-out");
    setTimeout(() => {
      i = (i + 1) % roles.length;
      word.textContent = roles[i];
      word.classList.remove("is-out");
    }, 350);
  }, 2600);
}

/* Count-up stats */
function countUp(el) {
  const target = parseFloat(el.dataset.count);
  const decimals = parseInt(el.dataset.decimals || "0", 10);
  const start = performance.now();
  const duration = 1200;
  const tick = (now) => {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = (target * eased).toFixed(decimals);
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* Scroll reveal */
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reduceMotion) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        setTimeout(() => (entry.target.style.transitionDelay = ""), 900);
        entry.target.querySelectorAll("[data-count]").forEach(countUp);
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el, idx) => {
    el.style.transitionDelay = `${Math.min(idx % 6, 4) * 60}ms`;
    io.observe(el);
  });
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

/* Active nav link */
const navLinks = [...document.querySelectorAll(".site-header nav a")];
const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
if ("IntersectionObserver" in window) {
  const navIo = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${entry.target.id}`));
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => navIo.observe(s));
}

/* Experience tabs */
const tabs = [...document.querySelectorAll('.exp-tabs [role="tab"]')];
function selectTab(tab) {
  tabs.forEach((t) => {
    const selected = t === tab;
    t.setAttribute("aria-selected", String(selected));
    t.tabIndex = selected ? 0 : -1;
    document.getElementById(t.getAttribute("aria-controls")).hidden = !selected;
  });
}
tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", (e) => {
    const dir = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    const next = tabs[(i + dir + tabs.length) % tabs.length];
    next.focus();
    selectTab(next);
  });
});

/* Project filters */
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".card");
filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    const f = btn.dataset.filter;
    filters.forEach((b) => {
      b.classList.toggle("is-active", b === btn);
      b.setAttribute("aria-pressed", String(b === btn));
    });
    cards.forEach((card) => {
      const show = f === "all" || card.dataset.tags.split(" ").includes(f);
      card.classList.toggle("is-hidden", !show);
      if (show) card.classList.add("is-visible");
    });
  });
});

/* Copy email */
const emailBtn = document.querySelector(".email-copy");
emailBtn?.addEventListener("click", async () => {
  const label = emailBtn.querySelector(".copy-label");
  try {
    await navigator.clipboard.writeText(emailBtn.dataset.email);
    emailBtn.classList.add("is-copied");
    label.textContent = "Copied";
    setTimeout(() => {
      emailBtn.classList.remove("is-copied");
      label.textContent = "Copy";
    }, 1800);
  } catch (e) {
    window.location.href = `mailto:${emailBtn.dataset.email}`;
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
