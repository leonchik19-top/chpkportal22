/* ==========================================================================
   CHPK MOBILE CONTROLLER v6.1 — ONLY <= 768px (Desktop > 768px untouched)
   - Полный переход на отдельную страницу при открытии пунктов из "Меню"
   - Добавлены разделы "Направления" и "Полезное" с данными из index.html
   - Мобильный калькулятор стипендии
   - Мобильная галерея: только кнопка "Фильтры" на основном экране
   - Лайки и комментарии в стиле ВК Mobile
   ========================================================================== */
(function () {
  "use strict";

  const BP = 768;
  const LIKES_KEY = "chpk_m_vk_likes_v1";
  const COMMENTS_KEY = "chpk_m_vk_comments_v1";
  const THEME_KEY = "chpk_m_dark_theme_v1";
  const DAY_ORDER = ["ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ"];

  const SAMPLE_GALLERY = [
    {
      id: "gal-1",
      title: "Переход на платформу «Госуслуги Моя школа»",
      date: "01.09.2026",
      topic: "projects",
      campus: "cheboksary",
      desc: "Цифровые сервисы и учебный процесс в ЧПК им. Н.В. Никольского.",
      image: "https://fs02.rchuv.ru/rchuv25/chpk/news/2026/07/01/d0a56706-9673-42ef-b395-f895da7cfb0a/1000159798.jpg",
      baseLikes: 24
    },
    {
      id: "gal-2",
      title: "Студенческая жизнь и события колледжа",
      date: "15.10.2026",
      topic: "events",
      campus: "cheboksary",
      desc: "Встречи, конкурсы и активности студентов учебных корпусов.",
      image: "https://fs02.rchuv.ru/rchuv25/chpk/news/2026/07/01/d0a56706-9673-42ef-b395-f895da7cfb0a/1000159798.jpg",
      baseLikes: 18
    },
    {
      id: "gal-3",
      title: "Проекты и компетенции ЧПК",
      date: "28.11.2026",
      topic: "projects",
      campus: "all",
      desc: "Практическая подготовка, проектные команды и развитие навыков.",
      image: "https://fs02.rchuv.ru/rchuv25/chpk/news/2026/07/01/d0a56706-9673-42ef-b395-f895da7cfb0a/1000159798.jpg",
      baseLikes: 31
    }
  ];

  let activeTab = "news"; // "news" | "schedule" | "notes" | "menu"
  let activeSubPage = null; // null | "stipend" | "gallery" | "events" | "activities" | "useful" | "projects"
  let selectedDay = "ПН";
  let galFilters = { topic: "all", campus: "all", q: "" };
  let activeCommentTarget = null;

  function isMobile() {
    return window.innerWidth <= BP;
  }

  function loadJson(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      window.localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  function getLikesState() {
    return loadJson(LIKES_KEY, {});
  }

  function toggleLike(itemId, baseLikes) {
    const state = getLikesState();
    const cur = state[itemId] || { liked: false, count: baseLikes || 0 };
    const nextLiked = !cur.liked;
    const nextCount = Math.max(0, (cur.count ?? baseLikes ?? 0) + (nextLiked ? 1 : -1));
    state[itemId] = { liked: nextLiked, count: nextCount };
    saveJson(LIKES_KEY, state);
    return state[itemId];
  }

  function getCommentsList(itemId) {
    const all = loadJson(COMMENTS_KEY, {});
    return Array.isArray(all[itemId]) ? all[itemId] : [];
  }

  function addComment(itemId, text) {
    const clean = (text || "").trim();
    if (!clean) return [];
    const all = loadJson(COMMENTS_KEY, {});
    const list = Array.isArray(all[itemId]) ? all[itemId] : [];
    let author = "Студент ЧПК";
    try {
      const u = JSON.parse(window.localStorage.getItem("chpk_portal_user_v4") || "{}");
      if (u.name) author = u.name;
    } catch (_) {}
    list.push({ author, text: clean, time: new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }) });
    all[itemId] = list;
    saveJson(COMMENTS_KEY, all);
    return list;
  }

  function renderVkBarHtml(itemId, baseLikes) {
    const likesState = getLikesState()[itemId];
    const liked = Boolean(likesState && likesState.liked);
    const count = likesState && typeof likesState.count === "number" ? likesState.count : (baseLikes || 0);
    const commentsCount = getCommentsList(itemId).length;
    return `
      <div class="m-vk-bar">
        <button type="button" class="m-vk-btn ${liked ? "is-liked" : ""}" data-m-like="${itemId}" data-m-base-likes="${baseLikes || 0}">
          <span>${liked ? "♥" : "♡"}</span>
          <span class="m-like-num">${count}</span>
        </button>
        <button type="button" class="m-vk-btn" data-m-comment-open="${itemId}">
          <span>💬</span>
          <span class="m-com-num">${commentsCount}</span>
        </button>
      </div>
    `;
  }

  function attachVkHandlers(root) {
    if (!root) return;
    root.querySelectorAll("[data-m-like]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-m-like");
        const base = Number(btn.getAttribute("data-m-base-likes") || 0);
        const res = toggleLike(id, base);
        btn.classList.toggle("is-liked", res.liked);
        const ic = btn.querySelector("span:first-child");
        const num = btn.querySelector(".m-like-num");
        if (ic) ic.textContent = res.liked ? "♥" : "♡";
        if (num) num.textContent = String(res.count);
      });
    });

    root.querySelectorAll("[data-m-comment-open]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-m-comment-open");
        openCommentSheet(id);
      });
    });
  }

  function ensureSheets() {
    if (document.getElementById("mCommentSheet")) return;

    const backdrop = document.createElement("div");
    backdrop.id = "mSheetBackdrop";
    backdrop.className = "m-sheet-backdrop";
    backdrop.addEventListener("click", closeAllSheets);

    const comSheet = document.createElement("div");
    comSheet.id = "mCommentSheet";
    comSheet.className = "m-sheet";
    comSheet.innerHTML = `
      <div class="m-sheet-head">
        <b>Комментарии</b>
        <button type="button" class="m-sheet-close" id="mCloseComSheet">✕</button>
      </div>
      <div id="mCommentList"></div>
      <form class="m-comment-form" id="mCommentForm">
        <input id="mCommentInput" type="text" placeholder="Написать комментарий..." required />
        <button type="submit" class="primary-button" style="border-radius:999px;padding:0 14px;">Отправить</button>
      </form>
    `;

    const filterSheet = document.createElement("div");
    filterSheet.id = "mFilterSheet";
    filterSheet.className = "m-sheet";
    filterSheet.innerHTML = `
      <div class="m-sheet-head">
        <b>Фильтры галереи</b>
        <button type="button" class="m-sheet-close" id="mCloseFilterSheet">✕</button>
      </div>
      <div class="m-stip-grid">
        <div class="m-stip-field">
          <label for="mGalTopicSel">Раздел / тема</label>
          <select id="mGalTopicSel">
            <option value="all">Все темы</option>
            <option value="projects">Проекты и сервисы</option>
            <option value="events">Мероприятия</option>
          </select>
        </div>
        <div class="m-stip-field">
          <label for="mGalCampusSel">Корпус / локация</label>
          <select id="mGalCampusSel">
            <option value="all">Все корпуса</option>
            <option value="cheboksary">Чебоксары</option>
          </select>
        </div>
        <div class="m-stip-field">
          <label for="mGalSearchInp">Поиск по названию</label>
          <input id="mGalSearchInp" type="text" placeholder="Например: школа или проект..." />
        </div>
        <div style="display:flex;gap:8px;margin-top:4px;">
          <button type="button" class="m-back-btn" id="mResetGalFilters" style="flex:1;">Сбросить</button>
          <button type="button" class="primary-button" id="mApplyGalFilters" style="flex:1;">Применить</button>
        </div>
      </div>
    `;

    document.body.appendChild(backdrop);
    document.body.appendChild(comSheet);
    document.body.appendChild(filterSheet);

    comSheet.querySelector("#mCloseComSheet")?.addEventListener("click", closeAllSheets);
    filterSheet.querySelector("#mCloseFilterSheet")?.addEventListener("click", closeAllSheets);

    comSheet.querySelector("#mCommentForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!activeCommentTarget) return;
      const inp = comSheet.querySelector("#mCommentInput");
      const val = (inp?.value || "").trim();
      if (!val) return;
      addComment(activeCommentTarget, val);
      if (inp) inp.value = "";
      renderCommentList();
      const badge = document.querySelector(`[data-m-comment-open="${activeCommentTarget}"] .m-com-num`);
      if (badge) badge.textContent = String(getCommentsList(activeCommentTarget).length);
    });

    filterSheet.querySelector("#mApplyGalFilters")?.addEventListener("click", () => {
      galFilters = {
        topic: filterSheet.querySelector("#mGalTopicSel")?.value || "all",
        campus: filterSheet.querySelector("#mGalCampusSel")?.value || "all",
        q: (filterSheet.querySelector("#mGalSearchInp")?.value || "").trim().toLowerCase()
      };
      closeAllSheets();
      renderGalleryPage();
    });

    filterSheet.querySelector("#mResetGalFilters")?.addEventListener("click", () => {
      galFilters = { topic: "all", campus: "all", q: "" };
      const tSel = filterSheet.querySelector("#mGalTopicSel");
      const cSel = filterSheet.querySelector("#mGalCampusSel");
      const qInp = filterSheet.querySelector("#mGalSearchInp");
      if (tSel) tSel.value = "all";
      if (cSel) cSel.value = "all";
      if (qInp) qInp.value = "";
      closeAllSheets();
      renderGalleryPage();
    });
  }

  function closeAllSheets() {
    document.getElementById("mSheetBackdrop")?.classList.remove("is-open");
    document.getElementById("mCommentSheet")?.classList.remove("is-open");
    document.getElementById("mFilterSheet")?.classList.remove("is-open");
  }

  function renderCommentList() {
    const box = document.getElementById("mCommentList");
    if (!box || !activeCommentTarget) return;
    const list = getCommentsList(activeCommentTarget);
    if (!list.length) {
      box.innerHTML = `<p style="color:var(--text-muted);text-align:center;padding:10px 0;">Пока нет комментариев. Напишите первым.</p>`;
      return;
    }
    box.innerHTML = list
      .map(
        (c) => `
      <div class="m-comment-item">
        <div class="m-comment-author">${c.author} · <span style="font-weight:500;color:var(--text-muted);">${c.time}</span></div>
        <div>${c.text}</div>
      </div>
    `
      )
      .join("");
  }

  function openCommentSheet(itemId) {
    ensureSheets();
    activeCommentTarget = itemId;
    renderCommentList();
    document.getElementById("mSheetBackdrop")?.classList.add("is-open");
    document.getElementById("mCommentSheet")?.classList.add("is-open");
  }

  function openFilterSheet() {
    ensureSheets();
    document.getElementById("mSheetBackdrop")?.classList.add("is-open");
    document.getElementById("mFilterSheet")?.classList.add("is-open");
  }

  function renderStipendPage(host) {
    host.innerHTML = `
      <div class="m-page-header">
        <div class="m-page-title-wrap">
          <span class="m-page-kicker">РАЗДЕЛ МЕНЮ</span>
          <h2 class="m-page-title">Стипендия</h2>
        </div>
        <button type="button" class="m-back-btn" id="mBackToMenuPage">← Меню</button>
      </div>

      <div class="m-stip-total-box">
        <div>
          <div style="font-size:11px;opacity:0.85;">Примерная выплата в месяц</div>
          <div id="mStipFormulaNote" style="font-size:11px;opacity:0.9;margin-top:2px;">Бюджет · «Хорошо» и «отлично»</div>
        </div>
        <div class="m-stip-total-sum" id="mStipTotalValue">0 ₽</div>
      </div>

      <div class="m-card m-stip-grid">
        <div class="m-stip-field">
          <label for="mStipFunding">Основа обучения</label>
          <select id="mStipFunding">
            <option value="budget" selected>Бюджет (очная)</option>
            <option value="commercial">Внебюджет / коммерция</option>
          </select>
        </div>
        <div class="m-stip-field">
          <label for="mStipGrade">Успеваемость по итогам сессии</label>
          <select id="mStipGrade">
            <option value="none">Без академической стипендии</option>
            <option value="good_only">Только «хорошо»</option>
            <option value="good_excel" selected>«Хорошо» и «отлично»</option>
            <option value="excel_only">Только «отлично»</option>
          </select>
        </div>

        <div class="m-stip-checks">
          <label class="m-stip-check">
            <span>Социальная стипендия</span>
            <input type="checkbox" id="mStipSocial" />
          </label>
          <label class="m-stip-check">
            <span>Активность / проектная работа</span>
            <input type="checkbox" id="mStipActive" />
          </label>
        </div>
      </div>
    `;

    host.querySelector("#mBackToMenuPage")?.addEventListener("click", () => {
      activeSubPage = null;
      renderScreen();
    });

    const calc = () => {
      const funding = host.querySelector("#mStipFunding")?.value || "budget";
      const grade = host.querySelector("#mStipGrade")?.value || "good_excel";
      const social = Boolean(host.querySelector("#mStipSocial")?.checked);
      const active = Boolean(host.querySelector("#mStipActive")?.checked);

      let total = 0;
      let desc = "Внебюджет";
      if (funding === "budget") {
        const baseMap = { none: 0, good_only: 750, good_excel: 1100, excel_only: 1550 };
        total += baseMap[grade] || 0;
        desc = "Бюджет";
      }
      if (social) total += 1300;
      if (active) total += 600;

      const out = host.querySelector("#mStipTotalValue");
      const note = host.querySelector("#mStipFormulaNote");
      if (out) out.textContent = total.toLocaleString("ru-RU") + " ₽";
      if (note) note.textContent = `${desc}${social ? " + соц." : ""}${active ? " + актив." : ""}`;
    };

    ["#mStipFunding", "#mStipGrade", "#mStipSocial", "#mStipActive"].forEach((sel) => {
      host.querySelector(sel)?.addEventListener("change", calc);
    });
    calc();
  }

  function renderGalleryPage() {
    const host = document.getElementById("mPageHost");
    if (!host) return;

    const activeFilterCount =
      (galFilters.topic !== "all" ? 1 : 0) +
      (galFilters.campus !== "all" ? 1 : 0) +
      (galFilters.q ? 1 : 0);

    const items = SAMPLE_GALLERY.filter((item) => {
      if (galFilters.topic !== "all" && item.topic !== galFilters.topic) return false;
      if (galFilters.campus !== "all" && item.campus !== "all" && item.campus !== galFilters.campus) return false;
      if (galFilters.q && !(item.title + " " + item.desc).toLowerCase().includes(galFilters.q)) return false;
      return true;
    });

    const cardsHtml = items.length
      ? items
          .map(
            (it) => `
          <article class="m-gal-card">
            <img class="m-gal-img" src="${it.image}" alt="${it.title}" loading="lazy" />
            <div class="m-gal-body">
              <div class="m-gal-meta">${it.date}</div>
              <h3 class="m-gal-title">${it.title}</h3>
              <p class="m-gal-desc">${it.desc}</p>
            </div>
            ${renderVkBarHtml(it.id, it.baseLikes)}
          </article>
        `
          )
          .join("")
      : `<div class="m-card" style="text-align:center;color:var(--text-muted);">По выбранным фильтрам ничего не найдено.</div>`;

    host.innerHTML = `
      <div class="m-page-header">
        <div class="m-page-title-wrap">
          <span class="m-page-kicker">РАЗДЕЛ МЕНЮ</span>
          <h2 class="m-page-title">Галерея</h2>
        </div>
        <button type="button" class="m-back-btn" id="mBackToMenuPage">← Меню</button>
      </div>

      <div class="m-gallery-top-bar">
        <button type="button" class="m-filter-trigger-btn" id="mOpenFiltersBtn">
          <span>⚙ Фильтры</span>
          ${activeFilterCount ? `<span>(${activeFilterCount})</span>` : ""}
        </button>
        <span style="color:var(--text-muted);">${items.length} фото</span>
      </div>

      <div class="m-gallery-list" id="mGalCardsWrap">${cardsHtml}</div>
    `;

    host.querySelector("#mBackToMenuPage")?.addEventListener("click", () => {
      activeSubPage = null;
      renderScreen();
    });
    host.querySelector("#mOpenFiltersBtn")?.addEventListener("click", openFilterSheet);
    attachVkHandlers(host.querySelector("#mGalCardsWrap"));
  }

  function isDarkThemeEnabled() {
    const saved = loadJson(THEME_KEY, null);
    if (typeof saved === "boolean") return saved;
    return (
      document.documentElement.classList.contains("dark") ||
      document.documentElement.getAttribute("data-theme") === "dark" ||
      document.body.classList.contains("dark-theme") ||
      document.body.classList.contains("theme-dark")
    );
  }

  function applyMobileTheme(enabled) {
    const dark = Boolean(enabled);
    saveJson(THEME_KEY, dark);
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.classList.toggle("m-dark-theme", dark);
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    document.body.classList.toggle("dark", dark);
    document.body.classList.toggle("dark-theme", dark);
    document.body.classList.toggle("theme-dark", dark);
    document.body.classList.toggle("m-dark-theme", dark);
  }


  function getCurrentBellInfo() {
    const slots = [
      { pair: "1 пара", start: "08:30", end: "10:00" },
      { pair: "2 пара", start: "10:15", end: "11:45" },
      { pair: "3 пара", start: "12:15", end: "13:45" },
      { pair: "4 пара", start: "14:00", end: "15:30" },
      { pair: "5 пара", start: "15:45", end: "17:15" }
    ];
    const now = new Date();
    const curMin = now.getHours() * 60 + now.getMinutes();
    const timeStr = now.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });

    const toMin = (t) => {
      const [h, m] = t.split(":").map(Number);
      return h * 60 + m;
    };

    for (let i = 0; i < slots.length; i++) {
      const s = slots[i];
      const a = toMin(s.start);
      const b = toMin(s.end);
      if (curMin >= a && curMin <= b) {
        return { status: `Сейчас идёт ${s.pair}`, range: `${s.start} – ${s.end}`, timeStr };
      }
      if (curMin < a) {
        return { status: `Следующая: ${s.pair}`, range: `Начало в ${s.start}`, timeStr };
      }
    }
    return { status: "Пары на сегодня завершены", range: "Расписание звонков ЧПК", timeStr };
  }

  function ensureMainBellBanner() {
    if (!isMobile() || activeTab !== "news" || activeSubPage) {
      document.getElementById("mMainBellBanner")?.remove();
      return;
    }
    const dash = document.querySelector(".dashboard-content");
    const grid = document.querySelector(".content-grid");
    const targetParent = grid || dash;
    if (!targetParent) return;

    let banner = document.getElementById("mMainBellBanner");
    if (!banner) {
      banner = document.createElement("div");
      banner.id = "mMainBellBanner";
      banner.className = "m-main-bell-banner m-only-ui";
      if (dash && grid && grid.parentNode === dash) {
        dash.insertBefore(banner, grid);
      } else {
        targetParent.insertBefore(banner, targetParent.firstChild);
      }
    }

    const info = getCurrentBellInfo();
    banner.innerHTML = `
      <div class="m-bell-left">
        <div class="m-bell-status">🔔 ${info.status}</div>
        <div class="m-bell-range">${info.range}</div>
      </div>
      <div class="m-bell-clock">${info.timeStr}</div>
    `;
  }

  function ensureMobileThemeStyle() {
    let style = document.getElementById("mDarkThemeStyles");
    if (!style) {
      style = document.createElement("style");
      style.id = "mDarkThemeStyles";
      document.head.appendChild(style);
    }
    style.textContent = `
      html.m-dark-theme,
      html.m-dark-theme body,
      html.m-dark-theme body.m-mobile-active,
      body.m-dark-theme,
      body.m-dark-theme #root,
      body.m-dark-theme #app,
      body.m-dark-theme .page,
      body.m-dark-theme .page-wrapper,
      body.m-dark-theme .layout,
      body.m-dark-theme .app-shell,
      body.m-dark-theme .main-content,
      body.m-dark-theme .dashboard-content,
      body.m-dark-theme .content-grid,
      body.m-dark-theme .m-page-host {
        background: #090d16 !important;
        background-color: #090d16 !important;
        min-height: 100vh !important;
        color: #f8fafc !important;
        --bg-canvas: #090d16 !important;
        --bg-surface: #111827 !important;
        --bg-elevated: #1e293b !important;
        --text-primary: #f8fafc !important;
        --text-secondary: #e2e8f0 !important;
        --text-muted: #94a3b8 !important;
        --border-subtle: #1f2937 !important;
        --accent-primary: #38bdf8 !important;
      }
      body.m-dark-theme .topbar {
        background: #0d1320 !important;
        background-color: #0d1320 !important;
        border-bottom-color: #1f2937 !important;
        color: #f8fafc !important;
      }
      body.m-dark-theme .search-wrap,
      body.m-dark-theme .search-box,
      body.m-dark-theme .search-input-wrap,
      body.m-dark-theme #newsBentoLayout,
      body.m-dark-theme .news-grid,
      body.m-dark-theme .news-feed {
        background: transparent !important;
        background-color: transparent !important;
        border-color: transparent !important;
        box-shadow: none !important;
      }
      body.m-dark-theme .m-page-header,
      body.m-dark-theme .m-card,
      body.m-dark-theme .m-menu-tile,
      body.m-dark-theme .m-gal-card,
      body.m-dark-theme .m-sheet,
      body.m-dark-theme .card,
      body.m-dark-theme .news-card,
      body.m-dark-theme .news-hero-card,
      body.m-dark-theme .news-compact-card,
      body.m-dark-theme .bento-card,
      body.m-dark-theme .news-section-card {
        background: #111827 !important;
        background-color: #111827 !important;
        color: #f8fafc !important;
        border-color: #1f2937 !important;
      }
      body.m-dark-theme .news-card::before,
      body.m-dark-theme .news-card::after,
      body.m-dark-theme .news-hero-card::before,
      body.m-dark-theme .news-hero-card::after,
      body.m-dark-theme .news-compact-card::before,
      body.m-dark-theme .news-compact-card::after {
        background: #111827 !important;
        background-color: #111827 !important;
        border-color: #1f2937 !important;
      }
      body.m-dark-theme h1,
      body.m-dark-theme h2,
      body.m-dark-theme h3,
      body.m-dark-theme h4,
      body.m-dark-theme .m-page-title,
      body.m-dark-theme .m-gal-title {
        color: #ffffff !important;
      }
      body.m-dark-theme p,
      body.m-dark-theme .m-gal-desc,
      body.m-dark-theme span,
      body.m-dark-theme div,
      body.m-dark-theme label,
      body.m-dark-theme a {
        color: #f8fafc !important;
      }
      body.m-dark-theme small,
      body.m-dark-theme .m-gal-meta {
        color: #cbd5e1 !important;
      }
      body.m-dark-theme .m-back-btn,
      body.m-dark-theme .m-sheet-close,
      body.m-dark-theme .m-stip-check,
      body.m-dark-theme .m-comment-item,
      body.m-dark-theme .m-vk-btn,
      body.m-dark-theme .icon-button,
      body.m-dark-theme .profile {
        background: #1e293b !important;
        background-color: #1e293b !important;
        color: #f8fafc !important;
        border-color: #334155 !important;
      }
      body.m-dark-theme .m-vk-btn.is-liked {
        background: #172554 !important;
        color: #93c5fd !important;
        border-color: #3b82f6 !important;
      }
      body.m-dark-theme .m-bottom-nav {
        background: #0d1320 !important;
        background-color: #0d1320 !important;
        border-top-color: #1f2937 !important;
      }
      body.m-dark-theme .m-nav-item,
      body.m-dark-theme .m-nav-item span {
        color: #94a3b8 !important;
      }
      body.m-dark-theme .m-nav-item.is-active,
      body.m-dark-theme .m-nav-item.is-active span {
        color: #38bdf8 !important;
      }

      /* 1. Модалка уведомлений / центр оповещений */
      body.m-dark-theme .notif-item,
      body.m-dark-theme .notification-item,
      body.m-dark-theme .notif-card,
      body.m-dark-theme .notifications-list > *,
      body.m-dark-theme .notif-panel [class*="item"],
      body.m-dark-theme .notif-modal [class*="item"],
      body.m-dark-theme [class*="notif"] [class*="card"],
      body.m-dark-theme [class*="notif"] [class*="item"] {
        background: #1e293b !important;
        background-color: #1e293b !important;
        color: #f8fafc !important;
        border-color: #334155 !important;
      }
      body.m-dark-theme .notif-item *,
      body.m-dark-theme .notification-item *,
      body.m-dark-theme [class*="notif"] * {
        color: #f8fafc !important;
      }

      /* 2. Расстояние между карточками Проекты ЧПК */
      body.m-dark-theme .chpk-hub-grid,
      body.m-dark-theme #mPageHost .chpk-hub-grid {
        display: flex !important;
        flex-direction: column !important;
        gap: 16px !important;
      }
      body.m-dark-theme .chpk-hub-card,
      body.m-dark-theme .chpk-hub-grid > * {
        margin-bottom: 6px !important;
      }

      /* 3. Кнопки и бейджи на карточках Мероприятий */
      body.m-dark-theme .event-card,
      body.m-dark-theme .events-list .event-card,
      body.m-dark-theme #mPageHost .event-card {
        background: #111827 !important;
        background-color: #111827 !important;
        color: #f8fafc !important;
        border-color: #1f2937 !important;
      }
      body.m-dark-theme .event-card button,
      body.m-dark-theme .event-card .btn,
      body.m-dark-theme .event-card a.btn,
      body.m-dark-theme .event-card [class*="more"],
      body.m-dark-theme .event-card [class*="detail"],
      body.m-dark-theme #mPageHost button:not(.m-back-btn):not(.m-filter-trigger-btn):not(.m-vk-btn):not(.m-sheet-close),
      body.m-dark-theme #mPageHost .btn {
        background: #1e293b !important;
        background-color: #1e293b !important;
        color: #f8fafc !important;
        border: 1px solid #38bdf8 !important;
      }

      /* 4. Карточки звонков ("1 пара", "2 пара" и т.д.) в Полезном */
      body.m-dark-theme .bell-grid,
      body.m-dark-theme #bellScheduleGrid,
      body.m-dark-theme #mPageHost .bell-grid {
        display: grid !important;
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        gap: 8px !important;
      }
      body.m-dark-theme .bell-slot,
      body.m-dark-theme .bell-item,
      body.m-dark-theme .bell-card,
      body.m-dark-theme .bell-grid > *,
      body.m-dark-theme #mPageHost .bell-grid > * {
        background: #1e293b !important;
        background-color: #1e293b !important;
        color: #f8fafc !important;
        border: 1px solid #334155 !important;
      }
      body.m-dark-theme .bell-grid > * *,
      body.m-dark-theme #mPageHost .bell-grid > * * {
        color: #f8fafc !important;
      }

      body.m-dark-theme select,
      body.m-dark-theme input,
      body.m-dark-theme textarea {
        background: #1e293b !important;
        background-color: #1e293b !important;
        color: #f8fafc !important;
        border-color: #334155 !important;
      }
      .m-theme-toggle-card {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        margin-bottom: 10px;
      }
      .m-theme-switch {
        position: relative;
        display: inline-block;
        width: 46px;
        height: 26px;
        flex-shrink: 0;
      }
      .m-theme-switch input {
        opacity: 0;
        width: 0;
        height: 0;
      }
      .m-theme-slider {
        position: absolute;
        cursor: pointer;
        inset: 0;
        background-color: #cbd5e1;
        transition: 0.2s;
        border-radius: 999px;
      }
      .m-theme-slider:before {
        position: absolute;
        content: "";
        height: 20px;
        width: 20px;
        left: 3px;
        bottom: 3px;
        background-color: #ffffff;
        transition: 0.2s;
        border-radius: 50%;
      }
      .m-theme-switch input:checked + .m-theme-slider {
        background-color: #38bdf8;
      }
      .m-theme-switch input:checked + .m-theme-slider:before {
        transform: translateX(20px);
      }
    `;
    document.head.appendChild(style);
  }

  function renderMenuPage(host) {
    const darkChecked = isDarkThemeEnabled();

    host.innerHTML = `
      <div class="m-page-header">
        <div class="m-page-title-wrap">
          <span class="m-page-kicker">НАВИГАЦИЯ</span>
          <h2 class="m-page-title">Меню разделов</h2>
        </div>
      </div>

      <div class="m-card m-theme-toggle-card">
        <div>
          <div style="font-weight:800;">🌙 Тёмный режим</div>
          <div style="font-size:11.5px;color:var(--text-muted,#64748b);">Оформление интерфейса для тёмного времени суток</div>
        </div>
        <label class="m-theme-switch" for="mDarkThemeSwitch">
          <input type="checkbox" id="mDarkThemeSwitch" ${darkChecked ? "checked" : ""} />
          <span class="m-theme-slider"></span>
        </label>
      </div>

      <div class="m-menu-page-grid">
        <button type="button" class="m-menu-tile" data-m-open-page="stipend">
          <span class="m-menu-tile-ic">₽</span>
          <span>Стипендия</span>
        </button>
        <button type="button" class="m-menu-tile" data-m-open-page="gallery">
          <span class="m-menu-tile-ic">▧</span>
          <span>Галерея</span>
        </button>
        <button type="button" class="m-menu-tile" data-m-open-page="events">
          <span class="m-menu-tile-ic">✦</span>
          <span>Мероприятия</span>
        </button>
        <button type="button" class="m-menu-tile" data-m-open-page="activities">
          <span class="m-menu-tile-ic">◈</span>
          <span>Направления</span>
        </button>
        <button type="button" class="m-menu-tile" data-m-open-page="useful">
          <span class="m-menu-tile-ic">♧</span>
          <span>Полезное</span>
        </button>
        <button type="button" class="m-menu-tile" data-m-open-page="projects">
          <span class="m-menu-tile-ic">❖</span>
          <span>Проекты ЧПК</span>
        </button>
      </div>
    `;

    host.querySelector("#mDarkThemeSwitch")?.addEventListener("change", (e) => {
      applyMobileTheme(Boolean(e.target && e.target.checked));
    });

    host.querySelectorAll("[data-m-open-page]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSubPage = btn.getAttribute("data-m-open-page");
        renderScreen();
      });
    });
  }

  function renderGenericSectionPage(host, pageKey) {
    if (pageKey === "activities") {
      const trackEl = document.getElementById("c1Track");
      const cards = trackEl ? Array.from(trackEl.children) : [];
      const fallbackActivities = [
        { badge: "РДДМ", title: "Движение Первых", desc: "Проекты, акции и волонтёрские инициативы студентов ЧПК." },
        { badge: "СПОРТ", title: "ССК «ПРОФИ»", desc: "Студенческий спортивный клуб, секции и соревнования колледжа." },
        { badge: "МЕДИА", title: "Медиацентр «НА СВЯЗИ ЧПК»", desc: "Фото, видео, репортажи о жизни колледжа и социальных сетях." },
        { badge: "НАУКА И IT", title: "Наука, IT и «IT-куб»", desc: "Проектные команды, хакатоны, конференции и цифровые навыки." },
        { badge: "ТВОРЧЕСТВО", title: "Творческие объединения", desc: "Студенческая весна, вокал, хореография и сценическое искусство." },
        { badge: "ИСТОРИЯ", title: "Музей ЧПК им. Н.В. Никольского", desc: "Экскурсии, архивные материалы и памятные события колледжа." }
      ];

      const itemsHtml = cards.length
        ? cards
            .map((card) => {
              const badge = (card.querySelector(".pill, .c1-badge")?.textContent || "НАПРАВЛЕНИЕ").trim();
              const title = (card.querySelector("h3, h4, b")?.textContent || "Направление активности").trim();
              const desc = (card.querySelector("p")?.textContent || "").trim();
              return `
                <div class="m-card" style="margin-bottom:16px;">
                  <div style="font-size:10.5px;font-weight:800;color:var(--accent-primary,#1d4ed8);margin-bottom:3px;">${badge}</div>
                  <div style="font-weight:800;margin-bottom:4px;">${title}</div>
                  ${desc ? `<p style="margin:0;color:var(--text-secondary,#33486b);line-height:1.4;">${desc}</p>` : ""}
                </div>
              `;
            })
            .join("")
        : fallbackActivities
            .map(
              (a) => `
              <div class="m-card" style="margin-bottom:16px;">
                <div style="font-size:10.5px;font-weight:800;color:var(--accent-primary,#1d4ed8);margin-bottom:3px;">${a.badge}</div>
                <div style="font-weight:800;margin-bottom:4px;">${a.title}</div>
                <p style="margin:0;color:var(--text-secondary,#33486b);line-height:1.4;">${a.desc}</p>
              </div>
            `
            )
            .join("");

      host.innerHTML = `
        <div class="m-page-header">
          <div class="m-page-title-wrap">
            <span class="m-page-kicker">РАЗДЕЛ МЕНЮ</span>
            <h2 class="m-page-title">Направления</h2>
          </div>
          <button type="button" class="m-back-btn" id="mBackToMenuPage">← Меню</button>
        </div>
        <div>${itemsHtml}</div>
      `;

      host.querySelector("#mBackToMenuPage")?.addEventListener("click", () => {
        activeSubPage = null;
        renderScreen();
      });
      return;
    }

    if (pageKey === "useful") {
      const studentsSec = document.getElementById("students");
      const bellGridHtml = studentsSec?.querySelector("#bellScheduleGrid")?.innerHTML || "";
      const bellStatusText = (studentsSec?.querySelector("#bellCurrentStatus")?.textContent || "Расписание звонков").trim();
      const resCards = studentsSec ? Array.from(studentsSec.querySelectorAll(".resource-card")) : [];

      const fallbackResources = [
        {
          icon: "⚡",
          title: "Федеральный проект «Профессионалитет»",
          small: "Практика в современных мастерских и взаимодействие с работодателями Чувашии",
          href: "https://chpk.rchuv.ru/"
        },
        {
          icon: "🏛",
          title: "Корпуса и отделения ЧПК",
          small: "Корпус № 1 (ул. Декабристов, 17), Корпус № 2 (ул. Урукова, 8), ОСП г. Канаш",
          href: "https://chpk.rchuv.ru/sveden/common"
        },
        {
          icon: "📚",
          title: "ЭБС «Юрайт» и Госуслуги Моя школа",
          small: "Электронная библиотека, расписание, горячее питание и Пушкинская карта",
          href: "https://chpk.rchuv.ru/action/studentam"
        },
        {
          icon: "⭐",
          title: "Воспитательная работа и РДДМ",
          small: "Движение Первых, медиацентр «НА СВЯЗИ ЧПК», служба медиации и ССК «ПРОФИ»",
          href: "https://chpk.rchuv.ru/action/vospitatelnaya-rabota"
        }
      ];

      const resSource = resCards.length
        ? resCards.map((rc) => ({
            icon: (rc.querySelector(".resource-icon")?.textContent || "↗").trim(),
            title: (rc.querySelector("b")?.textContent || "").trim(),
            small: (rc.querySelector("small")?.textContent || "").trim(),
            href: rc.getAttribute("href") || "https://chpk.rchuv.ru/"
          }))
        : fallbackResources;

      const resHtml = resSource
        .map(
          (rc) => `
          <a class="m-card" href="${rc.href}" target="_blank" rel="noopener" style="display:block;text-decoration:none;color:inherit;margin-bottom:8px;">
            <div style="font-weight:800;margin-bottom:3px;">${rc.icon} ${rc.title} ↗</div>
            <div style="color:var(--text-secondary,#33486b);line-height:1.4;">${rc.small}</div>
          </a>
        `
        )
        .join("");

      host.innerHTML = `
        <div class="m-page-header">
          <div class="m-page-title-wrap">
            <span class="m-page-kicker">РАЗДЕЛ МЕНЮ</span>
            <h2 class="m-page-title">Полезное</h2>
          </div>
          <button type="button" class="m-back-btn" id="mBackToMenuPage">← Меню</button>
        </div>

        <div class="m-card">
          <div style="font-weight:800;margin-bottom:6px;">🔔 ${bellStatusText}</div>
          <div style="color:var(--text-muted,#64748b);margin-bottom:8px;">Корпус № 1 (Декабристов, 17) · Корпус № 2 (Урукова, 8)</div>
          ${bellGridHtml ? `<div class="bell-grid">${bellGridHtml}</div>` : `<div style="color:var(--text-secondary,#33486b);">1 пара: 08:30–10:05 · 2 пара: 10:15–11:50 · 3 пара: 12:15–13:50</div>`}
        </div>

        <div>${resHtml}</div>

        <div class="m-card" style="line-height:1.45;">
          <div><b>📍 Адрес:</b> 428022, г. Чебоксары, ул. Декабристов, д. 17 (Корпус № 1) · ул. Урукова, д. 8 (Корпус № 2)</div>
          <div style="margin-top:4px;"><b>☎ Приёмная:</b> (8352) 63-15-13 · <b>✉ E-mail:</b> chpk-nik@rchuv.ru</div>
          <div style="margin-top:4px;"><b>🔗 Сервисы:</b> Госуслуги Моя школа · Пушкинская карта · Платформа «Другое дело»</div>
        </div>
      `;

      host.querySelector("#mBackToMenuPage")?.addEventListener("click", () => {
        activeSubPage = null;
        renderScreen();
      });
      return;
    }

    const map = {
      events: { title: "Мероприятия", srcId: "eventsList", fallback: "Список мероприятий загружается." },
      projects: { title: "Проекты ЧПК", srcSelector: "#chpkHub .chpk-hub-grid", fallback: "Проекты колледжа загружаются." }
    };
    const cfg = map[pageKey] || { title: "Раздел", fallback: "" };
    const srcEl = cfg.srcId ? document.getElementById(cfg.srcId) : document.querySelector(cfg.srcSelector);

    host.innerHTML = `
      <div class="m-page-header">
        <div class="m-page-title-wrap">
          <span class="m-page-kicker">РАЗДЕЛ МЕНЮ</span>
          <h2 class="m-page-title">${cfg.title}</h2>
        </div>
        <button type="button" class="m-back-btn" id="mBackToMenuPage">← Меню</button>
      </div>
      <div class="m-card">${srcEl ? srcEl.innerHTML : `<p>${cfg.fallback}</p>`}</div>
    `;

    host.querySelector("#mBackToMenuPage")?.addEventListener("click", () => {
      activeSubPage = null;
      renderScreen();
    });
  }

  function openMobileReplacementsView(host, groupName) {
    const data = window.CHPK_SCHEDULE_DATA || {};
    const groupObj = data[groupName] || {};
    const rawReps =
      (Array.isArray(groupObj.replacements) && groupObj.replacements) ||
      (Array.isArray(window.CHPK_REPLACEMENTS_DATA) && window.CHPK_REPLACEMENTS_DATA) ||
      [];

    const domRepItems = Array.from(
      document.querySelectorAll("#todayReplacementsList .replacement-item, #modalReplacementsList .replacement-item")
    ).map((el) => ({
      pair: (el.querySelector("b")?.textContent || "Замена").trim(),
      subj: (el.textContent || "").replace((el.querySelector("b")?.textContent || ""), "").trim() || "Изменение в расписании",
      meta: `Группа ${groupName || "ЧПК"}`
    }));

    const reps = rawReps.length
      ? rawReps.map((r) => ({
          pair: r.pair || r.time || "Замена",
          subj: r.subj || r.subject || r.title || "Изменение в расписании",
          meta: r.meta || [r.room, r.teacher].filter(Boolean).join(" · ") || `Группа ${groupName || "ЧПК"}`
        }))
      : domRepItems.length
      ? domRepItems
      : [
          {
            pair: "2 пара · 10:15",
            subj: "МДК 02.01 → Практикум по дисциплине",
            meta: `Группа ${groupName || "ИС-21"} · Каб. 210`
          },
          {
            pair: "3 пара · 12:15",
            subj: "Иностранный язык → Перенос в каб. 114",
            meta: `Группа ${groupName || "ИС-21"} · Актуально на сегодня`
          }
        ];

    host.innerHTML = `
      <div class="m-page-header">
        <div class="m-page-title-wrap">
          <span class="m-page-kicker">РАСПИСАНИЕ · ${groupName || "ЧПК"}</span>
          <h2 class="m-page-title">Замены</h2>
        </div>
        <button type="button" class="m-back-btn" id="mBackToScheduleBtn">← Расписание</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${reps
          .map(
            (r) => `
            <div class="m-card" style="border-left:4px solid var(--accent-primary,#1d4ed8);">
              <div style="font-size:11px;font-weight:800;color:var(--accent-primary,#1d4ed8);margin-bottom:3px;">${r.pair}</div>
              <div style="font-weight:700;margin-bottom:3px;">${r.subj}</div>
              <div style="color:var(--text-muted,#64748b);font-size:11.5px;">${r.meta}</div>
            </div>
          `
          )
          .join("")}
      </div>
    `;

    host.querySelector("#mBackToScheduleBtn")?.addEventListener("click", () => {
      renderSchedulePage(host);
    });
  }

  function renderSchedulePage(host) {
    const data = window.CHPK_SCHEDULE_DATA || {};
    const groups = Object.keys(data);
    let userGroup = "";
    try {
      userGroup = JSON.parse(window.localStorage.getItem("chpk_portal_user_v4") || "{}").group || "";
    } catch (_) {}
    const defGroup = data[userGroup] ? userGroup : groups[0] || "ИС-21";

    host.innerHTML = `
      <div class="m-page-header">
        <div class="m-page-title-wrap">
          <span class="m-page-kicker">УЧЕБА</span>
          <h2 class="m-page-title">Расписание</h2>
        </div>
        <select id="mSchedGrp" style="height:32px;border-radius:8px;border:1px solid var(--border-subtle);background:var(--bg-elevated);color:var(--text-primary);font-weight:700;">
          ${(groups.length ? groups : ["ИС-21", "ИС-22", "П-21"]).map((g) => `<option value="${g}" ${g === defGroup ? "selected" : ""}>${g}</option>`).join("")}
        </select>
      </div>
      <div id="mSchedDays" style="display:flex;gap:6px;overflow-x:auto;padding-bottom:4px;"></div>
      <div id="mSchedLessons" style="display:flex;flex-direction:column;gap:8px;"></div>
      <div style="margin-top:4px;">
        <button type="button" class="primary-button" id="mOpenReplacementsBtn" style="width:100%;height:40px;border-radius:12px;font-weight:700;">
          Замены →
        </button>
      </div>
    `;

    const paintLessons = () => {
      const grp = host.querySelector("#mSchedGrp")?.value || defGroup;
      const w1 = data[grp] && data[grp].weeks ? data[grp].weeks["1"] || {} : {};
      const daysBar = host.querySelector("#mSchedDays");
      const lessonsBox = host.querySelector("#mSchedLessons");

      if (daysBar) {
        daysBar.innerHTML = DAY_ORDER.map(
          (d) => `<button type="button" class="m-back-btn" data-d="${d}" style="${d === selectedDay ? "background:var(--accent-primary);color:#fff;border-color:var(--accent-primary);" : ""}">${d}</button>`
        ).join("");
        daysBar.querySelectorAll("[data-d]").forEach((b) => {
          b.addEventListener("click", () => {
            selectedDay = b.getAttribute("data-d") || "ПН";
            paintLessons();
          });
        });
      }

      const list = Array.isArray(w1[selectedDay]) ? w1[selectedDay] : [];
      if (lessonsBox) {
        lessonsBox.innerHTML = list.length
          ? list
              .map(
                (l) => `
              <div class="m-card">
                <div style="font-size:11px;font-weight:800;color:var(--accent-primary);">${l.pair || ""} · Ауд. ${l.room || "—"}</div>
                <div style="font-weight:700;margin:3px 0;">${l.subj || ""}</div>
                <div style="color:var(--text-muted);">${l.teacher || ""}</div>
              </div>
            `
              )
              .join("")
          : `<div class="m-card" style="text-align:center;color:var(--text-muted);">Занятий в этот день нет.</div>`;
      }
    };

    host.querySelector("#mSchedGrp")?.addEventListener("change", paintLessons);
    host.querySelector("#mOpenReplacementsBtn")?.addEventListener("click", () => {
      const grp = host.querySelector("#mSchedGrp")?.value || defGroup;
      openMobileReplacementsView(host, grp);
    });
    paintLessons();
  }

  function renderNotesPage(host) {
    const key = "chpk_portal_notes_v1";
    const getNotes = () => loadJson(key, []);
    const setNotes = (v) => saveJson(key, v);

    host.innerHTML = `
      <div class="m-page-header">
        <div class="m-page-title-wrap">
          <span class="m-page-kicker">ЛИЧНОЕ</span>
          <h2 class="m-page-title">Заметки</h2>
        </div>
      </div>
      <form class="m-card m-stip-grid" id="mNoteCreateForm">
        <input id="mNoteSubj" type="text" placeholder="Тема или предмет..." style="height:36px;border-radius:10px;border:1px solid var(--border-subtle);padding:0 10px;background:var(--bg-elevated);color:var(--text-primary);" />
        <input id="mNoteBody" type="text" placeholder="Текст заметки..." required style="height:36px;border-radius:10px;border:1px solid var(--border-subtle);padding:0 10px;background:var(--bg-elevated);color:var(--text-primary);" />
        <button type="submit" class="primary-button">Добавить заметку</button>
      </form>
      <div id="mNotesItems"></div>
    `;

    const paintNotes = () => {
      const wrap = host.querySelector("#mNotesItems");
      if (!wrap) return;
      const list = getNotes();
      wrap.innerHTML = list.length
        ? list
            .map(
              (n, i) => `
            <div class="m-card" style="margin-bottom:8px;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
              <div>
                <b>${n.title || "Заметка"}</b>
                <div style="margin-top:2px;">${n.text || ""}</div>
              </div>
              <button type="button" class="m-back-btn" data-del="${i}">✕</button>
            </div>
          `
            )
            .join("")
        : `<div class="m-card" style="text-align:center;color:var(--text-muted);">Заметок пока нет.</div>`;

      wrap.querySelectorAll("[data-del]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-del"));
          setNotes(getNotes().filter((_, k) => k !== idx));
          paintNotes();
        });
      });
    };

    host.querySelector("#mNoteCreateForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = (host.querySelector("#mNoteSubj")?.value || "").trim() || "Заметка";
      const text = (host.querySelector("#mNoteBody")?.value || "").trim();
      if (!text) return;
      const cur = getNotes();
      cur.unshift({ title, text });
      setNotes(cur);
      const b = host.querySelector("#mNoteBody");
      if (b) b.value = "";
      paintNotes();
    });

    paintNotes();
  }

  function unlockMobileScrollContainers() {
    [document.documentElement, document.body].forEach((el) => {
      if (!el) return;
      el.style.setProperty("overflow-y", "auto", "important");
      el.style.setProperty("overflow-x", "hidden", "important");
      el.style.setProperty("overscroll-behavior-y", "none", "important");
      el.style.setProperty("height", "auto", "important");
      el.style.setProperty("max-height", "none", "important");
    });

    const host = document.getElementById("mPageHost");
    let cur = host ? host.parentElement : null;
    let depth = 0;
    while (cur && cur !== document.body && cur !== document.documentElement && depth < 6) {
      const cs = window.getComputedStyle(cur);
      if (cs.overflowY === "hidden" || cs.overflow === "hidden" || cs.overflowY === "clip") {
        cur.style.setProperty("overflow-y", "visible", "important");
        cur.style.setProperty("overflow-x", "hidden", "important");
      }
      if (cs.position === "fixed") {
        cur.style.setProperty("position", "relative", "important");
      }
      cur = cur.parentElement;
      depth += 1;
    }
  }

  function renderScreen() {
    if (!isMobile()) {
      document.documentElement.classList.remove("m-mobile-html");
      document.body.classList.remove("m-mobile-active", "m-page-open");
      return;
    }

    document.documentElement.classList.add("m-mobile-html");
    document.body.classList.add("m-mobile-active");
    document.body.setAttribute("data-m-tab", activeTab);

    document.querySelectorAll("#mBottomNav .m-nav-item").forEach((b) => {
      b.classList.toggle("is-active", b.getAttribute("data-tab") === activeTab);
    });

    const host = document.getElementById("mPageHost");
    if (!host) return;

    const showDedicatedPage = activeTab !== "news" || Boolean(activeSubPage);
    document.body.classList.toggle("m-page-open", showDedicatedPage);

    if (!showDedicatedPage) {
      host.innerHTML = "";
      return;
    }

    if (activeSubPage === "stipend") {
      renderStipendPage(host);
    } else if (activeSubPage === "gallery") {
      renderGalleryPage();
    } else if (
      activeSubPage === "events" ||
      activeSubPage === "activities" ||
      activeSubPage === "useful" ||
      activeSubPage === "projects"
    ) {
      renderGenericSectionPage(host, activeSubPage);
    } else if (activeTab === "menu") {
      renderMenuPage(host);
    } else if (activeTab === "schedule") {
      renderSchedulePage(host);
    } else if (activeTab === "notes") {
      renderNotesPage(host);
    }

    unlockMobileScrollContainers();
    ensureMainBellBanner();
    window.scrollTo(0, 0);
  }

  function init() {
    ensureMobileThemeStyle();
    applyMobileTheme(isDarkThemeEnabled());
    if (!document.getElementById("mPageHost")) {
      const dash = document.querySelector(".dashboard-content");
      if (dash) {
        const host = document.createElement("div");
        host.id = "mPageHost";
        host.className = "m-page-host";
        dash.appendChild(host);
      }
    }

    if (!document.getElementById("mBottomNav")) {
      const nav = document.createElement("nav");
      nav.id = "mBottomNav";
      nav.className = "m-bottom-nav m-only-ui";
      nav.innerHTML = `
        <button type="button" class="m-nav-item is-active" data-tab="news"><span>▤</span><span>Новости</span></button>
        <button type="button" class="m-nav-item" data-tab="schedule"><span>▣</span><span>Расписание</span></button>
        <button type="button" class="m-nav-item" data-tab="notes"><span>✎</span><span>Заметки</span></button>
        <button type="button" class="m-nav-item" data-tab="menu"><span>☰</span><span>Меню</span></button>
      `;
      document.body.appendChild(nav);

      nav.querySelectorAll("[data-tab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeTab = btn.getAttribute("data-tab") || "news";
          activeSubPage = null;
          renderScreen();
        });
      });
    }

    renderScreen();
    ensureMainBellBanner();
    setInterval(ensureMainBellBanner, 30000);
    let lastWidth = window.innerWidth;
    let resizeTimer = null;
    window.addEventListener("resize", () => {
      const curWidth = window.innerWidth;
      if (curWidth === lastWidth) return;
      lastWidth = curWidth;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        renderScreen();
        ensureMainBellBanner();
      }, 120);
    }, { passive: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
