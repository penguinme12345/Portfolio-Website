const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------
   Topographic background: animated contour lines (marching squares
   over a slowly drifting noise field). The cursor raises a small
   "hill" that the contours flow around.
------------------------------------------------------------------ */
function initTopo() {
  const canvas = document.querySelector(".topo");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  // 3D value noise
  const perm = new Uint8Array(512);
  const p = Array.from({ length: 256 }, (_, i) => i);
  let seed = 1337;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [p[i], p[j]] = [p[j], p[i]];
  }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  const vals = Float32Array.from({ length: 256 }, () => rand());
  const fade = (t) => t * t * (3 - 2 * t);
  const lerp = (a, b, t) => a + (b - a) * t;
  const h = (x, y, z) => vals[perm[perm[perm[x & 255] + (y & 255)] + (z & 255)]];
  function noise(x, y, z) {
    const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
    const xf = fade(x - xi), yf = fade(y - yi), zf = fade(z - zi);
    const a = lerp(lerp(h(xi, yi, zi), h(xi + 1, yi, zi), xf), lerp(h(xi, yi + 1, zi), h(xi + 1, yi + 1, zi), xf), yf);
    const b = lerp(lerp(h(xi, yi, zi + 1), h(xi + 1, yi, zi + 1), xf), lerp(h(xi, yi + 1, zi + 1), h(xi + 1, yi + 1, zi + 1), xf), yf);
    return lerp(a, b, zf);
  }

  const CELL = 16;
  const LEVELS = 16;
  let w, h2, cols, rows, field, dpr;
  const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h2 = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h2 * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(w / CELL) + 1;
    rows = Math.ceil(h2 / CELL) + 1;
    field = new Float32Array(cols * rows);
  }

  function sample(t) {
    const s = 0.0028;
    const r2 = 160 * 160;
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const x = i * CELL, y = j * CELL;
        let v = noise(x * s, y * s, t) * 0.7 + noise(x * s * 2.3 + 40, y * s * 2.3, t * 1.4) * 0.3;
        const dx = x - mouse.x, dy = y - mouse.y;
        v += 0.22 * Math.exp(-(dx * dx + dy * dy) / r2);
        field[j * cols + i] = v;
      }
    }
  }

  function draw() {
    ctx.clearRect(0, 0, w, h2);
    for (let l = 1; l < LEVELS; l++) {
      const iso = l / LEVELS;
      const major = l % 4 === 0;
      ctx.beginPath();
      for (let j = 0; j < rows - 1; j++) {
        for (let i = 0; i < cols - 1; i++) {
          const a = field[j * cols + i], b = field[j * cols + i + 1];
          const c = field[(j + 1) * cols + i + 1], d = field[(j + 1) * cols + i];
          let idx = 0;
          if (a > iso) idx |= 8;
          if (b > iso) idx |= 4;
          if (c > iso) idx |= 2;
          if (d > iso) idx |= 1;
          if (idx === 0 || idx === 15) continue;
          const x = i * CELL, y = j * CELL;
          const top = [x + CELL * ((iso - a) / (b - a)), y];
          const right = [x + CELL, y + CELL * ((iso - b) / (c - b))];
          const bottom = [x + CELL * ((iso - d) / (c - d)), y + CELL];
          const left = [x, y + CELL * ((iso - a) / (d - a))];
          const seg = (p1, p2) => { ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); };
          switch (idx) {
            case 1: case 14: seg(left, bottom); break;
            case 2: case 13: seg(bottom, right); break;
            case 3: case 12: seg(left, right); break;
            case 4: case 11: seg(top, right); break;
            case 5: seg(left, top); seg(bottom, right); break;
            case 6: case 9: seg(top, bottom); break;
            case 7: case 8: seg(left, top); break;
            case 10: seg(left, bottom); seg(top, right); break;
          }
        }
      }
      ctx.strokeStyle = major ? "rgba(240, 180, 108, 0.2)" : "rgba(200, 205, 220, 0.085)";
      ctx.lineWidth = major ? 1 : 0.8;
      ctx.stroke();
    }
  }

  resize();
  window.addEventListener("resize", resize);

  let t = 0;
  if (reduceMotion) {
    sample(0);
    draw();
    canvas.classList.add("is-ready");
    return;
  }

  if (window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("pointermove", (e) => { mouse.tx = e.clientX; mouse.ty = e.clientY; }, { passive: true });
    document.addEventListener("pointerleave", () => { mouse.tx = -9999; mouse.ty = -9999; });
  }

  let last = 0;
  function frame(now) {
    if (now - last > 33) {
      last = now;
      t += 0.0035;
      if (mouse.tx < -1000) { mouse.x = mouse.tx; mouse.y = mouse.ty; }
      else if (mouse.x < -1000) { mouse.x = mouse.tx; mouse.y = mouse.ty; }
      else { mouse.x += (mouse.tx - mouse.x) * 0.12; mouse.y += (mouse.ty - mouse.y) * 0.12; }
      sample(t);
      draw();
    }
    if (!document.hidden) requestAnimationFrame(frame);
  }
  document.addEventListener("visibilitychange", () => { if (!document.hidden) requestAnimationFrame(frame); });
  requestAnimationFrame(frame);
  requestAnimationFrame(() => canvas.classList.add("is-ready"));
}
initTopo();

/* Toronto clock */
const clock = document.getElementById("clock");
if (clock) {
  const fmt = new Intl.DateTimeFormat("en-CA", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "America/Toronto" });
  const tick = () => (clock.textContent = fmt.format(new Date()));
  tick();
  setInterval(tick, 15000);
}

/* Rotating phrase */
const word = document.querySelector(".rotator-word");
const phrases = ["clear dashboards.", "automated workflows.", "working products.", "real decisions."];
if (word && !reduceMotion) {
  let i = 0;
  setInterval(() => {
    word.classList.add("is-out");
    setTimeout(() => {
      i = (i + 1) % phrases.length;
      word.textContent = phrases[i];
      word.classList.remove("is-out");
    }, 400);
  }, 2800);
}

/* Count-up stats */
function countUp(el) {
  const target = parseFloat(el.dataset.count);
  const decimals = parseInt(el.dataset.decimals || "0", 10);
  const start = performance.now();
  const step = (now) => {
    const p = Math.min((now - start) / 1300, 1);
    el.textContent = (target * (1 - Math.pow(1 - p, 3))).toFixed(decimals);
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* Scroll reveal */
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reduceMotion) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        entry.target.querySelectorAll("[data-count]").forEach(countUp);
        setTimeout(() => (entry.target.style.transitionDelay = ""), 1000);
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el, idx) => {
    el.style.transitionDelay = `${(idx % 5) * 70}ms`;
    io.observe(el);
  });
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

/* Active section in the index */
const navLinks = [...document.querySelectorAll(".index a")];
const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
if ("IntersectionObserver" in window) {
  const navIo = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${entry.target.id}`));
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  sections.forEach((s) => navIo.observe(s));
}

/* Project filters */
const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");
filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    const f = btn.dataset.filter;
    filters.forEach((b) => {
      b.classList.toggle("is-active", b === btn);
      b.setAttribute("aria-pressed", String(b === btn));
    });
    projects.forEach((el) => {
      const show = f === "all" || el.dataset.tags.split(" ").includes(f);
      el.classList.toggle("is-hidden", !show);
      if (show) el.classList.add("is-visible");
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
    label.textContent = "copied";
    setTimeout(() => {
      emailBtn.classList.remove("is-copied");
      label.textContent = "copy";
    }, 1800);
  } catch (e) {
    window.location.href = `mailto:${emailBtn.dataset.email}`;
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
