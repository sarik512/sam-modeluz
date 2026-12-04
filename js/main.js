(() => {
  "use strict";

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const TELEGRAM_ADMIN = "netelinatali";

  /* ---------- Шапка при прокрутке ---------- */
  const header = $(".header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Мобильное меню ---------- */
  const burger = $("#burger");
  const nav = $("#nav");
  const setMenu = (open) => {
    burger.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
    header.classList.toggle("menu-open", open);
  };
  burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
  $$("a", nav).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

  /* ---------- Активный пункт меню ---------- */
  const links = $$(".nav a");
  const sections = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => navObserver.observe(s));

  /* ---------- Появление при прокрутке ---------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("is-in");
      revealObserver.unobserve(en.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  // небольшая задержка между соседними элементами
  $$(".reveal").forEach((el) => {
    const siblings = $$(":scope > .reveal", el.parentElement);
    const i = siblings.indexOf(el);
    if (i > 0) el.style.transitionDelay = Math.min(i * 80, 400) + "ms";
    revealObserver.observe(el);
  });

  /* ---------- Счётчики ---------- */
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      const target = Number(el.dataset.count);
      countObserver.unobserve(el);
      if (target >= 1900 && target <= 2100) return; // год не анимируем
      const start = performance.now();
      const dur = 1400;
      const tick = (now) => {
        const p = Math.min((now - start) / dur, 1);
        const v = Math.round(target * (1 - Math.pow(1 - p, 3)));
        el.textContent = v.toLocaleString("ru-RU");
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.6 });
  $$("[data-count]").forEach((el) => countObserver.observe(el));

  /* ---------- Фото: подставляем, если файл есть ---------- */
  $$(".ph[data-img]").forEach((ph) => {
    const src = ph.dataset.img;
    const img = new Image();
    // абсолютный адрес: относительный url() в CSS-переменной считался бы от css/style.css
    const abs = new URL(src, document.baseURI).href;
    img.onload = () => { ph.style.setProperty("--img", `url("${abs}")`); ph.classList.add("is-loaded"); };
    img.onerror = () => ph.classList.add("is-empty");
    img.src = src;
  });

  /* ---------- Языки RU / UZ ---------- */
  const dict = window.SAM_I18N || {};
  const original = new Map();
  $$("[data-i18n],[data-i18n-html]").forEach((el) => original.set(el, el.innerHTML));

  const t = (key, lang) => (dict[lang] && dict[lang][key]) || (dict.ru && dict.ru[key]) || "";
  let currentLang = "ru";

  const applyLang = (lang) => {
    currentLang = lang;
    document.documentElement.lang = lang === "uz" ? "uz" : "ru";
    $$("[data-i18n],[data-i18n-html]").forEach((el) => {
      const key = el.dataset.i18n || el.dataset.i18nHtml;
      const value = lang === "ru" ? null : dict[lang] && dict[lang][key];
      if (value == null) { el.innerHTML = original.get(el); return; }
      if (el.dataset.i18nHtml) el.innerHTML = value; else el.textContent = value;
    });
    $$(".lang__btn").forEach((b) => b.classList.toggle("is-active", b.dataset.lang === lang));
    try { localStorage.setItem("sam-lang", lang); } catch (_) { /* private mode */ }
  };
  $$(".lang__btn").forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));
  let saved = null;
  try { saved = localStorage.getItem("sam-lang"); } catch (_) { /* ignore */ }
  if (saved === "uz") applyLang("uz");

  /* ---------- Кнопки, выбирающие направление в форме ---------- */
  $$("[data-pick]").forEach((btn) => btn.addEventListener("click", () => {
    const radio = $(`#applyForm input[name="dir"][value="${btn.dataset.pick}"]`);
    if (radio) radio.checked = true;
  }));

  /* ---------- Форма заявки → Telegram ---------- */
  const form = $("#applyForm");
  const status = $("#formStatus");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const age = String(data.get("age") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const insta = String(data.get("insta") || "").trim();
    const dir = String(data.get("dir") || "");

    const required = { name, age, phone };
    let ok = true;
    Object.entries(required).forEach(([field, val]) => {
      const input = form.elements[field];
      const bad = !val;
      input.classList.toggle("is-invalid", bad);
      if (bad) ok = false;
    });
    if (!ok) {
      status.textContent = t("msg.invalid", currentLang);
      status.className = "form__status is-err";
      return;
    }

    const L = (key) => t(key, currentLang);
    const message = [
      L("msg.hello"),
      `${L("msg.dir")}: ${dir}`,
      `${L("msg.name")}: ${name}`,
      `${L("msg.age")}: ${age}`,
      `${L("msg.phone")}: ${phone}`,
      insta ? `Instagram: ${insta}` : null
    ].filter(Boolean).join("\n");

    // Текст подставляется в поле ввода чата через ?text= (deep link Telegram).
    // Дополнительно копируем в буфер — на случай клиента, который параметр не поддерживает.
    // Копирование запускаем до window.open, пока у страницы есть фокус и жест пользователя.
    const copying = navigator.clipboard
      ? navigator.clipboard.writeText(message).then(() => true, () => false)
      : Promise.resolve(false);
    window.open(`https://t.me/${TELEGRAM_ADMIN}?text=${encodeURIComponent(message)}`, "_blank", "noopener");

    const copied = await copying;
    status.textContent = t(copied ? "msg.ok" : "msg.okNoCopy", currentLang);
    status.className = "form__status is-ok";
  });

  form.addEventListener("input", (e) => e.target.classList.remove("is-invalid"));

  /* ---------- Год в подвале ---------- */
  $("#year").textContent = new Date().getFullYear();
})();
