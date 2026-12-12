/* =========================================================
   ✏️ عدّل بياناتك هنا فقط — EDIT YOUR DETAILS HERE ONLY
   ========================================================= */
const PROFILE = {
  name: { en: "Abdulrahman Alabdulwahab", ar: "عبدالرحمن العبدالوهاب" },
  email: "jnaser892@gmail.com",
  whatsapp: "96594447121",          // رقمك بالصيغة الدولية بدون + أو أصفار في البداية
  github: "https://github.com/jnaser892-beep",
  linkedin: "",                     // اتركه فارغًا ليختفي الرابط من الموقع
  upwork: "https://www.upwork.com/freelancers/~016243fa2b7a9da031",
  khamsat: "https://khamsat.com/user/abdulrahman_wahab"
};

/* ---------- Translations ---------- */
const T = {
  en: {
    "nav.work": "Work", "nav.services": "Services", "nav.about": "About", "nav.contact": "Contact",
    "hero.status": "Available for new projects", "hero.hi": "Hi, I'm",
    "hero.lead": "I build fast, mobile-friendly websites that help small businesses get more customers online.",
    "hero.cta1": "View my work", "hero.cta2": "Let's talk",
    "work.title": "Selected work", "work.view": "View live →",
    "work.p1.title": "Sufra Restaurant", "work.p1.desc": "Arabic (RTL) landing page with filterable menu, booking form and animations.",
    "work.p2.title": "Northbeam Engineering", "work.p2.desc": "Corporate website with project gallery, testimonial slider, FAQ and contact form.",
    "work.p3.title": "Your project here", "work.p3.desc": "I'm taking on new clients. Your website could be the next one on this list.", "work.p3.cta": "Start a project →",
    "services.title": "Services & starting prices", "services.from": "from", "services.popular": "Most popular",
    "services.s1.title": "Landing Page", "services.s1.f1": "One responsive page", "services.s1.f2": "Contact / WhatsApp button", "services.s1.f3": "Delivered in 3–5 days",
    "services.s2.title": "Business Website", "services.s2.f1": "Up to 5 sections or pages", "services.s2.f2": "Arabic, English or both", "services.s2.f3": "Basic SEO setup",
    "services.s3.title": "Fixes & Updates", "services.s3.f1": "Bug fixes and layout issues", "services.s3.f2": "Mobile responsiveness", "services.s3.f3": "Content and design updates",
    "about.title": "About me",
    "about.p1": "I'm a web developer focused on clean, fast websites for small businesses, restaurants, clinics and startups.",
    "about.p2": "I care about clear communication, honest timelines and delivering work that looks great on every phone.",
    "about.rtl": "Arabic / RTL sites",
    "contact.title": "Have a project in mind?", "contact.lead": "Send me a message and I'll reply within 24 hours with a plan and a price.",
    "contact.copy": "Copy email", "contact.copied": "Email copied ✓",
    typed: ["Web Developer", "Landing Page Builder", "WordPress Developer"]
  },
  ar: {
    "nav.work": "أعمالي", "nav.services": "الخدمات", "nav.about": "عني", "nav.contact": "تواصل",
    "hero.status": "متاح لمشاريع جديدة", "hero.hi": "مرحبًا، أنا",
    "hero.lead": "أبني مواقع سريعة ومتجاوبة مع الجوال تساعد المشاريع الصغيرة على جذب عملاء أكثر.",
    "hero.cta1": "شاهد أعمالي", "hero.cta2": "لنتحدث",
    "work.title": "أعمال مختارة", "work.view": "← شاهد الموقع",
    "work.p1.title": "مطعم سُفرة", "work.p1.desc": "صفحة هبوط عربية مع قائمة طعام قابلة للتصفية ونموذج حجز وحركات.",
    "work.p2.title": "شركة Northbeam", "work.p2.desc": "موقع شركة مع معرض مشاريع وآراء عملاء وأسئلة شائعة ونموذج تواصل.",
    "work.p3.title": "مشروعك هنا", "work.p3.desc": "أستقبل عملاء جددًا الآن. قد يكون موقعك هو التالي في هذه القائمة.", "work.p3.cta": "← ابدأ مشروعك",
    "services.title": "الخدمات والأسعار المبدئية", "services.from": "تبدأ من", "services.popular": "الأكثر طلبًا",
    "services.s1.title": "صفحة هبوط", "services.s1.f1": "صفحة واحدة متجاوبة", "services.s1.f2": "زر تواصل / واتساب", "services.s1.f3": "تسليم خلال 3–5 أيام",
    "services.s2.title": "موقع شركة", "services.s2.f1": "حتى 5 أقسام أو صفحات", "services.s2.f2": "عربي أو إنجليزي أو الاثنين", "services.s2.f3": "تهيئة أساسية لمحركات البحث",
    "services.s3.title": "إصلاحات وتعديلات", "services.s3.f1": "إصلاح الأخطاء ومشاكل التصميم", "services.s3.f2": "التوافق مع الجوال", "services.s3.f3": "تحديث المحتوى والتصميم",
    "about.title": "عني",
    "about.p1": "مطوّر مواقع أركّز على بناء مواقع نظيفة وسريعة للمشاريع الصغيرة والمطاعم والعيادات والشركات الناشئة.",
    "about.p2": "أهتم بالتواصل الواضح والمواعيد الصادقة، وتسليم عمل يظهر بشكل رائع على كل جوال.",
    "about.rtl": "مواقع عربية (RTL)",
    "contact.title": "عندك مشروع؟", "contact.lead": "أرسل لي رسالة وسأرد خلال 24 ساعة بخطة وسعر واضح.",
    "contact.copy": "نسخ الإيميل", "contact.copied": "تم نسخ الإيميل ✓",
    typed: ["مطوّر مواقع", "صانع صفحات هبوط", "مطوّر ووردبريس"]
  }
};

let lang = localStorage.getItem("lang") || "en";

/* ---------- Fill profile data ---------- */
function fillProfile() {
  const name = PROFILE.name[lang];
  document.querySelectorAll('[data-fill="name"]').forEach(el => (el.textContent = name));
  const initials = PROFILE.name.en.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
  document.querySelectorAll('[data-fill="initials"]').forEach(el => (el.textContent = initials));
  document.title = `${name} | ${T[lang].typed[0]}`;
}
const waText = encodeURIComponent("Hi! I saw your portfolio and I'd like to discuss a website.");
document.getElementById("waLink").href = `https://wa.me/${PROFILE.whatsapp}?text=${waText}`;
document.getElementById("mailLink").href = `mailto:${PROFILE.email}`;
// روابط الحسابات: الرابط الفارغ يختفي من الصفحة
["github", "linkedin", "upwork", "khamsat"].forEach(key => {
  const el = document.getElementById(key + "Link");
  if (PROFILE[key]) el.href = PROFILE[key];
  else el.remove();
});

/* ---------- Language switch ---------- */
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const text = T[lang][el.dataset.i18n];
    if (text) el.textContent = text;
  });
  document.getElementById("langBtn").textContent = lang === "ar" ? "EN" : "عربي";
  fillProfile();
  restartTyping();
}
document.getElementById("langBtn").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en";
  localStorage.setItem("lang", lang);
  applyLang();
});

/* ---------- Dark mode ---------- */
const themeBtn = document.getElementById("themeBtn");
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeBtn.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("theme", theme);
}
setTheme(localStorage.getItem("theme") ||
  (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
themeBtn.addEventListener("click", () =>
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));

/* ---------- Typing effect ---------- */
const typedEl = document.getElementById("typed");
let typingTimer;
function restartTyping() {
  clearTimeout(typingTimer);
  const words = T[lang].typed;
  let w = 0, i = 0, deleting = false;
  (function step() {
    const word = words[w];
    i += deleting ? -1 : 1;
    typedEl.textContent = word.slice(0, i);
    let delay = deleting ? 45 : 90;
    if (!deleting && i === word.length) { deleting = true; delay = 1600; }
    else if (deleting && i === 0) { deleting = false; w = (w + 1) % words.length; delay = 300; }
    typingTimer = setTimeout(step, delay);
  })();
}

/* ---------- Copy email ---------- */
document.getElementById("copyBtn").addEventListener("click", async () => {
  const msg = document.getElementById("copyMsg");
  try {
    await navigator.clipboard.writeText(PROFILE.email);
    msg.textContent = T[lang]["contact.copied"];
  } catch {
    msg.textContent = PROFILE.email;
  }
  setTimeout(() => (msg.textContent = ""), 2500);
});

/* ---------- Navbar border + reveal ---------- */
const nav = document.getElementById("nav");
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 10));

const revealEls = document.querySelectorAll(".section__title, .work__card, .plan, .about p, .skills, .contact__btns");
revealEls.forEach(el => el.classList.add("reveal"));
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

document.getElementById("year").textContent = new Date().getFullYear();
applyLang();
