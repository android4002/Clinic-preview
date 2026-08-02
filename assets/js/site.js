(function () {
  "use strict";

  const data = window.ClinicData || {};
  const page = document.body.dataset.page || "";
  const baseName = "Клиника Равновесие";
  const arrowIcon = `<svg class="arrow-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5"/></svg>`;
  const directionIcons = {
    therapy: `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M9 4v8a7 7 0 0 0 14 0V4M6 4h6M20 4h6M16 19v3a5 5 0 0 0 10 0v-3"/><circle cx="26" cy="17" r="2"/></svg>`,
    pediatrics: `<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="15" r="9"/><path d="M10 13h.1M22 13h.1M12 19c2.7 2 5.3 2 8 0M9 7 6 4M23 7l3-3"/></svg>`,
    cardiology: `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 16h6l2.5-6 4 13 3-8H28M16 28C8 23 4 18 4 12a6 6 0 0 1 11-3 6 6 0 0 1 11 3"/></svg>`,
    neurology: `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 5c-5-4-10 1-8 6-4 2-3 9 2 10-1 5 5 8 8 4 3 4 9 1 8-4 5-1 6-8 2-10 2-5-3-10-8-6Z"/><path d="M16 5v20M10 11c3 0 4 2 6 4M22 11c-3 0-4 2-6 4M10 20c3 0 4-2 6-4M22 20c-3 0-4-2-6-4"/></svg>`,
    endocrinology: `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 27V13M16 20c-7 0-10-4-10-10 7 0 10 4 10 10ZM16 16c7 0 10-4 10-10-7 0-10 4-10 10Z"/></svg>`,
    gynecology: `<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="12" r="8"/><path d="M16 20v9M11 25h10"/></svg>`,
    urology: `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M10 7c-5 2-5 11 0 13 3 1 5-2 5-5V8c-1-2-3-2-5-1ZM22 7c5 2 5 11 0 13-3 1-5-2-5-5V8c1-2 3-2 5-1ZM12 21v5M20 21v5M12 26h8"/></svg>`,
    ent: `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M20 24c-1 4-7 3-7-1 0-4 5-4 6-8 1-4-3-7-7-5-4 2-4 8 0 10M22 8c4 4 4 10 1 14"/></svg>`,
    dermatology: `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 4c6 6 10 10 10 16a10 10 0 0 1-20 0c0-6 4-10 10-16Z"/><path d="M11 21c2 2 8 2 10-2"/></svg>`,
  };

  const nav = [
    ["directions", "Направления", "directions.html"],
    ["services", "Услуги и цены", "services.html"],
    ["doctors", "Врачи", "doctors.html"],
    ["diagnostics", "Диагностика", "diagnostics.html"],
    ["patients", "Пациентам", "preparation.html"],
    ["about", "О клинике", "about.html"],
    ["contacts", "Контакты", "contacts.html"],
  ];

  const activeGroup =
    {
      direction: "directions",
      service: "services",
      prices: "services",
      doctor: "doctors",
      preparation: "patients",
      faq: "patients",
      articles: "patients",
      article: "patients",
      appointment: "appointment",
      documents: "patients",
      privacy: "patients",
      consent: "patients",
      disclaimer: "patients",
      license: "patients",
    }[page] || page;

  function navLinks() {
    return nav
      .map(([id, label, href]) => {
        const current =
          activeGroup === id ? ' aria-current="page" class="is-current"' : "";
        return `<li><a href="${href}"${current}>${label}</a></li>`;
      })
      .join("");
  }

  const header = document.querySelector("[data-site-header]");
  if (header) {
    header.innerHTML = `
      <a class="skip-link" href="#main">К основному содержанию</a>
      <div class="site-header__inner shell">
        <a class="brand" href="index.html" aria-label="${baseName}, главная">
          <img src="assets/img/clinic/mark.webp" width="44" height="44" alt="" aria-hidden="true">
          <span><strong>Клиника Равновесие</strong><small>медицина, в которой всё понятно</small></span>
        </a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav"><span></span><span></span><span></span><span class="sr-only">Открыть меню</span></button>
        <nav class="primary-nav" id="primary-nav" aria-label="Основная навигация"><ul>${navLinks()}</ul><a class="button button--small" href="appointment.html"${page === "appointment" ? ' aria-current="page"' : ""}>Записаться</a></nav>
      </div>`;
  }

  const footer = document.querySelector("[data-site-footer]");
  if (footer) {
    footer.innerHTML = `
      <div class="emergency-ribbon"><div class="shell"><div><strong>Нужна помощь сейчас?</strong><span>При угрозе жизни не заполняйте форму на сайте.</span></div><div class="emergency-ribbon__number">112 <small>единый номер</small></div></div></div>
      <div class="footer-main shell">
        <div class="footer-brand"><a class="brand brand--footer" href="index.html"><img src="assets/img/clinic/mark.webp" width="42" height="42" alt=""><span><strong>Клиника Равновесие</strong><small>медицина, в которой всё понятно</small></span></a><p>Помогаем сориентироваться в направлениях, подготовке к приёму и записи.</p></div>
        <div><h2>Навигация</h2><ul><li><a href="directions.html">Направления</a></li><li><a href="services.html">Услуги и цены</a></li><li><a href="diagnostics.html">Диагностика</a></li><li><a href="contacts.html">Контакты</a></li></ul></div>
        <div><h2>Пациентам</h2><ul><li><a href="preparation.html">Подготовка к приёму</a></li><li><a href="faq.html">Частые вопросы</a></li><li><a href="articles.html">Статьи</a></li><li><a href="appointment.html">Запись и связь</a></li></ul></div>
        <div><h2>Документы</h2><ul><li><a href="documents.html">Все документы</a></li><li><a href="privacy.html">Политика конфиденциальности</a></li><li><a href="personal-data-consent.html">Согласие на обработку данных</a></li><li><a href="medical-disclaimer.html">Медицинский дисклеймер</a></li><li><a href="license.html">Сведения о лицензии</a></li></ul></div>
      </div>
      <div class="footer-bottom shell"><span>© Клиника Равновесие</span><span>Информация на сайте не является публичной офертой</span></div>`;
  }

  const toggle = document.querySelector(".menu-toggle");
  const primaryNav = document.querySelector(".primary-nav");
  let previousFocus = null;
  function closeMenu(returnFocus) {
    if (!toggle || !primaryNav) return;
    toggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    toggle.querySelector(".sr-only").textContent = "Открыть меню";
    if (returnFocus && previousFocus) previousFocus.focus();
  }
  if (toggle && primaryNav) {
    toggle.addEventListener("click", function () {
      const open = toggle.getAttribute("aria-expanded") === "true";
      if (open) return closeMenu(false);
      previousFocus = document.activeElement;
      toggle.setAttribute("aria-expanded", "true");
      primaryNav.classList.add("is-open");
      document.body.classList.add("menu-open");
      toggle.querySelector(".sr-only").textContent = "Закрыть меню";
      const first = primaryNav.querySelector("a");
      if (first) first.focus();
    });
    primaryNav.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu(true);
      if (event.key === "Tab" && primaryNav.classList.contains("is-open")) {
        const items = [...primaryNav.querySelectorAll("a,button")];
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  document
    .querySelectorAll("[data-directions]")
    .forEach((node) => renderDirections(node));
  document
    .querySelectorAll("[data-services]")
    .forEach((node) => renderServices(node));
  document
    .querySelectorAll("[data-diagnostics]")
    .forEach((node) => renderDiagnostics(node));
  document
    .querySelectorAll("[data-preparation]")
    .forEach((node) => renderPreparation(node));
  document
    .querySelectorAll("[data-articles]")
    .forEach((node) => renderArticles(node));

  function directionHref(item) {
    return `direction.html#${item.id}`;
  }
  function renderDirections(node) {
    const compact = node.dataset.directions === "compact";
    const items = (data.directions || [])
      .map(
        (item, index) => `
      <article class="${compact ? "direction-tile" : "directory-row"}" data-filter-item data-search="${(item.name + " " + item.summary + " " + item.audience).toLowerCase()}">
        <span class="directory-index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
        <span class="direction-icon">${directionIcons[item.id] || directionIcons.therapy}</span>
        <div><h3><a href="${directionHref(item)}">${item.name}</a></h3>${compact ? "" : `<p>${item.summary}</p><small>${item.audience}</small>`}</div>
        <a class="text-link" href="${directionHref(item)}" aria-label="Подробнее: ${item.name}"><span>${compact ? "Открыть" : "Подробнее"}</span>${arrowIcon}</a>
      </article>`,
      )
      .join("");
    node.innerHTML = items;
  }
  function renderServices(node) {
    const limit = Number(node.dataset.limit || 0);
    const items = limit
      ? (data.directions || []).slice(0, limit)
      : data.directions || [];
    node.innerHTML = items
      .map(
        (item) => `
      <article class="directory-row" data-filter-item data-search="${(item.service + " " + item.name).toLowerCase()}">
        <div><h3><a href="service.html#${item.id}">${item.service}</a></h3><p>${item.name}</p></div>
        <span class="data-status">${item.price}</span>
        <a class="text-link" href="service.html#${item.id}">Подробнее ${arrowIcon}</a>
      </article>`,
      )
      .join("");
  }
  function renderDiagnostics(node) {
    node.innerHTML = (data.diagnostics || [])
      .map(
        (item, index) => `
      <article class="diagnostic-item"><span>${String(index + 1).padStart(2, "0")}</span><div><h3>${item.name}</h3><p>${item.summary}</p><a class="text-link" href="preparation.html#${item.id}">Подготовка ${arrowIcon}</a></div></article>`,
      )
      .join("");
  }
  function renderPreparation(node) {
    node.innerHTML = (data.preparation || [])
      .map(
        (item) =>
          `<article class="directory-row"><div><h3><a href="preparation.html#${item.id}">${item.name}</a></h3><p>${item.summary}</p></div><a class="text-link" href="preparation.html#${item.id}">Открыть ${arrowIcon}</a></article>`,
      )
      .join("");
  }
  function renderArticles(node) {
    node.innerHTML = (data.articles || [])
      .map(
        (item, index) =>
          `<article class="article-row"><span class="article-index">0${index + 1}</span><small>${item.category}</small><h3><a href="article.html#${item.id}">${item.title}</a></h3><p>${item.summary}</p><a class="text-link" href="article.html#${item.id}">Читать ${arrowIcon}</a></article>`,
      )
      .join("");
  }

  document.querySelectorAll("[data-filter]").forEach(function (input) {
    input.addEventListener("input", applyFilter);
  });
  function applyFilter() {
    const scope = this.closest("[data-filter-scope]") || document;
    const query = this.value.trim().toLowerCase();
    let visible = 0;
    scope.querySelectorAll("[data-filter-item]").forEach((item) => {
      const match = item.dataset.search.includes(query);
      item.hidden = !match;
      if (match) visible += 1;
    });
    const status = scope.querySelector("[data-filter-status]");
    if (status)
      status.textContent = visible
        ? `Найдено: ${visible}`
        : "Ничего не найдено. Попробуйте другой запрос.";
  }

  const appointmentForm = document.querySelector("[data-appointment-form]");
  if (appointmentForm) {
    const contact = appointmentForm.querySelector("#contact-value");
    const contactLabel = appointmentForm.querySelector("[for='contact-value']");
    function updateContact() {
      const method = appointmentForm.elements.contactMethod.value;
      contactLabel.textContent = method === "email" ? "Email" : "Телефон";
      contact.type = method === "email" ? "email" : "tel";
      contact.autocomplete = method === "email" ? "email" : "tel";
      contact.placeholder =
        method === "email" ? "name@example.ru" : "+7 900 000-00-00";
    }
    appointmentForm
      .querySelectorAll("[name='contactMethod']")
      .forEach((radio) => radio.addEventListener("change", updateContact));
    updateContact();
    appointmentForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const errors = [];
      appointmentForm
        .querySelectorAll("[aria-invalid='true']")
        .forEach((field) => field.removeAttribute("aria-invalid"));
      appointmentForm.querySelectorAll(".field-error").forEach((node) => {
        node.textContent = "";
      });
      [
        ["name", "Укажите имя."],
        ["contact", "Укажите способ связи."],
        ["consent", "Поставьте отметку о согласии."],
      ].forEach(([key, message]) => {
        const field = key === "contact" ? contact : appointmentForm.elements[key];
        const invalid =
          key === "consent"
            ? !field.checked
            : !String(field.value || "").trim();
        if (invalid) {
          field.setAttribute("aria-invalid", "true");
          const error = appointmentForm.querySelector(`[data-error='${key}']`);
          if (error) error.textContent = message;
          errors.push(field);
        }
      });
      const contactValue = contact.value.trim();
      const contactMethod = appointmentForm.elements.contactMethod.value;
      const invalidEmail =
        contactMethod === "email" &&
        contactValue &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactValue);
      const invalidPhone =
        contactMethod === "phone" &&
        contactValue &&
        contactValue.replace(/\D/g, "").length < 10;
      if (invalidEmail || invalidPhone) {
        contact.setAttribute("aria-invalid", "true");
        appointmentForm.querySelector("[data-error='contact']").textContent =
          invalidEmail
            ? "Проверьте формат email."
            : "Укажите телефон минимум из 10 цифр.";
        if (!errors.includes(contact)) errors.push(contact);
      }
      const summary = appointmentForm.querySelector("[data-form-status]");
      if (errors.length) {
        summary.textContent =
          "Заполните выделенные поля.";
        errors[0].focus();
        return;
      }
      summary.textContent =
        "Спасибо! Заявка принята, администратор свяжется с вами в рабочее время.";
      appointmentForm.reset();
      updateContact();
    });
  }
})();
