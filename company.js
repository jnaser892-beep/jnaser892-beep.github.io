// 1) Mobile menu
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
function setMenu(open) {
  navLinks.classList.toggle("open", open);
  navToggle.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
}
navToggle.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));

// 2) Solid navbar after scrolling
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll);
onScroll();

// 3) Count-up stats, started when the stats bar is visible
function countUp(el) {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix || "+";
  const start = performance.now();
  const duration = 1600;
  (function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased) + (p === 1 ? suffix : "");
    if (p < 1) requestAnimationFrame(tick);
  })(start);
}
const statsObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    document.querySelectorAll("[data-count]").forEach(countUp);
    statsObserver.disconnect();
  }
}, { threshold: 0.4 });
statsObserver.observe(document.getElementById("stats"));

// 4) Project filters
const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");
filters.forEach(btn => {
  btn.addEventListener("click", () => {
    filters.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.filter;
    projects.forEach(p => p.classList.toggle("hide", f !== "all" && p.dataset.cat !== f));
  });
});

// 5) Testimonial slider with dots and autoplay
const track = document.getElementById("sliderTrack");
const slides = track.children;
const dotsWrap = document.getElementById("dots");
let current = 0;
let timer;

[...slides].forEach((_, i) => {
  const dot = document.createElement("button");
  dot.className = "dot";
  dot.setAttribute("aria-label", `Go to testimonial ${i + 1}`);
  dot.addEventListener("click", () => { goTo(i); restart(); });
  dotsWrap.appendChild(dot);
});

function goTo(i) {
  current = (i + slides.length) % slides.length;
  track.style.transform = `translateX(-${current * 100}%)`;
  [...dotsWrap.children].forEach((d, idx) => d.classList.toggle("active", idx === current));
}
function restart() {
  clearInterval(timer);
  timer = setInterval(() => goTo(current + 1), 6000);
}
document.getElementById("prev").addEventListener("click", () => { goTo(current - 1); restart(); });
document.getElementById("next").addEventListener("click", () => { goTo(current + 1); restart(); });
goTo(0);
restart();

// 6) FAQ accordion (one open at a time)
document.querySelectorAll(".acc").forEach(item => {
  const q = item.querySelector(".acc__q");
  const a = item.querySelector(".acc__a");
  q.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");
    document.querySelectorAll(".acc.open").forEach(o => {
      o.classList.remove("open");
      o.querySelector(".acc__a").style.maxHeight = null;
      o.querySelector(".acc__q").setAttribute("aria-expanded", "false");
    });
    if (!isOpen) {
      item.classList.add("open");
      a.style.maxHeight = a.scrollHeight + "px";
      q.setAttribute("aria-expanded", "true");
    }
  });
});

// 7) Scroll reveal
const revealEls = document.querySelectorAll(".section__head, .service, .project, .checks li, .slider, .acc, .form");
revealEls.forEach(el => el.classList.add("reveal"));
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("visible");
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObserver.observe(el));

// 8) Contact form validation (front-end demo only)
const form = document.getElementById("contactForm");
const msg = document.getElementById("formMsg");
form.addEventListener("submit", e => {
  e.preventDefault();
  let valid = true;
  form.querySelectorAll("input, select, textarea").forEach(field => {
    const ok = field.checkValidity();
    field.classList.toggle("invalid", !ok);
    if (!ok) valid = false;
  });
  if (!valid) {
    msg.textContent = "Please fill in all fields correctly.";
    msg.className = "form__msg err";
    return;
  }
  const firstName = form.name.value.trim().split(" ")[0];
  msg.textContent = `Thanks, ${firstName}! We'll get back to you within one business day.`;
  msg.className = "form__msg ok";
  form.reset();
});

// 9) Footer year
document.getElementById("year").textContent = new Date().getFullYear();
