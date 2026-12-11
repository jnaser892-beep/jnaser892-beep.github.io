// 1) قائمة الجوال
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => navLinks.classList.remove("open"))
);

// 2) ظل الشريط العلوي عند التمرير
const nav = document.getElementById("nav");
window.addEventListener("scroll", () => nav.classList.toggle("scrolled", window.scrollY > 10));

// 3) فلترة القائمة
const tabs = document.querySelectorAll(".tab");
const cards = document.querySelectorAll(".card");
tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    const filter = tab.dataset.filter;
    cards.forEach(card => {
      card.classList.toggle("hide", filter !== "all" && card.dataset.cat !== filter);
    });
  });
});

// 4) عدّاد الأرقام
function animateCount(el) {
  const target = Number(el.dataset.count);
  const duration = 1500;
  const start = performance.now();
  function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    el.textContent = Math.floor(target * p).toLocaleString("ar-EG") + (p === 1 ? "+" : "");
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
document.querySelectorAll("[data-count]").forEach(animateCount);

// 5) ظهور الأقسام عند التمرير
const revealEls = document.querySelectorAll(".section__title, .card, .review, .features li, .about__box, .form");
revealEls.forEach(el => el.classList.add("reveal"));
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("visible");
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => observer.observe(el));

// 6) نموذج الحجز (تحقق من الحقول على الواجهة فقط)
const form = document.getElementById("bookingForm");
const msg = document.getElementById("formMsg");
const dateInput = form.querySelector('input[name="date"]');
dateInput.min = new Date().toISOString().split("T")[0];

form.addEventListener("submit", e => {
  e.preventDefault();
  let valid = true;
  form.querySelectorAll("input, select").forEach(field => {
    const ok = field.checkValidity();
    field.classList.toggle("invalid", !ok);
    if (!ok) valid = false;
  });
  if (!valid) {
    msg.textContent = "يرجى تعبئة جميع الحقول بشكل صحيح.";
    msg.className = "form__msg err";
    return;
  }
  const name = form.name.value.trim();
  msg.textContent = `شكرًا ${name}! تم استلام طلب الحجز وسنتواصل معك قريبًا ✅`;
  msg.className = "form__msg ok";
  form.reset();
});

// 7) سنة التذييل
document.getElementById("year").textContent = new Date().getFullYear();
