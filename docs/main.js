/* ============================================================
   PC review — интерфейс сайта
   ============================================================ */

(function () {
  "use strict";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const apiMeta = $('meta[name="api-base"]');
  const API_BASE = (apiMeta ? apiMeta.content : "").replace(/\/+$/, "");
  const isRelay = /script\.google\.com\/macros\/s\//.test(API_BASE);
  const api = (path, params) => {
    const query = new URLSearchParams();
    if (isRelay) query.set("path", path);
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value != null && value !== "") query.set(key, value);
      });
    }
    const qs = query.toString();
    if (isRelay) return `${API_BASE}?${qs}`;
    return `${API_BASE}${path}${qs ? `?${qs}` : ""}`;
  };
  const hasApi = Boolean(API_BASE);

  const CLIENT_ID_KEY = "pc-review-client-id";
  const getClientId = () => {
    try {
      let id = localStorage.getItem(CLIENT_ID_KEY);
      if (!id) {
        id = window.crypto?.randomUUID
          ? window.crypto.randomUUID()
          : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
        localStorage.setItem(CLIENT_ID_KEY, id);
      }
      return id;
    } catch {
      return "";
    }
  };

  const offlineMessage = `Онлайн-заявка временно недоступна. Позвоните нам:
    <a href="tel:+79524307976">+7 (952) 430-79-76</a> или напишите в Telegram.
    <span class="status-actions">
      <a href="tel:+79524307976">Позвонить</a>
      <a href="https://t.me/pc_skupka" target="_blank" rel="noopener noreferrer">Открыть Telegram</a>
    </span>`;

  /* ---------- Текущий год ---------- */
  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Активная навигация ---------- */
  const page = document.body.dataset.page;
  if (page) {
    $$("[data-nav]").forEach((link) => {
      if (link.dataset.nav === page) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  /* ---------- Шапка при скролле ---------- */
  const header = $("#header");
  const toTop = $("#toTop");

  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", y > 8);
    if (toTop) toTop.classList.toggle("is-visible", y > 620);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  if (toTop) {
    toTop.addEventListener("click", (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- Мобильное меню ---------- */
  const burger = $("#burger");
  const mobileMenu = $("#mobileMenu");

  const setMenu = (open) => {
    if (!burger || !mobileMenu) return;
    burger.setAttribute("aria-expanded", String(open));
    mobileMenu.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
  };

  if (burger && mobileMenu) {
    burger.addEventListener("click", () => {
      setMenu(burger.getAttribute("aria-expanded") !== "true");
    });

    $$("a", mobileMenu).forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenu(false);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 940) setMenu(false);
    });
  }

  /* ---------- Плавающие кнопки не мешают форме на мобильных ---------- */
  const floating = $(".floating");
  const formPanel = $("#form");

  if (floating && formPanel && "IntersectionObserver" in window) {
    let formInView = false;

    const syncFloats = () => {
      floating.classList.toggle(
        "is-hidden",
        formInView && window.innerWidth <= 940
      );
    };

    const floatObserver = new IntersectionObserver(
      (entries) => {
        formInView = entries.some((entry) => entry.isIntersecting);
        syncFloats();
      },
      { threshold: 0.18 }
    );

    floatObserver.observe(formPanel);
    window.addEventListener("resize", syncFloats);
  }

  /* ---------- Появление блоков при скролле ---------- */
  const revealItems = $$(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealItems.forEach((item) => observer.observe(item));
  }

  /* ---------- Мягкий свет за курсором на главной ---------- */
  const hero = $(".hero");
  if (hero && !reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    hero.addEventListener("pointermove", (event) => {
      const rect = hero.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      hero.style.setProperty("--mx", `${x}%`);
      hero.style.setProperty("--my", `${y}%`);
    });
  }

  /* ---------- Подсветка текущих фильтров каталога ---------- */
  const filters = $$(".filter");
  if (filters.length) {
    const cards = $$(".catalog-grid > [data-category]");

    filters.forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.dataset.filter || "all";
        filters.forEach((item) => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });

        cards.forEach((card) => {
          const visible = filter === "all" || card.dataset.category === filter;
          card.hidden = !visible;
        });
      });
    });
  }

  /* ---------- Предвыбор сборки из ссылки ?build= ---------- */
  const buildSelect = $("#build");
  const buildHint = $("#buildHint");

  const showBuildHint = (text) => {
    if (!buildHint) return;
    buildHint.textContent = `Вы выбрали: ${text}`;
    buildHint.classList.add("is-visible");
  };

  if (buildSelect) {
    const requested = new URLSearchParams(window.location.search).get("build");
    if (requested) {
      const option = Array.from(buildSelect.options).find(
        (item) => item.value === requested.toLowerCase()
      );
      if (option) {
        buildSelect.value = option.value;
        showBuildHint(option.textContent.trim());
      }
    }

    buildSelect.addEventListener("change", () => {
      const option = buildSelect.options[buildSelect.selectedIndex];
      if (buildHint) {
        if (option && option.value !== "custom") {
          showBuildHint(option.textContent.trim());
        } else {
          buildHint.classList.remove("is-visible");
        }
      }
    });

    /* ---------- Передача сборки из конфигуратора ---------- */
    if (page === "contacts") {
      let storedConfig = "";
      try {
        storedConfig = sessionStorage.getItem("pc-review-config") || "";
      } catch (error) {
        storedConfig = "";
      }

      if (storedConfig) {
        buildSelect.value = "custom";
        const messageField = $("#message");
        if (messageField) {
          const currentMessage = messageField.value.trim();
          messageField.value = currentMessage
            ? `${storedConfig}\n\n${currentMessage}`
            : storedConfig;
        }
        showBuildHint("Своя конфигурация");
        try {
          sessionStorage.removeItem("pc-review-config");
        } catch (error) {
          /* Если хранилище недоступно, текст уже перенесён в форму. */
        }
      }
    }
  }

  /* ---------- Маска телефона ---------- */
  const phoneInput = $("#phone");

  const formatPhone = (value) => {
    let digits = value.replace(/\D/g, "");
    if (!digits) return "";
    if (digits.startsWith("8")) digits = `7${digits.slice(1)}`;
    if (!digits.startsWith("7")) digits = `7${digits}`;
    digits = digits.slice(0, 11);

    const rest = digits.slice(1);
    let result = "+7";
    if (rest.length) result += ` (${rest.slice(0, 3)}`;
    if (rest.length >= 3) result += `) ${rest.slice(3, 6)}`;
    if (rest.length >= 6) result += `-${rest.slice(6, 8)}`;
    if (rest.length >= 8) result += `-${rest.slice(8, 10)}`;
    return result;
  };

  if (phoneInput) {
    phoneInput.addEventListener("input", () => {
      phoneInput.value = formatPhone(phoneInput.value);
    });

    phoneInput.addEventListener("focus", () => {
      if (!phoneInput.value) phoneInput.value = "+7 (";
    });

    phoneInput.addEventListener("blur", () => {
      if (phoneInput.value.replace(/\D/g, "").length <= 1) phoneInput.value = "";
    });
  }

  /* ---------- Форма заявки ---------- */
  const form = $("#tgForm");

  if (form) {
    const status = $("#formStatus");
    const submitBtn = $("#submitBtn");

    const setStatus = (message, type) => {
      if (!status) return;
      status.className = `form-status is-visible is-${type}`;
      status.innerHTML = message;
    };

    const clearStatus = () => {
      if (!status) return;
      status.className = "form-status";
      status.innerHTML = "";
    };

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      clearStatus();

      const name = $("#name").value.trim();
      const phone = ($("#phone")?.value || "").trim();
      const email = $("#email").value.trim();
      const build = buildSelect ? buildSelect.value : "";
      const budget = $("#budget") ? $("#budget").value : "";
      const message = $("#message").value.trim();
      const agreement = $("#agreement").checked;
      const company = $("#company") ? $("#company").value : "";

      if (name.length < 2) {
        setStatus("Пожалуйста, укажите имя — минимум 2 символа.", "error");
        $("#name").focus();
        return;
      }

      if (phone.replace(/\D/g, "").length !== 11) {
        setStatus("Укажите телефон полностью: +7 (___) ___-__-__.", "error");
        phoneInput?.focus();
        return;
      }

      if (!agreement) {
        setStatus("Нужно согласие на обработку персональных данных.", "error");
        $("#agreement").focus();
        return;
      }

      if (!hasApi) {
        setStatus(offlineMessage, "error");
        return;
      }

      submitBtn.disabled = true;
      const initialLabel = submitBtn.textContent;
      submitBtn.textContent = "Отправляем…";
      setStatus("Отправляем заявку, это займёт пару секунд.", "success");

      try {
        const response = await fetch(api("/api/submit-order"), {
          method: "POST",
          headers: {
            "Content-Type": isRelay ? "text/plain;charset=utf-8" : "application/json",
          },
          body: JSON.stringify({
            name,
            phone,
            email,
            build,
            budget,
            message,
            company,
            agreement: true,
            clientId: getClientId(),
            clientUa: navigator.userAgent,
          }),
        });

        const result = await response.json().catch(() => ({}));

        if (result.error) {
          throw new Error(result.error);
        }

        if (!response.ok || !result.success) {
          throw new Error("Сервер не принял заявку");
        }

        form.reset();
        if (buildHint) buildHint.classList.remove("is-visible");
        setStatus(
          "Заявка отправлена. Свяжемся с вами в течение 15 минут в рабочее время.",
          "success"
        );

        window.setTimeout(() => {
          if (status && status.classList.contains("is-success")) clearStatus();
        }, 12000);
      } catch (error) {
        console.error("Ошибка отправки заявки:", error);
        setStatus(offlineMessage, "error");
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = initialLabel;
      }
    });
  }

  /* ---------- Счётчик посетителей (тихо, если backend недоступен) ---------- */
  const counter = $("#visitorCounter");
  const counterValue = $("#visitorCount");

  if (counter && counterValue && hasApi) {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 6000);

    (async () => {
      try {
        await fetch(api("/api/visitors/register", { clientId: getClientId(), clientUa: navigator.userAgent }), {
          method: "POST",
          headers: {
            "Content-Type": isRelay ? "text/plain;charset=utf-8" : "application/json",
          },
          body: "{}",
          signal: controller.signal,
        });

        const response = await fetch(api("/api/visitors/today"), {
          signal: controller.signal,
        });
        if (!response.ok) return;

        const data = await response.json();
        if (typeof data.count === "number" && data.count > 0) {
          counterValue.textContent = new Intl.NumberFormat("ru-RU").format(data.count);
          counter.hidden = false;
        }
      } catch (error) {
        /* счётчик не критичен — просто не показываем */
      } finally {
        window.clearTimeout(timer);
      }
    })();
  }
})();
