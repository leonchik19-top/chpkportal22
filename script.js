(function () {
  "use strict";

  const STORAGE_KEYS = {
    THEME: "chpk_portal_theme_v2",
    EVENTS: "chpk_portal_events_v4",
    FAVORITES: "chpk_portal_favs_v4",
    REPLACEMENTS: "chpk_portal_reps_v4",
    NOTICES: "chpk_portal_notices_v4",
    NOTES: "chpk_portal_notes_v4",
    GALLERY: "chpk_portal_gallery_v4",
    QUESTS: "chpk_portal_quests_v4",
    USER: "chpk_portal_user_v4",
    ACCOUNTS: "chpk_portal_accounts_v4"
  };

  const LEGACY_KEYS = {
    USER: "chpk_user_v1",
    ACCOUNTS: "chpk_accounts_v1",
    REPLACEMENTS: "chpk_replacements_v1"
  };

  const EXCEL_SCHEDULE = window.CHPK_SCHEDULE_DATA || {};

  function makeSvgDataUrl(opts) {
    const o = opts || {};
    const title = String(o.title || "ЧПК им. Н.В. Никольского").replace(/[<>&"]/g, "");
    const sub = String(o.sub || "ГАПОУ ЧР «ЧПК»").replace(/[<>&"]/g, "");
    const badge = String(o.badge || "CHPK.RCHUV.RU").replace(/[<>&"]/g, "");
    const emoji = String(o.emoji || "🎓").replace(/[<>&"]/g, "");
    const c1 = o.c1 || "#1e3a8a";
    const c2 = o.c2 || "#2563eb";
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="100%" stop-color="${c2}"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#bg)"/>
      <circle cx="550" cy="82" r="115" fill="#ffffff" fill-opacity="0.12"/>
      <rect x="28" y="26" width="220" height="28" rx="14" fill="#ffffff" fill-opacity="0.18"/>
      <text x="42" y="45" fill="#ffffff" font-family="Inter,Arial,sans-serif" font-size="11.5" font-weight="800">${badge}</text>
      <text x="520" y="102" font-size="56">${emoji}</text>
      <text x="28" y="176" fill="#ffffff" font-family="Inter,Arial,sans-serif" font-size="24" font-weight="800">${title.slice(0, 36)}</text>
      <text x="28" y="214" fill="#eff6ff" font-family="Inter,Arial,sans-serif" font-size="15" font-weight="600">${sub.slice(0, 52)}</text>
      <text x="28" y="322" fill="#dbeafe" font-family="Inter,Arial,sans-serif" font-size="12.5" font-weight="700">ГАПОУ ЧР «ЧПК им. Н.В. Никольского» · chpk.rchuv.ru</text>
    </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  const NEWS_CAROUSEL_ITEMS = [
    {
      id: "n1",
      tag: "ДОСТИЖЕНИЯ ЧПК",
      date: "12.12.2026",
      title: "Наши преподаватели в числе лучших: дипломы II степени на Межрегиональном конкурсе",
      desc: "Педагоги Чувашского педагогического колледжа им. Н.В. Никольского достойно представили колледж на межрегиональном конкурсе профессионального мастерства.",
      img: "http://fs02.rchuv.ru/rchuv26/chpk/news/2026/12/12/898e590b-117f-4b19-9a40-10b7ea1b797f/1000193978.png",
      emoji: "🏆",
      c1: "#1e3a8a",
      c2: "#2563eb",
      url: "https://chpk.rchuv.ru/news/"
    },
    {
      id: "n2",
      tag: "ДЕНЬ КОНСТИТУЦИИ РФ",
      date: "12.12.2026",
      title: "Сила закона: в ОСП г. Канаш прошел открытый диалог с прокурором ко Дню Конституции",
      desc: "Студенты обсудили основы конституционного строя Российской Федерации, права и обязанности молодёжи на открытой встрече с прокурором.",
      img: "http://fs02.rchuv.ru/rchuv26/chpk/news/2026/12/12/7b21e90a-f301-41f6-bd77-07ab3edbafc8/1000193966.jpg",
      emoji: "⚖️",
      c1: "#1d4ed8",
      c2: "#3b82f6",
      url: "https://chpk.rchuv.ru/news/"
    },
    {
      id: "n3",
      tag: "РАЗГОВОР О ВАЖНОМ",
      date: "12.12.2026",
      title: "Разговор о важном: студенты ЧПК встретились с врачом-наркологом",
      desc: "Профилактическая встреча посвящена здоровому образу жизни, осознанному выбору и укреплению здоровья студентов колледжа.",
      img: "http://fs02.rchuv.ru/rchuv26/chpk/news/2026/12/12/e9da534b-c3d6-4ea1-99e8-55e9fbce295d/1000193951.jpg",
      emoji: "💙",
      c1: "#1e40af",
      c2: "#2563eb",
      url: "https://chpk.rchuv.ru/news/"
    },
    {
      id: "n4",
      tag: "ВОЛОНТЁРСТВО ЧПК",
      date: "12.12.2026",
      title: "Студенты ОСП г. Канаш протянули «Нить добра» семьям участников СВО",
      desc: "Добровольцы колледжа организовали акцию поддержки, подготовили тёплые поздравления и адресную помощь семьям защитников.",
      img: "http://fs02.rchuv.ru/rchuv26/chpk/news/2026/12/12/dba17f96-f9f0-42f7-a87f-e9c1c34fb422/1000193935.jpg",
      emoji: "🤝",
      c1: "#1e3a8a",
      c2: "#3b82f6",
      url: "https://chpk.rchuv.ru/news/"
    }
  ];

  const DEFAULT_EVENTS = [
    {
      id: "ev1",
      title: "II Региональный Чемпионат молодых мастеров",
      date: "2026-12-16",
      category: "Наука и IT",
      campus: "Корпус № 1",
      place: "Корпус № 1 (ул. Декабристов, 17), мастерские · 10:00",
      coverImg: "http://fs02.rchuv.ru/rchuv25/chpk/news/2026/09/11/5f8c39a2-e48d-4d2b-b17a-1e53f650e988/1000170742.png",
      emoji: "🛠️",
      desc: "Соревнования профессионального мастерства в современных мастерских ЧПК по педагогическим и цифровым компетенциям."
    },
    {
      id: "ev2",
      title: "Акция «Новогодняя открытка солдату» от РДДМ",
      date: "2026-12-18",
      category: "Движение Первых",
      campus: "Корпус № 1",
      place: "Корпус № 1 (ул. Декабристов, 17), холл 1 этажа · 14:10",
      coverImg: "http://fs02.rchuv.ru/rchuv26/chpk/news/2026/12/12/dba17f96-f9f0-42f7-a87f-e9c1c34fb422/1000193935.jpg",
      desc: "Первичное отделение РДДМ «Движение Первых» приглашает студентов оформить поздравительные открытки и письма."
    },
    {
      id: "ev3",
      title: "Репортаж медиацентра «НА СВЯЗИ ЧПК»",
      date: "2026-12-21",
      category: "Медиацентр",
      campus: "Корпус № 2",
      place: "Корпус № 2 (ул. Урукова, 8), медиастудия · 15:20",
      coverImg: "http://fs02.rchuv.ru/rchuv26/chpk/news/2026/10/26/cc6251a3-e124-4584-bc02-995511f6c8eb/1000181572.jpg",
      emoji: "🎬",
      desc: "Открытая планёрка и съёмка выпуска о студенческой жизни, проектах и достижениях групп колледжа."
    },
    {
      id: "ev4",
      title: "Турнир ССК «ПРОФИ» по волейболу и теннису",
      date: "2026-12-23",
      category: "ССК «ПРОФИ»",
      campus: "Корпус № 2",
      place: "Корпус № 2 (ул. Урукова, 8), спортзал · 15:30",
      coverImg: "http://fs02.rchuv.ru/rchuv26/chpk/news/2026/10/24/9296b60b-b48a-4b58-bf75-a9c28e7c4a08/1000180688.jpg",
      emoji: "🏐",
      desc: "Командные соревнования студенческого спортивного клуба «ПРОФИ» за здоровый образ жизни."
    },
    {
      id: "ev5",
      title: "Мастер-класс «Билет в будущее» и IT-куб",
      date: "2026-12-25",
      category: "Наука и IT",
      campus: "ОСП г. Канаш",
      place: "Центр цифрового образования «IT-куб.Канаш» · 14:00",
      coverImg: "http://fs02.rchuv.ru/rchuv25/chpk/news/2026/06/02/9780e755-aa4c-4ada-9b6a-4ec508213a2d/1000150653.jpg",
      emoji: "💻",
      desc: "Профессиональные пробы по программированию, кибербезопасности и цифровым технологиям."
    },
    {
      id: "ev6",
      title: "Экскурсия в Музей ЧПК им. Н.В. Никольского",
      date: "2026-12-28",
      category: "Музей ЧПК",
      campus: "Корпус № 1",
      place: "Корпус № 1 (ул. Декабристов, 17), музейный зал · 13:30",
      coverImg: "https://fs02.rchuv.ru/rchuv19/chpk/photo/2022/10/17/e3b72030-b9f8-40b0-9bb5-da6f22b07bc5/hd_mg_9990.jpg",
      emoji: "🏛️",
      desc: "Тематическая выставка к Году единства народов России и истории Чувашского педагогического колледжа."
    }
  ];

  const DEFAULT_REPLACEMENTS = [
    { id: "r1", group: "ИСП-21", campus: "Корпус № 1", pair: "2 пара · 10:15–11:45", subject: "МДК 01.02 → Каб. 308 (Корпус № 1, Декабристов, 17)" },
    { id: "r2", group: "ПД-22", campus: "Корпус № 2", pair: "3 пара · 12:15–13:45", subject: "Педагогика → Каб. 112 (Корпус № 2, Урукова, 8)" },
    { id: "r3", group: "Д-31", campus: "Корпус № 1", pair: "4 пара · 14:00–15:30", subject: "Проектный практикум → Мастерская № 4 (Корпус № 1)" }
  ];

  const DEFAULT_NOTICES = [
    { id: "nt1", text: "С 1 сентября Чувашия переходит на сервис «Госуслуги Моя школа» — проверьте доступ к электронному дневнику.", urgent: false },
    { id: "nt2", text: "В помощь студентам и абитуриентам запущен официальный чат-бот ЧПК и горячая линия (8352) 63-15-13.", urgent: true }
  ];

  const DEFAULT_GALLERY = [
    {
      id: "g1",
      title: "Актовый зал и мероприятия ЧПК им. Н.В. Никольского",
      category: "Жизнь колледжа",
      meta: "Корпус № 1 (ул. Декабристов, 17) · 12.12.2026",
      emoji: "🎓",
      img: "http://fs02.rchuv.ru/rchuv26/chpk/news/2026/12/12/898e590b-117f-4b19-9a40-10b7ea1b797f/1000193978.png"
    },
    {
      id: "g2",
      title: "Мастерские ФП «Профессионалитет» и «IT-куб»",
      category: "Учёба и IT",
      meta: "ЧПК им. Н.В. Никольского · 12.12.2026",
      emoji: "💻",
      img: "https://chpk.rchuv.ru/upload/iblock/gal2.jpg"
    },
    {
      id: "g3",
      title: "Соревнования спортивного клуба ССК «ПРОФИ»",
      category: "Спорт",
      meta: "Корпус № 2 (ул. Урукова, 8) · 10.12.2026",
      emoji: "🏅",
      img: "https://chpk.rchuv.ru/upload/iblock/gal3.jpg"
    },
    {
      id: "g4",
      title: "Студенческий медиацентр «НА СВЯЗИ ЧПК»",
      category: "Творчество",
      meta: "Корпус № 1 · 08.12.2026",
      emoji: "🎥",
      img: "https://chpk.rchuv.ru/upload/iblock/gal4.jpg"
    }
  ];

  const ACTIVITIES_DATA = [
    {
      id: "pervie",
      badge: "РДДМ",
      icon: "⭐",
      title: "Первичное отделение РДДМ",
      short: "Движение Первых, акция «Новогодняя открытка солдату» и проекты.",
      desc: "Первичное отделение Российского движения детей и молодёжи «Движение Первых» в ЧПК объединяет студентов вокруг проектной деятельности, патриотических и волонтёрских инициатив.",
      place: "Корпус № 1 (ул. Декабристов, 17), кабинет воспитательной работы",
      join: "Через куратора отделения или совет обучающихся колледжа"
    },
    {
      id: "profi",
      badge: "СПОРТ",
      icon: "🏆",
      title: "ССК «ПРОФИ»",
      short: "Секции, спартакиады, волейбол, теннис и здоровый образ жизни.",
      desc: "Студенческий спортивный клуб «ПРОФИ» организует тренировки, турниры между группами и подготовку сборных команд колледжа к соревнованиям.",
      place: "Корпус № 2 (ул. Урукова, 8), спортивный зал",
      join: "Запись у руководителя ССК или капитанов команд"
    },
    {
      id: "media",
      badge: "МЕДИА",
      icon: "🎬",
      title: "Медиацентр «НА СВЯЗИ ЧПК»",
      short: "Фоторепортажи, видеомонтаж, репортажи и освещение событий.",
      desc: "Команда медиацентра освещает ключевые события ЧПК им. Н.В. Никольского, учит работать с кадром, светом, текстом и монтажом.",
      place: "Корпус № 1 и Корпус № 2 · студийные площадки",
      join: "Отправьте заявку в медиацентр или напишите в обратную связь"
    },
    {
      id: "vol",
      badge: "МУЗЕЙ И СЛУЖБА",
      icon: "🤝",
      title: "Музей ЧПК и Служба медиации",
      short: "Волонтёрство «Нить добра», служба медиации и история колледжа.",
      desc: "Участие в добровольческих акциях республики, помощь в организации форумов, работа службы медиации и знакомство с историческим наследием ЧПК им. Н.В. Никольского.",
      place: "Корпус № 1 (ул. Декабристов, 17)",
      join: "Через студсовет или раздел воспитательной работы"
    }
  ];

  const BELL_SCHEDULE = [
    { pair: "1 пара", time: "08:30 – 10:00", startMin: 510, endMin: 600 },
    { pair: "2 пара", time: "10:15 – 11:45", startMin: 615, endMin: 705 },
    { pair: "3 пара", time: "12:15 – 13:45", startMin: 735, endMin: 825 },
    { pair: "4 пара", time: "14:00 – 15:30", startMin: 840, endMin: 930 },
    { pair: "5 пара", time: "15:45 – 17:15", startMin: 945, endMin: 1035 }
  ];

  const QUEST_ITEMS = [
    { id: "q1", text: "Добавить событие ЧПК в «Избранное»", points: 25 },
    { id: "q2", text: "Проверить расписание и замены по корпусам", points: 25 },
    { id: "q3", text: "Открыть галерею и посмотреть фото в лайтбоксе", points: 25 },
    { id: "q4", text: "Заполнить профиль студента или оставить заметку", points: 25 }
  ];

  function safeStorageGet(key) {
    try { return window.localStorage.getItem(key); } catch (_) { return null; }
  }

  function safeStorageSet(key, val) {
    try { window.localStorage.setItem(key, val); } catch (_) {}
  }

  function safeStorageRemove(key) {
    try { window.localStorage.removeItem(key); } catch (_) {}
  }

  function loadJSON(key, fallback) {
    try {
      const raw = safeStorageGet(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed !== null && parsed !== undefined ? parsed : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try { safeStorageSet(key, JSON.stringify(value)); } catch (_) {}
  }

  function escapeHTML(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeUrl(url) {
    const u = String(url || "").trim();
    if (!u) return "";
    if (/^(https?:|data:image\/(png|jpe?g|gif|webp|svg\+xml);)/i.test(u)) return u;
    return "";
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || "").trim());
  }

  function isValidPhone(phone) {
    const cleaned = String(phone || "").replace(/[^\d+]/g, "");
    return cleaned.length >= 10 && cleaned.length <= 16;
  }

  function normalizeGroupCode(code) {
    return String(code || "").trim().replace(/\s+/g, "-").toUpperCase();
  }

  function getAllGroups() {
    return Object.entries(EXCEL_SCHEDULE)
      .filter(([, item]) => {
        const weeks = item && item.weeks ? Object.values(item.weeks) : [];
        return weeks.some((days) =>
          Object.values(days || {}).some((lessons) => Array.isArray(lessons) && lessons.length > 0)
        );
      })
      .map(([code, item]) => ({ code, course: String(item.course || "1") }))
      .sort((a, b) => Number(a.course) - Number(b.course) || a.code.localeCompare(b.code, "ru"));
  }

  const ALL_GROUPS = getAllGroups();

  function initUserState() {
    let user = loadJSON(STORAGE_KEYS.USER, null);
    if (!user) {
      const legacyUser = loadJSON(LEGACY_KEYS.USER, null);
      if (legacyUser && typeof legacyUser === "object") {
        user = {
          name: legacyUser.name || legacyUser.fullName || "Студент ЧПК",
          email: legacyUser.email || "",
          phone: legacyUser.phone || "",
          course: String(legacyUser.course || "1"),
          group: legacyUser.group || "ИСП-21",
          cardNumber: legacyUser.cardNumber || "2026-CHPK-0148",
          cardFileName: legacyUser.cardFileName || ""
        };
        saveJSON(STORAGE_KEYS.USER, user);
      }
    }

    let accounts = loadJSON(STORAGE_KEYS.ACCOUNTS, []);
    if (!Array.isArray(accounts) || !accounts.length) {
      const legacyAccounts = loadJSON(LEGACY_KEYS.ACCOUNTS, []);
      if (Array.isArray(legacyAccounts) && legacyAccounts.length) {
        accounts = legacyAccounts;
        saveJSON(STORAGE_KEYS.ACCOUNTS, accounts);
      }
    }

    return { user, accounts: Array.isArray(accounts) ? accounts : [] };
  }

  const initialAuth = initUserState();

  const state = {
    theme: safeStorageGet(STORAGE_KEYS.THEME) || "light",
    events: loadJSON(STORAGE_KEYS.EVENTS, DEFAULT_EVENTS),
    favorites: loadJSON(STORAGE_KEYS.FAVORITES, ["ev1"]),
    replacements: loadJSON(STORAGE_KEYS.REPLACEMENTS, DEFAULT_REPLACEMENTS),
    notices: loadJSON(STORAGE_KEYS.NOTICES, DEFAULT_NOTICES),
    notes: loadJSON(STORAGE_KEYS.NOTES, [
      { id: "note-1", title: "МДК 01.01", text: "Подготовить проект к Региональному чемпионату молодых мастеров" }
    ]),
    gallery: loadJSON(STORAGE_KEYS.GALLERY, DEFAULT_GALLERY),
    completedQuests: loadJSON(STORAGE_KEYS.QUESTS, []),
    user: initialAuth.user,
    accounts: initialAuth.accounts
  };

  if (!Array.isArray(state.events)) state.events = DEFAULT_EVENTS.slice();
  if (!Array.isArray(state.favorites)) state.favorites = ["ev1"];
  if (!Array.isArray(state.replacements)) state.replacements = DEFAULT_REPLACEMENTS.slice();
  if (!Array.isArray(state.notices)) state.notices = DEFAULT_NOTICES.slice();
  if (!Array.isArray(state.notes)) state.notes = [];
  if (!Array.isArray(state.gallery)) state.gallery = DEFAULT_GALLERY.slice();
  if (!Array.isArray(state.completedQuests)) state.completedQuests = [];

  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = String(msg || "");
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  const sidebar = document.getElementById("sidebar");
  const sidebarOverlay = document.getElementById("sidebarOverlay");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const profileModal = document.getElementById("profileModal");

  function syncBodyScrollLock() {
    const hasOpenModal = Boolean(document.querySelector(".modal:not([hidden])"));
    const hasOpenAuth = Boolean(profileModal && !profileModal.hidden);
    const hasOpenSidebar = Boolean(sidebar && sidebar.classList.contains("open"));
    document.body.classList.toggle("modal-open", hasOpenModal || hasOpenAuth || hasOpenSidebar);
  }

  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    syncBodyScrollLock();
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    syncBodyScrollLock();
  }

  function openSidebar() {
    if (!sidebar) return;
    sidebar.classList.add("open");
    if (sidebarOverlay) sidebarOverlay.hidden = false;
    syncBodyScrollLock();
  }

  function closeSidebar() {
    if (!sidebar) return;
    sidebar.classList.remove("open");
    if (sidebarOverlay) sidebarOverlay.hidden = true;
    syncBodyScrollLock();
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener("click", openSidebar);
  if (sidebarOverlay) sidebarOverlay.addEventListener("click", closeSidebar);

  document.querySelectorAll("#mainSideNav a.side-link").forEach((link) => {
    link.addEventListener("click", () => {
      document.querySelectorAll("#mainSideNav .side-link").forEach((el) => el.classList.remove("active"));
      link.classList.add("active");
      closeSidebar();
    });
  });

  document.querySelectorAll(".modal [data-close]").forEach((el) => {
    el.addEventListener("click", () => {
      const parentModal = el.closest(".modal");
      if (parentModal) closeModal(parentModal.id);
    });
  });

  function setupHubImage(elId, url, svgOpts) {
    const img = document.getElementById(elId);
    if (!img) return;
    const fallback = makeSvgDataUrl(svgOpts);
    const safeUrl = sanitizeUrl(url);
    img.src = safeUrl || fallback;
    img.onerror = function () {
      this.onerror = null;
      this.src = fallback;
    };
  }

  setupHubImage("hubImg1", "https://chpk.rchuv.ru/upload/iblock/prof.jpg", {
    badge: "ФП «ПРОФЕССИОНАЛИТЕТ»",
    title: "Чемпионат молодых мастеров",
    sub: "Современные мастерские ЧПК и «Билет в будущее»",
    emoji: "🛠️",
    c1: "#1e3a8a",
    c2: "#2563eb"
  });

  setupHubImage("hubImg2", "https://chpk.rchuv.ru/upload/iblock/itcube_hub.jpg", {
    badge: "ЦЕНТР «IT-КУБ.КАНАШ»",
    title: "Цифровое образование ЧПК",
    sub: "Десятилетие науки и технологий · Программирование",
    emoji: "💻",
    c1: "#1d4ed8",
    c2: "#3b82f6"
  });

  setupHubImage("hubImg3", "https://chpk.rchuv.ru/upload/iblock/courses_hub.jpg", {
    badge: "ДОП. ОБРАЗОВАНИЕ ЧПК",
    title: "Курсы и переподготовка",
    sub: "Фотограф · Песочная терапия · Дошкольное образование",
    emoji: "📚",
    c1: "#1e40af",
    c2: "#2563eb"
  });

  const todayLabelEl = document.getElementById("todayLabel");
  if (todayLabelEl) {
    const now = new Date();
    todayLabelEl.textContent = now.toLocaleDateString("ru-RU", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }

  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const themeIcon = document.getElementById("themeIcon");
  const themeLabel = document.getElementById("themeLabel");

  function applyTheme(theme) {
    const isNight = theme === "night";
    document.body.classList.toggle("night-mode", isNight);
    if (themeToggleBtn) themeToggleBtn.setAttribute("aria-checked", String(isNight));
    if (themeIcon) themeIcon.textContent = isNight ? "☀" : "☾";
    if (themeLabel) themeLabel.textContent = isNight ? "Светлый режим" : "Ночной режим";
    safeStorageSet(STORAGE_KEYS.THEME, isNight ? "night" : "light");
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const next = document.body.classList.contains("night-mode") ? "light" : "night";
      applyTheme(next);
      showToast(next === "night" ? "Ночной режим включён" : "Светлый режим включён");
    });
  }

  let newsPageStart = 0;
  let newsAutoTimer = null;

  function stepNews(nextIndex) {
    if (typeof nextIndex === "number") {
      newsPageStart = ((nextIndex % NEWS_CAROUSEL_ITEMS.length) + NEWS_CAROUSEL_ITEMS.length) % NEWS_CAROUSEL_ITEMS.length;
    } else {
      newsPageStart = (newsPageStart + 1) % NEWS_CAROUSEL_ITEMS.length;
    }
    renderNews();
    restartNewsTimer();
  }

  function restartNewsTimer() {
    if (newsAutoTimer) clearInterval(newsAutoTimer);
    newsAutoTimer = setInterval(() => {
      newsPageStart = (newsPageStart + 1) % NEWS_CAROUSEL_ITEMS.length;
      renderNews();
    }, 5000);
  }

  function renderNews() {
    const bento = document.getElementById("newsBentoLayout");
    if (!bento) return;
    bento.innerHTML = "";

    const heroIndex = newsPageStart % NEWS_CAROUSEL_ITEMS.length;
    const heroItem = NEWS_CAROUSEL_ITEMS[heroIndex];
    const heroFallback = makeSvgDataUrl({
      badge: heroItem.tag,
      title: heroItem.title,
      sub: "ГАПОУ ЧР «ЧПК им. Н.В. Никольского»",
      emoji: heroItem.emoji || "📰",
      c1: heroItem.c1 || "#1e3a8a",
      c2: heroItem.c2 || "#2563eb"
    });

    const heroCard = document.createElement("article");
    heroCard.className = "news-hero-card";
    heroCard.title = "Нажмите, чтобы переключить на следующую новость";
    heroCard.innerHTML = `
      <div class="news-hero-photo">
        <span class="news-photo-badge">${escapeHTML(heroItem.tag)}</span>
        <img src="${escapeHTML(sanitizeUrl(heroItem.img) || heroFallback)}" alt="${escapeHTML(heroItem.title)}" loading="lazy" />
      </div>
      <div class="news-hero-body">
        <small class="news-date">📅 ${escapeHTML(heroItem.date)} · Главная публикация (${heroIndex + 1}/${NEWS_CAROUSEL_ITEMS.length})</small>
        <h3>${escapeHTML(heroItem.title)}</h3>
        <p>${escapeHTML(heroItem.desc)}</p>
        <div class="news-card-foot">
          <a class="read-link" href="${escapeHTML(sanitizeUrl(heroItem.url) || "#news")}" target="_blank" rel="noopener">Читать на chpk.rchuv.ru →</a>
        </div>
      </div>
    `;
    const heroImg = heroCard.querySelector("img");
    if (heroImg) {
      heroImg.onerror = function () {
        this.onerror = null;
        this.src = heroFallback;
      };
    }
    heroCard.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      stepNews();
    });
    bento.appendChild(heroCard);

    const sideStack = document.createElement("div");
    sideStack.className = "news-side-stack";

    for (let i = 1; i <= 3; i++) {
      const targetIdx = (newsPageStart + i) % NEWS_CAROUSEL_ITEMS.length;
      const item = NEWS_CAROUSEL_ITEMS[targetIdx];
      const itemFallback = makeSvgDataUrl({
        badge: item.tag,
        title: item.title,
        sub: "ГАПОУ ЧР «ЧПК им. Н.В. Никольского»",
        emoji: item.emoji || "📰",
        c1: item.c1 || "#1d4ed8",
        c2: item.c2 || "#3b82f6"
      });

      const compactCard = document.createElement("article");
      compactCard.className = "news-compact-card";
      compactCard.title = "Нажмите, чтобы открыть эту новость в главном окне";
      compactCard.innerHTML = `
        <div class="news-compact-thumb">
          <img src="${escapeHTML(sanitizeUrl(item.img) || itemFallback)}" alt="${escapeHTML(item.title)}" loading="lazy" />
        </div>
        <div class="news-compact-content">
          <div class="news-compact-top">
            <span class="news-compact-tag">${escapeHTML(item.tag)}</span>
            <span>📅 ${escapeHTML(item.date)}</span>
          </div>
          <h4>${escapeHTML(item.title)}</h4>
          <a class="read-link" href="${escapeHTML(sanitizeUrl(item.url) || "#news")}" target="_blank" rel="noopener">Подробнее →</a>
        </div>
      `;
      const thumbImg = compactCard.querySelector("img");
      if (thumbImg) {
        thumbImg.onerror = function () {
          this.onerror = null;
          this.src = itemFallback;
        };
      }
      compactCard.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        stepNews(targetIdx);
      });
      sideStack.appendChild(compactCard);
    }

    bento.appendChild(sideStack);
  }

  restartNewsTimer();

  const notifDot = document.getElementById("notifDot");

  function renderNotices() {
    const strip = document.getElementById("eventAnnouncements");
    const modalList = document.getElementById("notificationsModalList");
    if (notifDot) notifDot.hidden = state.notices.length === 0;

    if (strip) {
      strip.innerHTML = "";
      state.notices.forEach((nt) => {
        const el = document.createElement("div");
        el.className = "notice-banner" + (nt.urgent ? " urgent" : "");
        el.innerHTML = `<span>${escapeHTML(nt.text)}</span><button type="button" class="notice-dismiss" aria-label="Скрыть">×</button>`;
        const dismissBtn = el.querySelector(".notice-dismiss");
        if (dismissBtn) {
          dismissBtn.addEventListener("click", () => {
            state.notices = state.notices.filter((item) => item.id !== nt.id);
            saveJSON(STORAGE_KEYS.NOTICES, state.notices);
            renderNotices();
          });
        }
        strip.appendChild(el);
      });
    }

    if (modalList) {
      modalList.innerHTML = "";
      if (!state.notices.length) {
        modalList.innerHTML = `<div class="notice-banner"><span>Новых уведомлений нет.</span></div>`;
      } else {
        state.notices.forEach((nt) => {
          const row = document.createElement("div");
          row.className = "notice-banner" + (nt.urgent ? " urgent" : "");
          row.innerHTML = `<span>${escapeHTML(nt.text)}</span>`;
          modalList.appendChild(row);
        });
      }
    }
  }

  const notifyBtn = document.getElementById("notifyBtn");
  const clearNotificationsBtn = document.getElementById("clearNotificationsBtn");

  if (notifyBtn) notifyBtn.addEventListener("click", () => openModal("notificationsModal"));
  if (clearNotificationsBtn) {
    clearNotificationsBtn.addEventListener("click", () => {
      state.notices = [];
      saveJSON(STORAGE_KEYS.NOTICES, state.notices);
      renderNotices();
      closeModal("notificationsModal");
      showToast("Уведомления отмечены прочитанными");
    });
  }

  let activeEventCat = "all";
  let activeEventCampus = "all";
  let onlyFavEvents = false;

  function updateSidebarEventsCount() {
    const badge = document.getElementById("sidebarEventsCount");
    if (badge) badge.textContent = String(state.events.length);
  }

  function toggleFavorite(eventId) {
    const idx = state.favorites.indexOf(eventId);
    if (idx >= 0) {
      state.favorites.splice(idx, 1);
      showToast("Удалено из избранного");
    } else {
      state.favorites.push(eventId);
      showToast("Добавлено в избранное ♥");
    }
    saveJSON(STORAGE_KEYS.FAVORITES, state.favorites);
    renderEvents();
    renderFavoritesWidget();
    renderCalendar();
  }

  function openEventDetail(ev) {
    if (!ev) return;
    const isFav = state.favorites.includes(ev.id);
    const orgEl = document.getElementById("evModalOrg");
    const titleEl = document.getElementById("evModalTitle");
    const metaEl = document.getElementById("evModalMeta");
    const descEl = document.getElementById("evModalDesc");
    const actions = document.getElementById("evModalActions");

    if (orgEl) orgEl.textContent = `${ev.category || "СОБЫТИЕ ЧПК"} · ${ev.campus || "Корпус № 1"}`;
    if (titleEl) titleEl.textContent = ev.title || "";
    if (metaEl) metaEl.textContent = `📅 ${ev.date || ""} · 📍 ${ev.place || ev.campus || "ЧПК"}`;
    if (descEl) descEl.textContent = ev.desc || "";

    if (actions) {
      actions.innerHTML = "";
      const favBtn = document.createElement("button");
      favBtn.type = "button";
      favBtn.className = isFav ? "secondary-button" : "primary-button";
      favBtn.textContent = isFav ? "♥ В избранном" : "♡ В избранное";
      favBtn.addEventListener("click", () => {
        toggleFavorite(ev.id);
        openEventDetail(ev);
      });
      actions.appendChild(favBtn);
    }

    openModal("eventDetailModal");
  }

  function renderEvents() {
    const container = document.getElementById("eventsList");
    if (!container) return;
    updateSidebarEventsCount();

    const searchInputEl = document.getElementById("eventsSearchInput");
    const query = (searchInputEl ? searchInputEl.value : "").trim().toLowerCase();

    const filtered = state.events.filter((ev) => {
      const catMatch = activeEventCat === "all" || ev.category === activeEventCat;
      const campusMatch = activeEventCampus === "all" || (ev.campus || "Корпус № 1") === activeEventCampus;
      const favMatch = !onlyFavEvents || state.favorites.includes(ev.id);
      const textMatch =
        !query ||
        (ev.title || "").toLowerCase().includes(query) ||
        (ev.desc || "").toLowerCase().includes(query) ||
        (ev.place || "").toLowerCase().includes(query) ||
        (ev.campus || "").toLowerCase().includes(query) ||
        (ev.category || "").toLowerCase().includes(query);
      return catMatch && campusMatch && favMatch && textMatch;
    });

    container.innerHTML = "";
    if (!filtered.length) {
      container.innerHTML = `<div style="grid-column:1/-1;padding:18px;text-align:center;color:var(--text-muted);font-size:13px;">По заданным параметрам мероприятия не найдены.</div>`;
      return;
    }

    const frag = document.createDocumentFragment();
    filtered.forEach((ev) => {
      const isFav = state.favorites.includes(ev.id);
      const campusLabel = ev.campus || "Корпус № 1";
      const fallbackSrc = makeSvgDataUrl({
        badge: `${ev.category || "ЧПК"} · ${campusLabel}`,
        title: ev.title,
        sub: ev.place || campusLabel,
        emoji: ev.emoji || "✨",
        c1: "#1e3a8a",
        c2: "#2563eb"
      });
      const coverSrc = sanitizeUrl(ev.coverImg) || fallbackSrc;

      const card = document.createElement("article");
      card.className = "event-card";
      card.innerHTML = `
        <div class="event-cover-photo">
          <img src="${escapeHTML(coverSrc)}" alt="${escapeHTML(ev.title)}" loading="lazy" />
          <div class="event-cover-overlay"></div>
          <div class="event-cover-top">
            <span class="event-cat-tag">${escapeHTML(ev.category)}</span>
            <button type="button" class="fav-btn ${isFav ? "is-favorite" : ""}" aria-label="В избранное" title="${isFav ? "Убрать из избранного" : "Добавить в избранное"}">♥</button>
          </div>
          <div class="event-cover-bottom">
            <span class="event-campus-badge">${escapeHTML(campusLabel)}</span>
            <span class="event-cover-date">📅 ${escapeHTML(ev.date)}</span>
          </div>
        </div>
        <h3>${escapeHTML(ev.title)}</h3>
        <div class="event-meta">📍 ${escapeHTML(ev.place || campusLabel)}</div>
        <p class="event-desc">${escapeHTML(ev.desc || "")}</p>
        <div class="event-card-footer">
          <button type="button" class="event-more-btn">Подробнее →</button>
        </div>
      `;

      const imgEl = card.querySelector("img");
      if (imgEl) {
        imgEl.onerror = function () {
          this.onerror = null;
          this.src = fallbackSrc;
        };
      }
      const favBtn = card.querySelector(".fav-btn");
      if (favBtn) favBtn.addEventListener("click", () => toggleFavorite(ev.id));
      const moreBtn = card.querySelector(".event-more-btn");
      if (moreBtn) moreBtn.addEventListener("click", () => openEventDetail(ev));
      frag.appendChild(card);
    });
    container.appendChild(frag);
  }

  document.querySelectorAll("#eventFilterChips .chip-btn[data-ev-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#eventFilterChips .chip-btn[data-ev-cat]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeEventCat = btn.getAttribute("data-ev-cat") || "all";
      renderEvents();
    });
  });

  const favFilterBtn = document.getElementById("filterFavEventsBtn");
  if (favFilterBtn) {
    favFilterBtn.addEventListener("click", () => {
      onlyFavEvents = !onlyFavEvents;
      favFilterBtn.classList.toggle("active", onlyFavEvents);
      renderEvents();
    });
  }

  const eventsCampusFilterEl = document.getElementById("eventsCampusFilter");
  if (eventsCampusFilterEl) {
    eventsCampusFilterEl.addEventListener("change", () => {
      activeEventCampus = eventsCampusFilterEl.value;
      renderEvents();
    });
  }

  let eventsSearchTimer = null;
  const eventsSearchInputEl = document.getElementById("eventsSearchInput");
  if (eventsSearchInputEl) {
    eventsSearchInputEl.addEventListener("input", () => {
      clearTimeout(eventsSearchTimer);
      eventsSearchTimer = setTimeout(renderEvents, 110);
    });
  }

  const eventBoardForm = document.getElementById("eventBoardForm");
  const toggleEventBoardFormBtn = document.getElementById("toggleEventBoardForm");
  const cancelBoardEventBtn = document.getElementById("cancelBoardEvent");
  const publishBoardEventBtn = document.getElementById("publishBoardEvent");

  if (toggleEventBoardFormBtn && eventBoardForm) {
    toggleEventBoardFormBtn.addEventListener("click", () => {
      eventBoardForm.hidden = !eventBoardForm.hidden;
    });
  }
  if (cancelBoardEventBtn && eventBoardForm) {
    cancelBoardEventBtn.addEventListener("click", () => {
      eventBoardForm.hidden = true;
    });
  }
  if (publishBoardEventBtn) {
    publishBoardEventBtn.addEventListener("click", () => {
      const titleEl = document.getElementById("boardEventTitle");
      const dateEl = document.getElementById("boardEventDate");
      const catEl = document.getElementById("boardEventCategory");
      const campusEl = document.getElementById("boardEventCampus");
      const placeEl = document.getElementById("boardEventPlace");
      const descEl = document.getElementById("boardEventDesc");

      const title = (titleEl ? titleEl.value : "").trim();
      const date = (dateEl ? dateEl.value : "") || "2026-12-20";
      const category = catEl ? catEl.value : "Наука и IT";
      const campus = (campusEl ? campusEl.value : "") || "Корпус № 1";
      const roomTime = (placeEl ? placeEl.value : "").trim() || "Актовый зал · 15:00";
      const addressText = campus.includes("2") ? "ул. Урукова, 8" : campus.includes("Канаш") ? "ОСП г. Канаш" : "ул. Декабристов, 17";
      const fullPlace = `${campus} (${addressText}), ${roomTime}`;
      const desc = (descEl ? descEl.value : "").trim() || "Студенческое мероприятие ЧПК им. Н.В. Никольского.";

      if (!title) {
        showToast("Введите название мероприятия");
        return;
      }

      const coverImg = makeSvgDataUrl({
        badge: `${category} · ${campus}`,
        title,
        sub: fullPlace,
        emoji: "🌟",
        c1: "#1e3a8a",
        c2: "#2563eb"
      });

      state.events.unshift({
        id: "ev-" + Date.now(),
        title,
        date,
        category,
        campus,
        place: fullPlace,
        coverImg,
        desc
      });
      saveJSON(STORAGE_KEYS.EVENTS, state.events);
      renderEvents();
      renderCalendar();

      if (titleEl) titleEl.value = "";
      if (dateEl) dateEl.value = "";
      if (placeEl) placeEl.value = "";
      if (descEl) descEl.value = "";
      if (eventBoardForm) eventBoardForm.hidden = true;
      showToast("Мероприятие опубликовано на доске");
    });
  }

  function renderFavoritesWidget() {
    const listEl = document.getElementById("favoritesList");
    const countEl = document.getElementById("favCountBadge");
    if (!listEl) return;
    const favEvents = state.events.filter((ev) => state.favorites.includes(ev.id));
    if (countEl) countEl.textContent = String(favEvents.length);

    listEl.innerHTML = "";
    if (!favEvents.length) {
      listEl.innerHTML = `<div style="font-size:12.5px;color:var(--text-muted);">Нажмите ♥ на карточке мероприятия, чтобы сохранить сюда.</div>`;
      return;
    }

    favEvents.forEach((ev) => {
      const row = document.createElement("div");
      row.className = "fav-item-row";
      row.innerHTML = `<button type="button" class="fav-item-link">♥ ${escapeHTML(ev.title)}</button><button type="button" class="note-del-btn" aria-label="Убрать из избранного">×</button>`;
      const linkBtn = row.querySelector(".fav-item-link");
      const delBtn = row.querySelector(".note-del-btn");
      if (linkBtn) linkBtn.addEventListener("click", () => openEventDetail(ev));
      if (delBtn) delBtn.addEventListener("click", () => toggleFavorite(ev.id));
      listEl.appendChild(row);
    });
  }

  const c1Track = document.getElementById("c1Track");
  const c1Drawer = document.getElementById("c1DetailDrawer");

  function renderActivities() {
    if (!c1Track) return;
    c1Track.innerHTML = "";
    ACTIVITIES_DATA.forEach((act) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "c1-card";
      card.innerHTML = `
        <div class="c1-card-top">
          <span class="c1-badge">${escapeHTML(act.badge)}</span>
          <span class="c1-icon-box">${escapeHTML(act.icon)}</span>
        </div>
        <h3>${escapeHTML(act.title)}</h3>
        <p>${escapeHTML(act.short)}</p>
        <span class="c1-card-foot">Подробнее о направлении →</span>
      `;
      card.addEventListener("click", () => {
        const bEl = document.getElementById("c1DetailBadge");
        const tEl = document.getElementById("c1DetailTitle");
        const dEl = document.getElementById("c1DetailDesc");
        const pEl = document.getElementById("c1DetailPlace");
        const jEl = document.getElementById("c1DetailJoin");
        if (bEl) bEl.textContent = act.badge;
        if (tEl) tEl.textContent = act.title;
        if (dEl) dEl.textContent = act.desc;
        if (pEl) pEl.textContent = act.place;
        if (jEl) jEl.textContent = act.join;
        if (c1Drawer) c1Drawer.hidden = false;
      });
      c1Track.appendChild(card);
    });
  }

  const c1DetailCloseBtn = document.getElementById("c1DetailClose");
  if (c1DetailCloseBtn && c1Drawer) {
    c1DetailCloseBtn.addEventListener("click", () => {
      c1Drawer.hidden = true;
    });
  }

  function renderBellSchedule() {
    const grid = document.getElementById("bellScheduleGrid");
    const statusEl = document.getElementById("bellCurrentStatus");
    if (!grid || !statusEl) return;

    const now = new Date();
    const mins = now.getHours() * 60 + now.getMinutes();
    let activeLabel = "Внеучебное время · Секции, студсовет и подготовка проектов";

    grid.innerHTML = "";
    BELL_SCHEDULE.forEach((slot) => {
      const isNow = mins >= slot.startMin && mins <= slot.endMin;
      if (isNow) activeLabel = `Сейчас идёт ${slot.pair} (${slot.time})`;
      const div = document.createElement("div");
      div.className = "bell-slot" + (isNow ? " is-now" : "");
      div.innerHTML = `<b>${escapeHTML(slot.pair)}</b><br><span style="color:var(--text-muted);">${escapeHTML(slot.time)}</span>`;
      grid.appendChild(div);
    });

    statusEl.textContent = "🔔 " + activeLabel;
  }

  function renderQuests() {
    const listEl = document.getElementById("questList");
    const badgeEl = document.getElementById("questPointsBadge");
    const fillEl = document.getElementById("questProgressFill");
    if (!listEl) return;

    let pts = 0;
    listEl.innerHTML = "";
    QUEST_ITEMS.forEach((q) => {
      const isDone = state.completedQuests.includes(q.id);
      if (isDone) pts += q.points;

      const label = document.createElement("label");
      label.className = "quest-item" + (isDone ? " done" : "");
      label.innerHTML = `
        <input type="checkbox" ${isDone ? "checked" : ""} />
        <span>${escapeHTML(q.text)} <b>(+${escapeHTML(q.points)})</b></span>
      `;
      const cb = label.querySelector("input");
      if (cb) {
        cb.addEventListener("change", () => {
          if (cb.checked) {
            if (!state.completedQuests.includes(q.id)) state.completedQuests.push(q.id);
          } else {
            state.completedQuests = state.completedQuests.filter((id) => id !== q.id);
          }
          saveJSON(STORAGE_KEYS.QUESTS, state.completedQuests);
          renderQuests();
        });
      }
      listEl.appendChild(label);
    });

    if (badgeEl) badgeEl.textContent = `${pts} / 100 баллов`;
    if (fillEl) fillEl.style.width = `${pts}%`;
  }

  let calYear = 2026;
  let calMonth = 11;
  let selectedDateStr = "2026-12-16";

  const monthNames = [
    "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
    "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"
  ];

  function pad2(n) { return n < 10 ? "0" + n : String(n); }

  function renderCalendarDayEvents(dateStr) {
    const box = document.getElementById("calendarEventList");
    if (!box) return;
    const dayEvents = state.events.filter((ev) => ev.date === dateStr);
    box.innerHTML = "";
    if (!dayEvents.length) {
      box.innerHTML = `<div style="color:var(--text-muted);">На ${escapeHTML(dateStr)} событий не запланировано.</div>`;
      return;
    }
    dayEvents.forEach((ev) => {
      const item = document.createElement("div");
      item.className = "cal-ev-item";
      item.innerHTML = `<b>${escapeHTML(ev.title)}</b><br><span style="color:var(--text-muted);">${escapeHTML(ev.campus || "Корпус № 1")}</span>`;
      item.addEventListener("click", () => openEventDetail(ev));
      box.appendChild(item);
    });
  }

  function renderCalendar() {
    const monthEl = document.getElementById("monthName");
    const daysEl = document.getElementById("calendarDays");
    if (!monthEl || !daysEl) return;

    monthEl.textContent = `${monthNames[calMonth]} ${calYear}`;
    daysEl.innerHTML = "";

    const firstDay = new Date(calYear, calMonth, 1);
    let startWeekday = firstDay.getDay() - 1;
    if (startWeekday < 0) startWeekday = 6;

    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    const today = new Date();
    const todayStr = `${today.getFullYear()}-${pad2(today.getMonth() + 1)}-${pad2(today.getDate())}`;

    for (let i = 0; i < startWeekday; i++) daysEl.appendChild(document.createElement("span"));

    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${calYear}-${pad2(calMonth + 1)}-${pad2(d)}`;
      const dayEvents = state.events.filter((ev) => ev.date === dateStr);
      const hasFav = dayEvents.some((ev) => state.favorites.includes(ev.id));

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cal-day";
      if (dateStr === todayStr) btn.classList.add("is-today");
      if (dateStr === selectedDateStr) btn.classList.add("is-selected");
      btn.textContent = String(d);

      if (dayEvents.length || hasFav) {
        const dots = document.createElement("span");
        dots.className = "cal-dots";
        if (dayEvents.length) dots.innerHTML += `<i class="cal-dot ev"></i>`;
        if (hasFav) dots.innerHTML += `<i class="cal-dot fav"></i>`;
        btn.appendChild(dots);
      }

      btn.addEventListener("click", () => {
        selectedDateStr = dateStr;
        renderCalendar();
      });
      daysEl.appendChild(btn);
    }

    renderCalendarDayEvents(selectedDateStr);
  }

  const prevMonthBtn = document.getElementById("prevMonth");
  const nextMonthBtn = document.getElementById("nextMonth");

  if (prevMonthBtn) {
    prevMonthBtn.addEventListener("click", () => {
      calMonth -= 1;
      if (calMonth < 0) { calMonth = 11; calYear -= 1; }
      renderCalendar();
    });
  }

  if (nextMonthBtn) {
    nextMonthBtn.addEventListener("click", () => {
      calMonth += 1;
      if (calMonth > 11) { calMonth = 0; calYear += 1; }
      renderCalendar();
    });
  }

  let activeRepCampus = "all";

  function renderReplacements() {
    const todayList = document.getElementById("todayReplacementsList");
    const modalList = document.getElementById("modalReplacementsList");

    if (todayList) {
      todayList.innerHTML = "";
      state.replacements.slice(0, 3).forEach((rep) => {
        const div = document.createElement("div");
        div.className = "replacement-item";
        div.innerHTML = `<b>${escapeHTML(rep.group)} · ${escapeHTML(rep.pair)}</b><span>${escapeHTML(rep.subject)}</span>`;
        todayList.appendChild(div);
      });
    }

    if (modalList) {
      modalList.innerHTML = "";
      const items = state.replacements.filter((r) => activeRepCampus === "all" || r.campus === activeRepCampus);
      if (!items.length) {
        modalList.innerHTML = `<div class="replacement-item"><span>Замен по выбранному корпусу нет.</span></div>`;
      } else {
        items.forEach((rep) => {
          const div = document.createElement("div");
          div.className = "replacement-item";
          div.innerHTML = `<b>${escapeHTML(rep.group)} · ${escapeHTML(rep.pair)} (${escapeHTML(rep.campus || "Корпус № 1")})</b><span>${escapeHTML(rep.subject)}</span>`;
          modalList.appendChild(div);
        });
      }
    }
  }

  document.querySelectorAll("#replCampusFilterBar .chip-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#replCampusFilterBar .chip-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeRepCampus = btn.getAttribute("data-rep-campus") || "all";
      renderReplacements();
    });
  });

  const openReplacementsBtn = document.getElementById("openReplacementsBtn");
  const modalOpenReplacementsBtn = document.getElementById("modalOpenReplacementsBtn");

  if (openReplacementsBtn) {
    openReplacementsBtn.addEventListener("click", () => {
      renderReplacements();
      openModal("replacementsModal");
    });
  }
  if (modalOpenReplacementsBtn) {
    modalOpenReplacementsBtn.addEventListener("click", () => {
      renderReplacements();
      openModal("replacementsModal");
    });
  }

  const scheduleGroupSelect = document.getElementById("scheduleGroupSelect");
  const scheduleCourseSelect = document.getElementById("scheduleCourseSelect");
  const scheduleWeekSelect = document.getElementById("scheduleWeekSelect");

  const WEEK_DAYS_MAP = [
    { code: "ПН", name: "Понедельник", date: "14 дек" },
    { code: "ВТ", name: "Вторник", date: "15 дек" },
    { code: "СР", name: "Среда", date: "16 дек" },
    { code: "ЧТ", name: "Четверг", date: "17 дек" },
    { code: "ПТ", name: "Пятница", date: "18 дек" },
    { code: "СБ", name: "Суббота", date: "19 дек" }
  ];

  function populateScheduleGroups(preferredGroupCode) {
    if (!scheduleGroupSelect) return;
    const course = scheduleCourseSelect ? scheduleCourseSelect.value : "all";
    scheduleGroupSelect.innerHTML = "";
    const finalList = ALL_GROUPS.filter((g) => course === "all" || String(g.course) === String(course));

    let targetCode = normalizeGroupCode(preferredGroupCode || "");
    if (!finalList.some((g) => normalizeGroupCode(g.code) === targetCode)) {
      targetCode = finalList[0] ? normalizeGroupCode(finalList[0].code) : "";
    }

    if (!finalList.length) {
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = "Нет групп с расписанием";
      opt.selected = true;
      scheduleGroupSelect.appendChild(opt);
      return;
    }

    finalList.forEach((g) => {
      const opt = document.createElement("option");
      opt.value = g.code;
      opt.textContent = `${g.code} (${g.course} курс)`;
      if (normalizeGroupCode(g.code) === targetCode) opt.selected = true;
      scheduleGroupSelect.appendChild(opt);
    });
  }

  function findGroupScheduleRecord(groupCode) {
    if (!groupCode) return null;
    if (EXCEL_SCHEDULE[groupCode]) return EXCEL_SCHEDULE[groupCode];
    const norm = normalizeGroupCode(groupCode);
    const foundKey = Object.keys(EXCEL_SCHEDULE).find((k) => normalizeGroupCode(k) === norm);
    return foundKey ? EXCEL_SCHEDULE[foundKey] : null;
  }

  function renderWeekSchedule() {
    const grid = document.getElementById("weekScheduleGrid");
    if (!grid) return;

    const selectedGroup = scheduleGroupSelect ? scheduleGroupSelect.value : "";
    const week = scheduleWeekSelect ? String(scheduleWeekSelect.value || "1") : "1";
    const groupData = findGroupScheduleRecord(selectedGroup);

    const groupReps = state.replacements.filter(
      (r) => normalizeGroupCode(r.group) === normalizeGroupCode(selectedGroup)
    );
    const badgeEl = document.getElementById("modalReplacementsBadge");
    if (badgeEl) badgeEl.textContent = String(groupReps.length);

    grid.style.gridTemplateColumns = "";
    grid.innerHTML = "";

    if (!groupData || !groupData.weeks) {
      grid.innerHTML = `<div style="grid-column:1/-1;padding:18px;text-align:center;color:var(--text-muted);font-size:13px;">Расписание для выбранной группы не найдено.</div>`;
      return;
    }

    const weekDaysData = groupData.weeks[week] || groupData.weeks["1"] || {};

    WEEK_DAYS_MAP.forEach((dayInfo) => {
      const dayLessons = Array.isArray(weekDaysData[dayInfo.code]) ? weekDaysData[dayInfo.code] : [];
      const card = document.createElement("article");
      card.className = "shot-day-card";

      let lessonsHtml = "";
      if (!dayLessons.length) {
        lessonsHtml = `<div class="shot-lesson"><div class="shot-lesson-meta">Занятий нет</div></div>`;
      } else {
        lessonsHtml = dayLessons
          .map((ls) => {
            const pairStr = String(ls.pair || "");
            const matchedRep = groupReps.find(
              (r) => pairStr && String(r.pair || "").toLowerCase().includes(pairStr.toLowerCase())
            );

            if (matchedRep) {
              return `
                <div class="shot-lesson is-rep">
                  <div class="shot-lesson-top"><span>${escapeHTML(ls.pair)}</span><span>ЗАМЕНА</span></div>
                  <div class="shot-lesson-subj">${escapeHTML(matchedRep.subject)}</div>
                  <div class="shot-lesson-meta">${escapeHTML(ls.teacher || "")}</div>
                  <div class="shot-rep-pill">По расписанию: ${escapeHTML(ls.subj)} (каб. ${escapeHTML(ls.room || "—")})</div>
                </div>
              `;
            }

            return `
              <div class="shot-lesson">
                <div class="shot-lesson-top"><span>${escapeHTML(ls.pair)}</span><span>каб. ${escapeHTML(ls.room || "—")}</span></div>
                <div class="shot-lesson-subj">${escapeHTML(ls.subj)}</div>
                <div class="shot-lesson-meta">${escapeHTML(ls.teacher || "")}</div>
              </div>
            `;
          })
          .join("");
      }

      card.innerHTML = `
        <div class="shot-day-head">
          <span class="shot-day-name">${escapeHTML(dayInfo.name)}</span>
          <span class="shot-day-date">${escapeHTML(dayInfo.date)}</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">${lessonsHtml}</div>
      `;
      grid.appendChild(card);
    });
  }

  if (scheduleCourseSelect) {
    scheduleCourseSelect.addEventListener("change", () => {
      populateScheduleGroups();
      renderWeekSchedule();
    });
  }
  if (scheduleGroupSelect) scheduleGroupSelect.addEventListener("change", renderWeekSchedule);
  if (scheduleWeekSelect) scheduleWeekSelect.addEventListener("change", renderWeekSchedule);

  function openScheduleModal(targetGroup) {
    closeSidebar();
    const desired = targetGroup || (state.user && state.user.group) || "";
    const rec = findGroupScheduleRecord(desired);
    const registeredCourse = String((rec && rec.course) || (state.user && state.user.course) || "all");
    if (scheduleCourseSelect) {
      const courseExists = Array.from(scheduleCourseSelect.options).some((o) => o.value === registeredCourse);
      scheduleCourseSelect.value = courseExists ? registeredCourse : (rec ? String(rec.course) : "all");
    }
    const canonicalGroup = ALL_GROUPS.find((g) => normalizeGroupCode(g.code) === normalizeGroupCode(desired));
    populateScheduleGroups(canonicalGroup ? canonicalGroup.code : "");
    renderReplacements();
    renderWeekSchedule();
    openModal("scheduleModal");
  }

  const navScheduleBtn = document.getElementById("navScheduleBtn");
  const bannerScheduleBtn = document.getElementById("bannerScheduleBtn");
  if (navScheduleBtn) navScheduleBtn.addEventListener("click", () => openScheduleModal());
  if (bannerScheduleBtn) bannerScheduleBtn.addEventListener("click", () => openScheduleModal());

  function renderNotes() {
    const list = document.getElementById("rightNotesList");
    const countEl = document.getElementById("rightNotesCount");
    if (!list) return;
    if (countEl) countEl.textContent = String(state.notes.length);

    list.innerHTML = "";
    state.notes.forEach((n) => {
      const card = document.createElement("div");
      card.className = "note-card";
      card.innerHTML = `
        <div class="note-card-top">
          <b>${escapeHTML(n.title || "Заметка")}</b>
          <button type="button" class="note-del-btn" aria-label="Удалить заметку">×</button>
        </div>
        <div>${escapeHTML(n.text)}</div>
      `;
      const delBtn = card.querySelector(".note-del-btn");
      if (delBtn) {
        delBtn.addEventListener("click", () => {
          state.notes = state.notes.filter((item) => item.id !== n.id);
          saveJSON(STORAGE_KEYS.NOTES, state.notes);
          renderNotes();
        });
      }
      list.appendChild(card);
    });
  }

  const rightNoteAddBtn = document.getElementById("rightNoteAddBtn");
  if (rightNoteAddBtn) {
    rightNoteAddBtn.addEventListener("click", () => {
      const titleInput = document.getElementById("rightNoteTitle");
      const textInput = document.getElementById("rightNoteText");
      const title = (titleInput ? titleInput.value : "").trim();
      const text = (textInput ? textInput.value : "").trim();
      if (!title && !text) {
        showToast("Введите тему или текст заметки");
        return;
      }
      state.notes.unshift({
        id: "note-" + Date.now(),
        title: title || "Заметка",
        text: text || title
      });
      saveJSON(STORAGE_KEYS.NOTES, state.notes);
      renderNotes();
      if (titleInput) titleInput.value = "";
      if (textInput) textInput.value = "";
      showToast("Заметка сохранена");
    });
  }

  const openFeedbackBtn = document.getElementById("openFeedbackBtn");
  const sendFeedbackBtn = document.getElementById("sendFeedbackBtn");

  if (openFeedbackBtn) {
    openFeedbackBtn.addEventListener("click", () => {
      closeSidebar();
      openModal("feedbackModal");
    });
  }

  if (sendFeedbackBtn) {
    sendFeedbackBtn.addEventListener("click", () => {
      const targetEl = document.getElementById("fbTarget");
      const msgEl = document.getElementById("fbMessage");
      const target = targetEl ? targetEl.value : "Администрация ЧПК";
      const msg = (msgEl ? msgEl.value : "").trim();
      if (!msg) {
        showToast("Напишите текст сообщения");
        return;
      }
      if (msgEl) msgEl.value = "";
      closeModal("feedbackModal");
      showToast(`Обращение отправлено: ${target}`);
    });
  }

  const siteSearchInput = document.getElementById("siteSearch");
  const searchClearBtn = document.getElementById("searchClear");
  const searchResultsEl = document.getElementById("searchResults");

  function runGlobalSearch() {
    if (!siteSearchInput || !searchResultsEl) return;
    const q = siteSearchInput.value.trim().toLowerCase();
    if (searchClearBtn) searchClearBtn.hidden = q.length === 0;
    if (!q) {
      searchResultsEl.hidden = true;
      return;
    }

    const matches = [];
    NEWS_CAROUSEL_ITEMS.forEach((n, idx) => {
      if (n.title.toLowerCase().includes(q) || n.desc.toLowerCase().includes(q)) {
        matches.push({ tag: "НОВОСТЬ", title: n.title, action: () => { stepNews(idx); window.location.hash = "#news"; } });
      }
    });

    state.events.forEach((ev) => {
      if (ev.title.toLowerCase().includes(q) || (ev.desc || "").toLowerCase().includes(q) || (ev.place || "").toLowerCase().includes(q)) {
        matches.push({ tag: "МЕРОПРИЯТИЕ", title: ev.title, action: () => openEventDetail(ev) });
      }
    });

    ALL_GROUPS.forEach((g) => {
      if (g.code.toLowerCase().includes(q)) {
        matches.push({ tag: "РАСПИСАНИЕ", title: `Группа ${g.code} (${g.course} курс)`, action: () => openScheduleModal(g.code) });
      }
    });

    searchResultsEl.innerHTML = "";
    if (!matches.length) {
      searchResultsEl.innerHTML = `<div style="padding:10px 12px;font-size:12.5px;color:var(--text-muted);">Ничего не найдено по запросу «${escapeHTML(q)}»</div>`;
      searchResultsEl.hidden = false;
      return;
    }

    matches.slice(0, 8).forEach((m) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "search-result-item";
      btn.innerHTML = `<small>${escapeHTML(m.tag)}</small><b>${escapeHTML(m.title)}</b>`;
      btn.addEventListener("click", () => {
        searchResultsEl.hidden = true;
        m.action();
      });
      searchResultsEl.appendChild(btn);
    });
    searchResultsEl.hidden = false;
  }

  let globalSearchTimer = null;
  if (siteSearchInput) {
    siteSearchInput.addEventListener("input", () => {
      clearTimeout(globalSearchTimer);
      globalSearchTimer = setTimeout(runGlobalSearch, 110);
    });
    siteSearchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        runGlobalSearch();
      }
    });
  }
  if (searchClearBtn && siteSearchInput && searchResultsEl) {
    searchClearBtn.addEventListener("click", () => {
      siteSearchInput.value = "";
      searchClearBtn.hidden = true;
      searchResultsEl.hidden = true;
      siteSearchInput.focus();
    });
  }

  document.addEventListener("click", (e) => {
    if (searchResultsEl && !e.target.closest("#searchWrap")) searchResultsEl.hidden = true;
    const popover = document.getElementById("profilePopover");
    if (popover && !popover.hidden && !e.target.closest("#profileMenuWrap")) popover.hidden = true;
  });

  // =========================================================================
  // 8. АВТОРИЗАЦИЯ И ПРОФИЛЬ — ТОЧНАЯ ЛОГИКА ПО СКРИНШОТАМ
  // =========================================================================
  const profileBtn = document.getElementById("profileBtn");
  const profilePopover = document.getElementById("profilePopover");
  const gpLoginBtn = document.getElementById("gpLoginBtn");
  const gpEditProfileBtn = document.getElementById("gpEditProfileBtn");
  const gpLogoutBtn = document.getElementById("gpLogoutBtn");

  const gAuthTitle = document.getElementById("gAuthTitle");
  const gAuthSubtitle = document.getElementById("gAuthSubtitle");
  const gUserChip = document.getElementById("gUserChip");
  const gChipAvatar = document.getElementById("gChipAvatar");
  const gChipEmail = document.getElementById("gChipEmail");
  const gProgressBar = document.getElementById("gProgressBar");

  const gLoginStep1 = document.getElementById("gLoginStep1");
  const gLoginStep2 = document.getElementById("gLoginStep2");
  const gRegStep1 = document.getElementById("gRegStep1");
  const gRegStep2 = document.getElementById("gRegStep2");
  const gEditStep = document.getElementById("gEditStep");

  const gLoginEmail = document.getElementById("gLoginEmail");
  const gLoginEmailErr = document.getElementById("gLoginEmailErr");
  const gLoginPassword = document.getElementById("gLoginPassword");
  const gLoginPassErr = document.getElementById("gLoginPassErr");
  const gShowLoginPass = document.getElementById("gShowLoginPass");
  const gToggleLoginPassEye = document.getElementById("gToggleLoginPassEye");

  const gRegName = document.getElementById("gRegName");
  const gRegCourse = document.getElementById("gRegCourse");
  const gRegGroup = document.getElementById("gRegGroup");
  const gRegStudentCard = document.getElementById("gRegStudentCard");
  const gRegStudentCardName = document.getElementById("gRegStudentCardName");
  const gRegStudentCardPreviewWrap = document.getElementById("gRegStudentCardPreviewWrap");
  const gRegStudentCardPreview = document.getElementById("gRegStudentCardPreview");
  const gRegStep1Err = document.getElementById("gRegStep1Err");

  const gRegContact = document.getElementById("gRegContact");
  const gRegPassword = document.getElementById("gRegPassword");
  const gShowRegPass = document.getElementById("gShowRegPass");
  const gRegStep2Err = document.getElementById("gRegStep2Err");

  const gProfileAvatarPreview = document.getElementById("gProfileAvatarPreview");
  const gProfileAvatarFile = document.getElementById("gProfileAvatarFile");
  const gProfileAvatarReset = document.getElementById("gProfileAvatarReset");
  const gAvatarPresets = document.getElementById("gAvatarPresets");
  const gEditLockedCourseGroup = document.getElementById("gEditLockedCourseGroup");
  const gEditLockedCardStatus = document.getElementById("gEditLockedCardStatus");
  const gEditEmail = document.getElementById("gEditEmail");
  const gEditPhone = document.getElementById("gEditPhone");
  const gEditPassword = document.getElementById("gEditPassword");
  const gEditErr = document.getElementById("gEditErr");

  let pendingLoginAccount = null;
  let pendingRegDraft = null;
  let draftAvatarValue = "";
  let draftStudentCardDataUrl = "";
  let draftStudentCardFileName = "";

  function getUserInitial(user) {
    const src = (user && (user.name || user.email)) || "С";
    return String(src).trim().charAt(0).toUpperCase() || "С";
  }

  function paintAvatarContainer(el, userOrAvatar, fallbackName) {
    if (!el) return;
    const avatarVal = typeof userOrAvatar === "string"
      ? userOrAvatar
      : (userOrAvatar && userOrAvatar.avatar) || "";
    const initial = getUserInitial(
      typeof userOrAvatar === "string" ? { name: fallbackName || "С" } : userOrAvatar
    );

    if (avatarVal && /^data:image\//i.test(avatarVal)) {
      el.innerHTML = `<img src="${escapeHTML(avatarVal)}" alt="Аватар" />`;
    } else if (avatarVal) {
      el.textContent = avatarVal;
    } else {
      el.textContent = initial;
    }
  }

  function populateRegGroupsByCourse(courseVal, selectedGroup) {
    if (!gRegGroup) return;
    gRegGroup.innerHTML = "";
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.disabled = true;
    placeholder.selected = !selectedGroup;
    placeholder.textContent = "Выберите группу";
    gRegGroup.appendChild(placeholder);

    const matched = ALL_GROUPS.filter((g) => !courseVal || String(g.course) === String(courseVal));
    const list = matched.length ? matched : ALL_GROUPS;
    list.forEach((g) => {
      const opt = document.createElement("option");
      opt.value = g.code;
      opt.textContent = `${g.code} (${g.course} курс)`;
      if (selectedGroup && normalizeGroupCode(selectedGroup) === normalizeGroupCode(g.code)) {
        opt.selected = true;
        placeholder.selected = false;
      }
      gRegGroup.appendChild(opt);
    });
  }

  if (gRegCourse) {
    gRegCourse.addEventListener("change", () => {
      populateRegGroupsByCourse(gRegCourse.value, "");
    });
  }
  populateRegGroupsByCourse("", "");

  function renderUserUI() {
    const user = state.user;
    const topAvatar = document.getElementById("topAvatar");
    const profileName = document.getElementById("profileName");
    const profileGroup = document.getElementById("profileGroup");
    const gpEmail = document.getElementById("gpEmail");
    const gpAvatarLarge = document.getElementById("gpAvatarLarge");
    const gpGreeting = document.getElementById("gpGreeting");
    const gpGroupBadge = document.getElementById("gpGroupBadge");
    const gpCardNumber = document.getElementById("gpCardNumber");

    if (user) {
      const displayName = user.name || "Студент ЧПК";
      const groupText = user.group ? `${user.course || ""} курс · ${user.group}`.trim() : "Студент ЧПК";
      paintAvatarContainer(topAvatar, user);
      paintAvatarContainer(gpAvatarLarge, user);
      if (profileName) profileName.textContent = displayName;
      if (profileGroup) profileGroup.textContent = groupText;
      if (gpEmail) gpEmail.textContent = user.email || user.phone || "Профиль студента ЧПК";
      if (gpGreeting) gpGreeting.textContent = `Здравствуйте, ${displayName}!`;
      if (gpGroupBadge) gpGroupBadge.textContent = groupText;
      if (gpCardNumber) gpCardNumber.textContent = `№ ${user.cardNumber || "2026-CHPK-0148"} · Подтверждён`;
      if (gpLoginBtn) gpLoginBtn.hidden = true;
      if (gpEditProfileBtn) gpEditProfileBtn.hidden = false;
      if (gpLogoutBtn) gpLogoutBtn.hidden = false;
    } else {
      paintAvatarContainer(topAvatar, "", "С");
      paintAvatarContainer(gpAvatarLarge, "", "С");
      if (profileName) profileName.textContent = "Студент ЧПК";
      if (profileGroup) profileGroup.textContent = "Личный кабинет";
      if (gpEmail) gpEmail.textContent = "Гостевой режим · chpk.rchuv.ru";
      if (gpGreeting) gpGreeting.textContent = "Здравствуйте, Студент!";
      if (gpGroupBadge) gpGroupBadge.textContent = "Группа не выбрана";
      if (gpCardNumber) gpCardNumber.textContent = "№ 2026-CHPK-0148 · Гость";
      if (gpLoginBtn) gpLoginBtn.hidden = false;
      if (gpEditProfileBtn) gpEditProfileBtn.hidden = true;
      if (gpLogoutBtn) gpLogoutBtn.hidden = true;
    }
  }

  function hideAllAuthSteps() {
    [gLoginStep1, gLoginStep2, gRegStep1, gRegStep2, gEditStep].forEach((step) => {
      if (step) step.hidden = true;
    });
    [gLoginEmailErr, gLoginPassErr, gRegStep1Err, gRegStep2Err, gEditErr].forEach((err) => {
      if (err) {
        err.hidden = true;
        err.textContent = "";
      }
    });
  }

  function setLoginPassVisibility(show) {
    if (gLoginPassword) gLoginPassword.type = show ? "text" : "password";
    if (gShowLoginPass) gShowLoginPass.checked = Boolean(show);
    if (gToggleLoginPassEye) gToggleLoginPassEye.textContent = show ? "🙈" : "👁";
  }

  function showAuthScreen(screenName) {
    hideAllAuthSteps();
    if (gProgressBar) gProgressBar.hidden = true;
    if (gUserChip) gUserChip.hidden = true;

    if (screenName === "login1") {
      if (gAuthTitle) gAuthTitle.textContent = "Вход";
      if (gAuthSubtitle) gAuthSubtitle.textContent = "Используйте профиль студента ЧПК";
      if (gLoginStep1) gLoginStep1.hidden = false;
      setTimeout(() => gLoginEmail && gLoginEmail.focus(), 40);
    } else if (screenName === "login2") {
      const acc = pendingLoginAccount || {};
      const firstName = (acc.name || "Студент").trim().split(/\s+/)[0] || "Студент";
      if (gAuthTitle) gAuthTitle.textContent = "Добро пожаловать";
      if (gAuthSubtitle) gAuthSubtitle.textContent = `Привет, ${firstName}! Введите пароль для входа`;
      if (gUserChip) {
        gUserChip.hidden = false;
        paintAvatarContainer(gChipAvatar, acc, acc.name);
        if (gChipEmail) gChipEmail.textContent = acc.email || acc.phone || "student@chpk.rchuv.ru";
      }
      if (gLoginPassword) gLoginPassword.value = "";
      setLoginPassVisibility(false);
      if (gLoginStep2) gLoginStep2.hidden = false;
      setTimeout(() => gLoginPassword && gLoginPassword.focus(), 40);
    } else if (screenName === "reg1") {
      if (gAuthTitle) gAuthTitle.textContent = "Создание аккаунта";
      if (gAuthSubtitle) gAuthSubtitle.textContent = "Шаг 1 из 2 · Данные студента ЧПК";
      if (gProgressBar) {
        gProgressBar.hidden = false;
        gProgressBar.style.width = "50%";
      }
      populateRegGroupsByCourse(gRegCourse ? gRegCourse.value : "", gRegGroup ? gRegGroup.value : "");
      if (gRegStep1) gRegStep1.hidden = false;
      setTimeout(() => gRegName && gRegName.focus(), 40);
    } else if (screenName === "reg2") {
      if (gAuthTitle) gAuthTitle.textContent = "Создание аккаунта";
      if (gAuthSubtitle) gAuthSubtitle.textContent = "Шаг 2 из 2 · Почта или телефон и пароль";
      if (gProgressBar) {
        gProgressBar.hidden = false;
        gProgressBar.style.width = "100%";
      }
      if (gRegStep2) gRegStep2.hidden = false;
      setTimeout(() => gRegContact && gRegContact.focus(), 40);
    } else if (screenName === "edit") {
      const u = state.user || {};
      if (gAuthTitle) gAuthTitle.textContent = "Профиль студента";
      if (gAuthSubtitle) gAuthSubtitle.textContent = u.name || "Личный кабинет ЧПК";
      draftAvatarValue = u.avatar || "";
      paintAvatarContainer(gProfileAvatarPreview, draftAvatarValue, u.name);
      document.querySelectorAll("#gAvatarPresets button").forEach((btn) => {
        btn.classList.toggle("active", Boolean(draftAvatarValue) && btn.dataset.avatar === draftAvatarValue);
      });
      if (gEditLockedCourseGroup) {
        gEditLockedCourseGroup.textContent = `${u.course || "—"} курс · ${u.group || "—"}`;
      }
      if (gEditLockedCardStatus) {
        gEditLockedCardStatus.textContent = u.cardFileName ? `Подтверждён (${u.cardFileName})` : "Подтверждён";
      }
      if (gEditEmail) gEditEmail.value = u.email || "";
      if (gEditPhone) gEditPhone.value = u.phone || "";
      if (gEditPassword) gEditPassword.value = "";
      if (gEditStep) gEditStep.hidden = false;
    }
  }

  function openAuthModal(initialScreen) {
    if (!profileModal) return;
    profileModal.hidden = false;
    profileModal.setAttribute("aria-hidden", "false");
    syncBodyScrollLock();

    if (initialScreen) {
      showAuthScreen(initialScreen);
    } else if (state.user) {
      showAuthScreen("edit");
    } else {
      showAuthScreen("login1");
    }
  }

  function closeAuthModal() {
    if (!profileModal) return;
    profileModal.hidden = true;
    profileModal.setAttribute("aria-hidden", "true");
    syncBodyScrollLock();
  }

  if (profileBtn && profilePopover) {
    profileBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = profilePopover.hidden;
      profilePopover.hidden = !willOpen;
      profileBtn.setAttribute("aria-expanded", String(willOpen));
    });
  }

  if (gpLoginBtn) {
    gpLoginBtn.addEventListener("click", () => {
      if (profilePopover) profilePopover.hidden = true;
      openAuthModal("login1");
    });
  }

  if (gpEditProfileBtn) {
    gpEditProfileBtn.addEventListener("click", () => {
      if (profilePopover) profilePopover.hidden = true;
      openAuthModal("edit");
    });
  }

  function logoutUser() {
    state.user = null;
    safeStorageRemove(STORAGE_KEYS.USER);
    safeStorageRemove(LEGACY_KEYS.USER);
    if (profilePopover) profilePopover.hidden = true;
    closeAuthModal();
    renderUserUI();
    showToast("Вы вышли из профиля");
  }

  if (gpLogoutBtn) gpLogoutBtn.addEventListener("click", logoutUser);
  const gModalLogoutBtn = document.getElementById("gModalLogoutBtn");
  if (gModalLogoutBtn) gModalLogoutBtn.addEventListener("click", logoutUser);

  document.querySelectorAll("#profileModal [data-close]").forEach((el) => {
    el.addEventListener("click", closeAuthModal);
  });

  if (gUserChip) {
    gUserChip.addEventListener("click", () => showAuthScreen("login1"));
  }

  if (gForgotEmailBtn) {
    gForgotEmailBtn.addEventListener("click", () => {
      if (state.accounts.length) {
        const sample = state.accounts[0];
        const hint = sample.email || sample.phone || "";
        if (hint && gLoginEmail) gLoginEmail.value = hint;
        showToast(hint ? `Подставлен сохранённый контакт: ${hint}` : "Введите ваш e-mail или телефон");
      } else {
        showToast("Введите ваш e-mail или телефон или создайте аккаунт");
      }
    });
  }

  if (gGoToRegisterBtn) {
    gGoToRegisterBtn.addEventListener("click", () => showAuthScreen("reg1"));
  }

  const gGoToLoginBtn = document.getElementById("gGoToLoginBtn");
  if (gGoToLoginBtn) {
    gGoToLoginBtn.addEventListener("click", () => showAuthScreen("login1"));
  }

  const gBackToEmailBtn = document.getElementById("gBackToEmailBtn");
  if (gBackToEmailBtn) {
    gBackToEmailBtn.addEventListener("click", () => showAuthScreen("login1"));
  }

  const gRegBackBtn = document.getElementById("gRegBackBtn");
  if (gRegBackBtn) {
    gRegBackBtn.addEventListener("click", () => showAuthScreen("reg1"));
  }

  if (gShowLoginPass) {
    gShowLoginPass.addEventListener("change", () => setLoginPassVisibility(gShowLoginPass.checked));
  }
  if (gToggleLoginPassEye) {
    gToggleLoginPassEye.addEventListener("click", () => {
      const nextShow = gLoginPassword ? gLoginPassword.type === "password" : true;
      setLoginPassVisibility(nextShow);
    });
  }

  if (gShowRegPass && gRegPassword) {
    gShowRegPass.addEventListener("change", () => {
      gRegPassword.type = gShowRegPass.checked ? "text" : "password";
    });
  }

  if (gLoginStep1) {
    gLoginStep1.addEventListener("submit", (e) => {
      e.preventDefault();
      const rawVal = (gLoginEmail ? gLoginEmail.value : "").trim();
      if (!rawVal) {
        if (gLoginEmailErr) {
          gLoginEmailErr.textContent = "Введите адрес электронной почты или номер телефона.";
          gLoginEmailErr.hidden = false;
        }
        return;
      }

      const lower = rawVal.toLowerCase();
      const normPhone = rawVal.replace(/[^\d+]/g, "");
      const found = state.accounts.find(
        (acc) =>
          (acc.email && acc.email.toLowerCase() === lower) ||
          (acc.phone && acc.phone.replace(/[^\d+]/g, "") === normPhone && normPhone.length >= 10)
      );

      if (found) {
        pendingLoginAccount = found;
      } else {
        pendingLoginAccount = {
          name: "Студент ЧПК",
          email: isValidEmail(rawVal) ? rawVal : "",
          phone: !isValidEmail(rawVal) ? rawVal : "",
          password: "",
          course: "1",
          group: "ИСП-21",
          cardNumber: "2026-CHPK-0148",
          cardFileName: "",
          avatar: ""
        };
      }

      showAuthScreen("login2");
    });
  }

  if (gLoginStep2) {
    gLoginStep2.addEventListener("submit", (e) => {
      e.preventDefault();
      const pass = gLoginPassword ? gLoginPassword.value : "";
      if (!pass || pass.length < 4) {
        if (gLoginPassErr) {
          gLoginPassErr.textContent = "Введите пароль (не менее 4 символов).";
          gLoginPassErr.hidden = false;
        }
        return;
      }

      const acc = pendingLoginAccount || {
        name: "Студент ЧПК",
        email: gLoginEmail ? gLoginEmail.value.trim() : "",
        phone: "",
        course: "1",
        group: "ИСП-21",
        cardNumber: "2026-CHPK-0148",
        cardFileName: "",
        avatar: ""
      };

      if (acc.password && acc.password !== pass) {
        if (gLoginPassErr) {
          gLoginPassErr.textContent = "Неверный пароль для этого аккаунта.";
          gLoginPassErr.hidden = false;
        }
        return;
      }

      const activeUser = {
        name: acc.name || "Студент ЧПК",
        email: acc.email || "",
        phone: acc.phone || "",
        course: String(acc.course || "1"),
        group: acc.group || "ИСП-21",
        cardNumber: acc.cardNumber || "2026-CHPK-0148",
        cardFileName: acc.cardFileName || "",
        avatar: acc.avatar || ""
      };

      state.user = activeUser;
      saveJSON(STORAGE_KEYS.USER, activeUser);
      saveJSON(LEGACY_KEYS.USER, activeUser);

      if (!state.accounts.some((a) => (a.email && a.email === activeUser.email) || (a.phone && a.phone === activeUser.phone))) {
        state.accounts.unshift({ ...activeUser, password: pass });
        saveJSON(STORAGE_KEYS.ACCOUNTS, state.accounts);
        saveJSON(LEGACY_KEYS.ACCOUNTS, state.accounts);
      }

      renderUserUI();
      closeAuthModal();
      showToast(`Добро пожаловать, ${activeUser.name}!`);
    });
  }

  if (gRegStudentCard) {
    gRegStudentCard.addEventListener("change", () => {
      const file = gRegStudentCard.files && gRegStudentCard.files[0];
      if (!file) return;
      draftStudentCardFileName = file.name;
      if (gRegStudentCardName) gRegStudentCardName.textContent = file.name;
      const reader = new FileReader();
      reader.onload = () => {
        draftStudentCardDataUrl = typeof reader.result === "string" ? reader.result : "";
        if (gRegStudentCardPreview && gRegStudentCardPreviewWrap && draftStudentCardDataUrl) {
          gRegStudentCardPreview.src = draftStudentCardDataUrl;
          gRegStudentCardPreviewWrap.hidden = false;
        }
      };
      reader.readAsDataURL(file);
    });
  }

  if (gRegStep1) {
    gRegStep1.addEventListener("submit", (e) => {
      e.preventDefault();
      const fullName = (gRegName ? gRegName.value : "").trim();
      const course = gRegCourse ? gRegCourse.value : "";
      const group = gRegGroup ? gRegGroup.value : "";

      if (fullName.length < 2) {
        if (gRegStep1Err) {
          gRegStep1Err.textContent = "Укажите фамилию и имя студента.";
          gRegStep1Err.hidden = false;
        }
        return;
      }
      if (!course || !group) {
        if (gRegStep1Err) {
          gRegStep1Err.textContent = "Выберите курс и учебную группу.";
          gRegStep1Err.hidden = false;
        }
        return;
      }
      if (!draftStudentCardDataUrl && !draftStudentCardFileName) {
        if (gRegStep1Err) {
          gRegStep1Err.textContent = "Прикрепите фото студенческого билета.";
          gRegStep1Err.hidden = false;
        }
        return;
      }

      pendingRegDraft = {
        name: fullName,
        course,
        group,
        cardFileName: draftStudentCardFileName || "studbilet.jpg",
        cardDataUrl: draftStudentCardDataUrl
      };
      showAuthScreen("reg2");
    });
  }

  if (gRegStep2) {
    gRegStep2.addEventListener("submit", (e) => {
      e.preventDefault();
      const contact = (gRegContact ? gRegContact.value : "").trim();
      const password = gRegPassword ? gRegPassword.value : "";

      const emailValid = isValidEmail(contact);
      const phoneValid = isValidPhone(contact);
      if (!emailValid && !phoneValid) {
        if (gRegStep2Err) {
          gRegStep2Err.textContent = "Введите корректный e-mail или номер телефона.";
          gRegStep2Err.hidden = false;
        }
        return;
      }
      if (!password || password.length < 6) {
        if (gRegStep2Err) {
          gRegStep2Err.textContent = "Придумайте пароль не короче 6 символов.";
          gRegStep2Err.hidden = false;
        }
        return;
      }

      const draft = pendingRegDraft || {
        name: "Студент ЧПК",
        course: "1",
        group: "ИСП-21",
        cardFileName: "",
        cardDataUrl: ""
      };

      const newUser = {
        name: draft.name,
        email: emailValid ? contact : "",
        phone: phoneValid ? contact : "",
        course: String(draft.course),
        group: draft.group,
        cardNumber: "2026-CHPK-" + String(Math.floor(1000 + Math.random() * 9000)),
        cardFileName: draft.cardFileName || "",
        avatar: ""
      };

      state.user = newUser;
      state.accounts.unshift({ ...newUser, password });
      saveJSON(STORAGE_KEYS.USER, newUser);
      saveJSON(LEGACY_KEYS.USER, newUser);
      saveJSON(STORAGE_KEYS.ACCOUNTS, state.accounts);
      saveJSON(LEGACY_KEYS.ACCOUNTS, state.accounts);

      renderUserUI();
      closeAuthModal();
      showToast(`Аккаунт студента ${newUser.name} создан!`);
    });
  }

  if (gProfileAvatarFile) {
    gProfileAvatarFile.addEventListener("change", () => {
      const file = gProfileAvatarFile.files && gProfileAvatarFile.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        draftAvatarValue = typeof reader.result === "string" ? reader.result : "";
        paintAvatarContainer(gProfileAvatarPreview, draftAvatarValue, state.user && state.user.name);
        document.querySelectorAll("#gAvatarPresets button").forEach((b) => b.classList.remove("active"));
      };
      reader.readAsDataURL(file);
    });
  }

  if (gProfileAvatarReset) {
    gProfileAvatarReset.addEventListener("click", () => {
      draftAvatarValue = "";
      paintAvatarContainer(gProfileAvatarPreview, "", state.user && state.user.name);
      document.querySelectorAll("#gAvatarPresets button").forEach((b) => b.classList.remove("active"));
    });
  }

  if (gAvatarPresets) {
    gAvatarPresets.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        draftAvatarValue = btn.dataset.avatar || "";
        paintAvatarContainer(gProfileAvatarPreview, draftAvatarValue, state.user && state.user.name);
        gAvatarPresets.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === btn));
      });
    });
  }

  document.querySelectorAll("#gEditStep [data-focus-field]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const fieldId = btn.getAttribute("data-focus-field");
      const target = fieldId ? document.getElementById(fieldId) : null;
      if (target) target.focus();
    });
  });

  if (gEditStep) {
    gEditStep.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!state.user) return;

      const nextEmail = (gEditEmail ? gEditEmail.value : "").trim();
      const nextPhone = (gEditPhone ? gEditPhone.value : "").trim();
      const nextPass = gEditPassword ? gEditPassword.value : "";

      if (nextEmail && !isValidEmail(nextEmail)) {
        if (gEditErr) {
          gEditErr.textContent = "Введите корректный адрес электронной почты.";
          gEditErr.hidden = false;
        }
        return;
      }
      if (nextPhone && !isValidPhone(nextPhone)) {
        if (gEditErr) {
          gEditErr.textContent = "Введите корректный номер телефона.";
          gEditErr.hidden = false;
        }
        return;
      }
      if (nextPass && nextPass.length < 6) {
        if (gEditErr) {
          gEditErr.textContent = "Новый пароль должен содержать не менее 6 символов.";
          gEditErr.hidden = false;
        }
        return;
      }

      state.user = {
        ...state.user,
        email: nextEmail,
        phone: nextPhone,
        avatar: draftAvatarValue
      };

      saveJSON(STORAGE_KEYS.USER, state.user);
      saveJSON(LEGACY_KEYS.USER, state.user);

      state.accounts = state.accounts.map((acc) => {
        const same =
          (state.user.email && acc.email === state.user.email) ||
          (acc.name === state.user.name && acc.group === state.user.group);
        if (!same) return acc;
        return {
          ...acc,
          email: state.user.email,
          phone: state.user.phone,
          avatar: state.user.avatar,
          password: nextPass || acc.password
        };
      });
      saveJSON(STORAGE_KEYS.ACCOUNTS, state.accounts);
      saveJSON(LEGACY_KEYS.ACCOUNTS, state.accounts);

      renderUserUI();
      closeAuthModal();
      showToast("Изменения профиля сохранены");
    });
  }

  // =========================================================================
  // 9. КАЛЬКУЛЯТОР СТИПЕНДИИ
  // =========================================================================
  const navStipendBtn = document.getElementById("navStipendBtn");
  const stipendFundingSelect = document.getElementById("stipendFundingSelect");
  const stipendCourseSelect = document.getElementById("stipendCourseSelect");
  const stipendGradeSelect = document.getElementById("stipendGradeSelect");
  const stipendSocialCheck = document.getElementById("stipendSocialCheck");
  const stipendHeadCheck = document.getElementById("stipendHeadCheck");
  const stipendActiveCheck = document.getElementById("stipendActiveCheck");
  const stipendGovernorCheck = document.getElementById("stipendGovernorCheck");
  const stipendSocialRate = document.getElementById("stipendSocialRate");
  const stipendHeadRate = document.getElementById("stipendHeadRate");
  const stipendActiveRate = document.getElementById("stipendActiveRate");
  const stipendGovernorRate = document.getElementById("stipendGovernorRate");
  const stipendBaseRate = document.getElementById("stipendBaseRate");
  const stipendMonthsCount = document.getElementById("stipendMonthsCount");
  const stipendResetRatesBtn = document.getElementById("stipendResetRatesBtn");
  const stipendCopySummaryBtn = document.getElementById("stipendCopySummaryBtn");
  const stipendToNoteBtn = document.getElementById("stipendToNoteBtn");

  function numVal(el, fallback) {
    const v = Number(el && el.value);
    return Number.isFinite(v) && v >= 0 ? v : fallback;
  }

  function formatRub(n) {
    return Math.round(Number(n) || 0).toLocaleString("ru-RU") + " ₽";
  }

  function calculateStipend() {
    const funding = stipendFundingSelect ? stipendFundingSelect.value : "budget";
    const gradeMode = stipendGradeSelect ? stipendGradeSelect.value : "good_excel";
    const baseRate = numVal(stipendBaseRate, 850);
    const months = Math.max(1, Math.min(12, numVal(stipendMonthsCount, 6)));

    let academicAmount = 0;
    let academicLabel = "Академическая стипендия";
    if (funding === "budget") {
      if (gradeMode === "good_only") { academicAmount = baseRate; academicLabel = "Академическая («хорошо»)"; }
      else if (gradeMode === "good_excel") { academicAmount = Math.round(baseRate * 1.25); academicLabel = "Академическая («хорошо» и «отлично»)"; }
      else if (gradeMode === "excel_only") { academicAmount = Math.round(baseRate * 1.5); academicLabel = "Академическая (повышенная за «отлично»)"; }
      else { academicAmount = 0; academicLabel = "Академическая стипендия (не начисляется)"; }
    } else {
      academicLabel = "Коммерческая основа (базовая академическая не назначается)";
    }

    const lines = [{ label: academicLabel, amount: academicAmount }];

    if (stipendSocialCheck && stipendSocialCheck.checked) {
      lines.push({ label: "Государственная социальная", amount: numVal(stipendSocialRate, 1200) });
    }
    if (stipendHeadCheck && stipendHeadCheck.checked) {
      lines.push({ label: "Надбавка старосте группы", amount: numVal(stipendHeadRate, 500) });
    }
    if (stipendActiveCheck && stipendActiveCheck.checked) {
      lines.push({ label: "Активность (спорт / волонтёрство / наука)", amount: numVal(stipendActiveRate, 800) });
    }
    if (stipendGovernorCheck && stipendGovernorCheck.checked) {
      lines.push({ label: "Специальная стипендия / грант", amount: numVal(stipendGovernorRate, 2500) });
    }

    const monthlyTotal = lines.reduce((sum, item) => sum + item.amount, 0);
    const semesterTotal = monthlyTotal * months;

    const totalMonthlyEl = document.getElementById("stipendTotalMonthly");
    const totalSemesterEl = document.getElementById("stipendTotalSemester");
    const breakdownEl = document.getElementById("stipendBreakdownList");

    if (totalMonthlyEl) totalMonthlyEl.textContent = `${formatRub(monthlyTotal)} / мес.`;
    if (totalSemesterEl) totalSemesterEl.textContent = `За семестр (${months} мес.): ${formatRub(semesterTotal)}`;

    if (breakdownEl) {
      breakdownEl.innerHTML = lines
        .map(
          (l) =>
            `<div class="stipend-line"><span>${escapeHTML(l.label)}</span><b>${formatRub(l.amount)}</b></div>`
        )
        .join("");
    }

    return { monthlyTotal, semesterTotal, months, lines };
  }

  [
    stipendFundingSelect, stipendCourseSelect, stipendGradeSelect,
    stipendSocialCheck, stipendHeadCheck, stipendActiveCheck, stipendGovernorCheck,
    stipendSocialRate, stipendHeadRate, stipendActiveRate, stipendGovernorRate,
    stipendBaseRate, stipendMonthsCount
  ].forEach((el) => {
    if (!el) return;
    el.addEventListener("input", calculateStipend);
    el.addEventListener("change", calculateStipend);
  });

  if (stipendResetRatesBtn) {
    stipendResetRatesBtn.addEventListener("click", () => {
      if (stipendFundingSelect) stipendFundingSelect.value = "budget";
      if (stipendCourseSelect) stipendCourseSelect.value = "1";
      if (stipendGradeSelect) stipendGradeSelect.value = "good_excel";
      if (stipendSocialCheck) stipendSocialCheck.checked = false;
      if (stipendHeadCheck) stipendHeadCheck.checked = false;
      if (stipendActiveCheck) stipendActiveCheck.checked = false;
      if (stipendGovernorCheck) stipendGovernorCheck.checked = false;
      if (stipendSocialRate) stipendSocialRate.value = "1200";
      if (stipendHeadRate) stipendHeadRate.value = "500";
      if (stipendActiveRate) stipendActiveRate.value = "800";
      if (stipendGovernorRate) stipendGovernorRate.value = "2500";
      if (stipendBaseRate) stipendBaseRate.value = "850";
      if (stipendMonthsCount) stipendMonthsCount.value = "6";
      calculateStipend();
      showToast("Ставки сброшены к значениям по умолчанию");
    });
  }

  if (stipendCopySummaryBtn) {
    stipendCopySummaryBtn.addEventListener("click", () => {
      const calc = calculateStipend();
      const text = `Предварительная стипендия ЧПК: ${formatRub(calc.monthlyTotal)} / мес. (${formatRub(calc.semesterTotal)} за ${calc.months} мес.)`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(() => {});
      }
      showToast("Расчёт стипендии скопирован");
    });
  }

  if (stipendToNoteBtn) {
    stipendToNoteBtn.addEventListener("click", () => {
      const calc = calculateStipend();
      state.notes.unshift({
        id: "note-" + Date.now(),
        title: "Стипендия (расчёт)",
        text: `${formatRub(calc.monthlyTotal)}/мес. · ${formatRub(calc.semesterTotal)} за ${calc.months} мес.`
      });
      saveJSON(STORAGE_KEYS.NOTES, state.notes);
      renderNotes();
      showToast("Расчёт добавлен в «Мои заметки»");
    });
  }

  if (navStipendBtn) {
    navStipendBtn.addEventListener("click", () => {
      closeSidebar();
      if (state.user && state.user.course && stipendCourseSelect) {
        const c = String(state.user.course);
        if (Array.from(stipendCourseSelect.options).some((o) => o.value === c)) {
          stipendCourseSelect.value = c;
        }
      }
      calculateStipend();
      openModal("stipendModal");
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (profileModal && !profileModal.hidden) {
        closeAuthModal();
        return;
      }
      const openModals = Array.from(document.querySelectorAll(".modal:not([hidden])"));
      if (openModals.length) {
        closeModal(openModals[openModals.length - 1].id);
        return;
      }
      if (sidebar && sidebar.classList.contains("open")) closeSidebar();
    }
  });

  applyTheme(state.theme);
  renderUserUI();
  renderNews();
  renderNotices();
  renderEvents();
  renderFavoritesWidget();
  renderActivities();
  renderBellSchedule();
  renderQuests();
  renderCalendar();
  renderReplacements();
  renderNotes();
  calculateStipend();
})();
