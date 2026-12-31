/* GSRP Rules Finder — Static Web Portal (GitHub Pages ready) */
(() => {
  "use strict";

  const MANIFEST_URL =
    "https://raw.githubusercontent.com/Yuhimuro/gsrp-rules-finder-updates/main/update_manifest.json";
  const RELEASE_URL =
    "https://github.com/Yuhimuro/gsrp-rules-finder-updates/releases/latest";

  const STORAGE_KEY = "gsrp_web_state_v1";
  const UI_PREFS_KEY = "gsrp_ui_prefs_v1";
  const ACCOUNTS_KEY = "gsrp_web_accounts_v1";
  const SESSION_KEY = "gsrp_web_session_v1";
  const APPLICATIONS_KEY = "gsrp_web_applications_v1";
  const ADMIN_KEY = "gsrp_web_admin_v1";
  const ADMIN_SESSION_KEY = "gsrp_web_admin_session_v1";

  const FACTIONS = [
    {
      id: "civilian",
      name: "Гражданский",
      short: "Гражданский",
      icon: "👤",
      color: "#eab308",
      ranks: [],
      docs: [],
      homeCards: [
        { ic: "📜", title: "Общие правила", desc: "Базовые правила сервера и наказания.", doc: "Общие правила" },
        { ic: "⚖", title: "Уголовный Кодекс", desc: "Статьи, преступления и сроки наказаний.", doc: "Уголовный Кодекс" },
        { ic: "🖥", title: "ИИ-чат в приложении", desc: "Доступен в десктопной версии GSRP для ПК.", action: "desktop" },
        { ic: "📝", title: "Тесты", desc: "Проверь знание уставов, УК и RP-терминов.", view: "quiz" },
        { ic: "🔍", title: "Умный поиск", desc: "Аббревиатуры ук, ак, пк, сленг дм, рдм и голос.", view: "search" },
        { ic: "🛡", title: "Привязать фракцию", desc: "Войди или зарегистрируйся, чтобы открыть раздел своей фракции.", action: "auth" },
      ],
    },
    {
      id: "police",
      name: "Полиция PPD",
      short: "Полиция",
      icon: "🚓",
      color: "#3b82f6",
      ranks: ["Кадет", "Офицер", "Старший офицер", "Детектив", "Сержант", "Лейтенант", "Капитан", "Заместитель Шефа", "Шеф полиции"],
      docs: ["Устав Полиции/SWAT", "Правила Полиции", "Процессуальный Кодекс", "Дорожный Кодекс", "Закон \"Об обороте вооружения\"", "Полиция"],
      homeCards: [
        { ic: "📘", title: "Устав Полиции/SWAT", desc: "Права, обязанности и субординация сотрудников.", doc: "Устав Полиции/SWAT" },
        { ic: "🚓", title: "Правила Полиции", desc: "Патрулирование, задержания и регламент PPD.", doc: "Правила Полиции" },
        { ic: "⚖", title: "Процессуальный Кодекс", desc: "Задержание, обыск, права и порядок ареста.", doc: "Процессуальный Кодекс" },
        { ic: "📕", title: "Уголовный Кодекс", desc: "Статьи и сроки лишения свободы.", doc: "Уголовный Кодекс" },
        { ic: "📝", title: "Тесты PPD", desc: "Проверь знание устава, ПК и УК.", view: "quiz" },
        { ic: "🔍", title: "Умный поиск", desc: "Аббревиатуры ук, пк, дк, сленг и голос.", view: "search" },
      ],
    },
    {
      id: "swat",
      name: "SWAT",
      short: "SWAT",
      icon: "🛡",
      color: "#60a5fa",
      ranks: ["Стажёр SWAT", "Боец SWAT", "Старший боец", "Снайпер / Специалист", "Командир отряда", "Зам. командира SWAT", "Командир SWAT"],
      docs: ["Устав Полиции/SWAT", "Правила SWAT", "Рейды/обыски", "Закон \"О закрытых и охраняемых территориях\"", "SWAT"],
      homeCards: [
        { ic: "🛡", title: "Правила SWAT", desc: "Спецоперации, штурм и работа спецподразделения.", doc: "Правила SWAT" },
        { ic: "📘", title: "Устав Полиции/SWAT", desc: "Права, обязанности и дисциплина.", doc: "Устав Полиции/SWAT" },
        { ic: "⚔", title: "Рейды / Обыски", desc: "Регламент штурмов и обысков.", doc: "Рейды/обыски" },
        { ic: "⚖", title: "Уголовный Кодекс", desc: "Квалификация преступлений и сроки.", doc: "Уголовный Кодекс" },
        { ic: "📝", title: "Тесты", desc: "Проверка знаний устава и кодексов.", view: "quiz" },
        { ic: "🔍", title: "Умный поиск", desc: "Мгновенный поиск по правилам и ситуациям.", view: "search" },
      ],
    },
    {
      id: "guard",
      name: "Гвардия PNG",
      short: "Гвардия",
      icon: "🪖",
      color: "#22c55e",
      ranks: ["Рекрут", "Рядовой", "Капрал", "Сержант", "Прапорщик", "Лейтенант", "Капитан", "Майор", "Полковник", "Генерал"],
      docs: ["Устав Гвардии", "Правила Гвардии", "Конвоирование поставок", "Закон \"О закрытых и охраняемых территориях\"", "Гвардия"],
      homeCards: [
        { ic: "🪖", title: "Устав Гвардии", desc: "Дисциплина, служба и обязанности бойцов.", doc: "Устав Гвардии" },
        { ic: "📋", title: "Правила Гвардии", desc: "КПП, охрана базы и патрули.", doc: "Правила Гвардии" },
        { ic: "🚛", title: "Конвоирование поставок", desc: "Сопровождение и защита колонны.", doc: "Конвоирование поставок" },
        { ic: "🚫", title: "Закрытые территории", desc: "Закон о пропускном режиме и ЗОТ.", doc: "Закон \"О закрытых и охраняемых территориях\"" },
        { ic: "📝", title: "Тесты", desc: "Проверь знание устава и правил.", view: "quiz" },
        { ic: "🔍", title: "Умный поиск", desc: "Поиск по уставу, ЗОТ и ситуациям.", view: "search" },
      ],
    },
    {
      id: "medic",
      name: "Медики EMS",
      short: "EMS",
      icon: "🚑",
      color: "#ef4444",
      ranks: ["Интерн", "Фельдшер", "Парамедик", "Врач", "Хирург", "Старший врач", "Зав. отделением", "Зам. главврача", "Главврач"],
      docs: ["Устав Медиков", "Правила Медиков", "Этический кодекс", "Медики"],
      homeCards: [
        { ic: "🚑", title: "Устав Медиков", desc: "Обязанности, лечение и регламент EMS.", doc: "Устав Медиков" },
        { ic: "📋", title: "Правила Медиков", desc: "Вызовы, реанимация и поведение на дежурстве.", doc: "Правила Медиков" },
        { ic: "📜", title: "Этический кодекс", desc: "Общение, субординация и дресс-код.", doc: "Этический кодекс" },
        { ic: "📖", title: "Общие правила", desc: "Базовые правила сервера.", doc: "Общие правила" },
        { ic: "📝", title: "Тесты", desc: "Проверка знаний устава.", view: "quiz" },
        { ic: "🔍", title: "Умный поиск", desc: "Поиск по уставу, кодексам и ситуациям.", view: "search" },
      ],
    },
    {
      id: "gov",
      name: "Правительство / Суд",
      short: "GOV / Суд",
      icon: "🏛",
      color: "#f59e0b",
      ranks: ["Стажёр", "Сотрудник охраны", "Начальник охраны", "Адвокат", "Прокурор", "Судья", "Министр", "Вице-губернатор", "Губернатор"],
      docs: [
        "Устав Правительства",
        "Правила Правительства",
        "Устав Охраны",
        "Конституция",
        "Закон \"О прокурорской деятельности\"",
        "Закон \"О работе судебной системы\"",
        "Закон \"О системе ордеров\"",
        "Закон \"Об адвокатской деятельности\"",
      ],
      homeCards: [
        { ic: "🏛", title: "Устав Правительства", desc: "Структура, полномочия и обязанности GOV.", doc: "Устав Правительства" },
        { ic: "📜", title: "Конституция", desc: "Основной закон и права граждан.", doc: "Конституция" },
        { ic: "⚖", title: "Судебная система", desc: "Порядок рассмотрения дел и исков.", doc: "Закон \"О работе судебной системы\"" },
        { ic: "📑", title: "Система ордеров", desc: "Законные основания и выдача ордеров.", doc: "Закон \"О системе ордеров\"" },
        { ic: "📝", title: "Тесты", desc: "Проверь знание законодательства.", view: "quiz" },
        { ic: "🔍", title: "Умный поиск", desc: "Поиск по законам, ордерам и ситуациям.", view: "search" },
      ],
    },
    {
      id: "mafia",
      name: "Мафия / Крайм",
      short: "Крайм",
      icon: "🕶",
      color: "#a855f7",
      ranks: ["Новобранец", "Солдат", "Боевик", "Капо", "Советник", "Зам. лидера", "Босс / Лидер"],
      docs: ["Правила Мафии", "Банки/Капты/Аирдропы/PVP", "Рейды/обыски", "Итальянская Мафия", "Русская Мафия", "Японская Мафия"],
      homeCards: [
        { ic: "🕶", title: "Правила Мафии", desc: "Ограбления, похищения и регламент крайма.", doc: "Правила Мафии" },
        { ic: "💥", title: "Банки / Капты / PVP", desc: "Аирдропы, войны и ограбления банков.", doc: "Банки/Капты/Аирдропы/PVP" },
        { ic: "⚔", title: "Рейды / Обыски", desc: "Правила защиты и нападения при рейдах.", doc: "Рейды/обыски" },
        { ic: "📜", title: "Общие правила", desc: "Базовые ограничения и наказания.", doc: "Общие правила" },
        { ic: "📝", title: "Тесты", desc: "Проверь знание правил крайма.", view: "quiz" },
        { ic: "🔍", title: "Умный поиск", desc: "Быстрый поиск по правилам и терминам.", view: "search" },
      ],
    },
  ];
  const FACTION_MAP = new Map(FACTIONS.map((f) => [f.id, f]));

  const DEFAULT_UI_PREFS = {
    theme: "slate",
    customAccent: "",
    btnStyle: "solid",
    radius: "medium",
    font: "inter",
    fontSize: "14",
    density: "normal",
    surface: "default",
  };
  const THEME_ORDER = ["slate", "police", "mono", "forest", "crimson", "paper", "frost"];
  const THEME_LABELS = {
    slate: "Tactical Slate",
    police: "Steel Police",
    mono: "Graphite Mono",
    forest: "Forest Ranger",
    crimson: "Crimson Desk",
    paper: "Paper Light",
    frost: "Frost Light",
  };
  const THEME_ALIAS = { gold: "slate", cyan: "police", emerald: "forest", light: "paper" };
  const FONT_STACKS = {
    inter: '"Inter", system-ui, -apple-system, "Segoe UI", sans-serif',
    manrope: '"Manrope", "Inter", system-ui, sans-serif',
    ibm: '"IBM Plex Sans", "Inter", system-ui, sans-serif',
    rubik: '"Rubik", "Inter", system-ui, sans-serif',
    mono: '"JetBrains Mono", "Consolas", ui-monospace, monospace',
    system: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  };
  const NAV_SVGS = {
    home: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>',
    search: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/></svg>',
    quiz: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
    favorites: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    changelog: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    admin: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    settings: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09c-.66 0-1.25.4-1.51 1z"/></svg>',
    doc: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
    pin: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="17" x2="12" y2="22"/><path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24Z"/></svg>',
    rules: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="14" y2="17"/></svg>',
    law: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v18"/><path d="M5 7h14"/><path d="M4 14l3-7 3 7a3 3 0 0 1-6 0z"/><path d="M14 14l3-7 3 7a3 3 0 0 1-6 0z"/></svg>',
    factions: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    extra: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
    rp: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    lore: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></svg>',
    folder: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
    users: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  };

  function loadUiPrefs() {
    try {
      const raw = localStorage.getItem(UI_PREFS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) || {};
        return { ...DEFAULT_UI_PREFS, ...parsed, theme: THEME_ALIAS[parsed.theme] || parsed.theme || DEFAULT_UI_PREFS.theme };
      }
    } catch (_) {}
    return { ...DEFAULT_UI_PREFS };
  }

  function saveUiPrefs() {
    try { localStorage.setItem(UI_PREFS_KEY, JSON.stringify(uiPrefs)); } catch (_) {}
  }

  function hexToRgb(hex) {
    const clean = String(hex || "").replace("#", "");
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
    return [parseInt(clean.slice(0, 2), 16), parseInt(clean.slice(2, 4), 16), parseInt(clean.slice(4, 6), 16)];
  }

  function applyAppearance(nextPartial = null) {
    if (nextPartial) uiPrefs = { ...uiPrefs, ...nextPartial };
    uiPrefs.theme = THEME_ALIAS[uiPrefs.theme] || (THEME_LABELS[uiPrefs.theme] ? uiPrefs.theme : "slate");
    state.theme = uiPrefs.theme;

    const b = document.body;
    const root = document.documentElement;
    b.setAttribute("data-theme", uiPrefs.theme);
    b.setAttribute("data-btn-style", uiPrefs.btnStyle || "solid");
    b.setAttribute("data-radius", uiPrefs.radius || "medium");
    b.setAttribute("data-density", uiPrefs.density || "normal");
    b.setAttribute("data-surface", uiPrefs.surface || "default");

    root.style.setProperty("--font-ui", FONT_STACKS[uiPrefs.font] || FONT_STACKS.inter);
    root.style.setProperty("--fs-base", `${uiPrefs.fontSize || "14"}px`);

    const rgb = uiPrefs.customAccent ? hexToRgb(uiPrefs.customAccent) : null;
    if (rgb) {
      const [r, g, bl] = rgb;
      const lum = (0.299 * r + 0.587 * g + 0.114 * bl) / 255;
      root.style.setProperty("--accent", uiPrefs.customAccent);
      root.style.setProperty("--accent-line", uiPrefs.customAccent);
      root.style.setProperty("--accent-soft", `rgba(${r}, ${g}, ${bl}, 0.15)`);
      root.style.setProperty("--accent-fg", lum > 0.56 ? "#111214" : "#ffffff");
    } else {
      root.style.removeProperty("--accent");
      root.style.removeProperty("--accent-line");
      root.style.removeProperty("--accent-soft");
      root.style.removeProperty("--accent-fg");
    }

    document.querySelectorAll("[data-theme-pick]").forEach((el) => el.classList.toggle("active", el.dataset.themePick === uiPrefs.theme));
    document.querySelectorAll("[data-accent-pick]").forEach((el) => el.classList.toggle("active", (uiPrefs.customAccent || "").toLowerCase() === el.dataset.accentPick.toLowerCase()));
    document.querySelectorAll("[data-btn-style-pick]").forEach((el) => el.classList.toggle("active", el.dataset.btnStylePick === uiPrefs.btnStyle));
    document.querySelectorAll("[data-radius-pick]").forEach((el) => el.classList.toggle("active", el.dataset.radiusPick === uiPrefs.radius));
    document.querySelectorAll("[data-fs-pick]").forEach((el) => el.classList.toggle("active", el.dataset.fsPick === String(uiPrefs.fontSize)));
    document.querySelectorAll("[data-density-pick]").forEach((el) => el.classList.toggle("active", el.dataset.densityPick === uiPrefs.density));
    document.querySelectorAll("[data-surface-pick]").forEach((el) => el.classList.toggle("active", el.dataset.surfacePick === uiPrefs.surface));
    if ($("fontPicker")) $("fontPicker").value = uiPrefs.font || "inter";
    if ($("customAccentInput") && uiPrefs.customAccent) $("customAccentInput").value = uiPrefs.customAccent;
    saveUiPrefs();
  }

  let uiPrefs = loadUiPrefs();

  const DEFAULT_STATE = {
    userName: "Гость",
    faction: "civilian",
    rank: "",
    theme: "slate",
    favorites: [],
    quizBest: {},
    quizSeenIds: [],
    searchLayout: "classic",
    searchHistory: [],
    openNavGroups: [],
  };

  const EN_CHARS = "qwertyuiop[]asdfghjkl;'zxcvbnm,.`";
  const RU_CHARS = "йцукенгшщзхъфывапролджэячсмитьбюё";
  const WORD_CHAR_RE = /[a-zа-яё0-9_]/i;

  const CAT_ORDER = [
    "Законодательная база",
    "Правила сервера",
    "Фракции и уставы",
    "Дополнительное",
    "Лор сервера",
    "RP-отыгровки",
  ];
  const CAT_ICONS = {
    "Законодательная база": "⚖",
    "Правила сервера": "📜",
    "Фракции и уставы": "🛡",
    "Дополнительное": "📌",
    "Лор сервера": "🌍",
    "RP-отыгровки": "🎭",
  };

  // Supabase cloud client (activated automatically when web/supabase_config.js has url & anonKey)
  const SB_CFG = window.GSRP_SUPABASE || {};
  const SB_BUCKET = SB_CFG.screenshotsBucket || "application-screenshots";
  const sb =
    SB_CFG.url &&
    SB_CFG.anonKey &&
    window.supabase &&
    typeof window.supabase.createClient === "function"
      ? window.supabase.createClient(SB_CFG.url, SB_CFG.anonKey, {
          auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false },
        })
      : null;
  let sbSaveTimer = null;

  // Global app state
  let accounts = sb ? {} : loadAccounts();
  let currentUserId = sb ? "" : loadSessionId();
  let applications = sb ? [] : loadApplications();
  let isAdmin = Boolean(currentUserId && accounts[currentUserId]?.isAdmin);
  let adminFilter = "pending";
  let adminBugFilter = "open";
  let adminActiveTab = "apps";
  let cloudAnnouncements = [];
  let cloudRuleOverrides = [];
  let cloudBugReports = [];
  let pendingBugScreenshotDataUrl = "";
  let cloudSiteSettings = {
    applications_open: true,
    banner_enabled: false,
    banner_text: "",
    banner_style: "info",
    welcome_note: "",
  };
  let cloudAuditLog = [];
  let BASE_RULES = [];
  let pendingScreenshotDataUrl = "";
  let state = loadState();
  let DATA = { pages: [], rules: [], exported_at: "", app_version: "1.0.0" };
  let IMAGES = { logo: "", pages: {} };
  let lbItems = [];
  let lbIndex = 0;
  let CFG = null;
  let PAGES_BY_TITLE = new Map();
  let RULES_BY_UID = new Map();
  let RULES_BY_CODE = new Map();
  let INDEXED = [];
  let STOPWORDS = new Set();
  let CONCEPTS = [];
  let VOCAB_BY_LEN = new Map();
  let TOKEN_IDX = new Map();
  let STEM_IDX = new Map();

  let currentView = "home";
  let currentDocTitle = "";
  let searchMode = "context";
  let lastSearchQuery = "";
  let latestManifest = null;
  let activeRecognition = null;
  let quizState = null;

  // Helpers
  const $ = (id) => document.getElementById(id);

  function loadAccounts() {
    try {
      const raw = localStorage.getItem(ACCOUNTS_KEY);
      if (raw) return JSON.parse(raw) || {};
    } catch (_) {}
    return {};
  }

  function saveAccounts() {
    if (sb) return;
    try {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
    } catch (_) {}
  }

  function loadApplications() {
    try {
      const raw = localStorage.getItem(APPLICATIONS_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        return Array.isArray(arr) ? arr : [];
      }
    } catch (_) {}
    return [];
  }

  function saveApplications() {
    if (sb) return true;
    try {
      localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(applications));
      return true;
    } catch (e) {
      toast("Не удалось сохранить заявку — удали старые заявки или выбери картинку меньше");
      return false;
    }
  }

  function syncAdminFlag() {
    isAdmin = Boolean(currentUserId && accounts[currentUserId]?.isAdmin);
  }

  async function nickToAuthEmail(nickOrEmail) {
    const clean = String(nickOrEmail || "").trim().toLowerCase();
    if (clean.includes("@")) return clean;
    const h = await hashPassword(clean, "gsrp_codex_id_v1");
    return `u_${h.slice(0, 20)}@gsrp-codex.internal`;
  }

  function dataUrlToBlob(dataUrl) {
    const parts = String(dataUrl).split(",");
    const mime = (parts[0].match(/:(.*?);/) || [])[1] || "image/jpeg";
    const bin = atob(parts[1] || "");
    const len = bin.length;
    const arr = new Uint8Array(len);
    for (let i = 0; i < len; i++) arr[i] = bin.charCodeAt(i);
    return new Blob([arr], { type: mime });
  }

  function mapProfileRow(row) {
    return {
      nick: row.nick,
      faction: row.faction || "civilian",
      rank: row.rank || "",
      isAdmin: Boolean(row.is_admin),
      banned: Boolean(row.banned),
      createdAt: row.created_at || new Date().toISOString(),
      data: {
        theme: row.theme || "gold",
        favorites: Array.isArray(row.favorites) ? row.favorites : [],
        quizBest: row.quiz_best && typeof row.quiz_best === "object" ? row.quiz_best : {},
        quizSeenIds: Array.isArray(row.quiz_seen_ids) ? row.quiz_seen_ids : [],
        searchLayout: row.search_layout || "classic",
        searchHistory: Array.isArray(row.search_history) ? row.search_history : [],
      },
    };
  }

  function scheduleSbProfileSave() {
    if (!sb || !currentUserId) return;
    clearTimeout(sbSaveTimer);
    sbSaveTimer = setTimeout(async () => {
      try {
        const payload = {
          nick: state.userName,
          theme: state.theme || "gold",
          favorites: Array.isArray(state.favorites) ? state.favorites : [],
          quiz_best: state.quizBest || {},
          quiz_seen_ids: Array.isArray(state.quizSeenIds) ? state.quizSeenIds : [],
          search_layout: state.searchLayout || "classic",
          search_history: (Array.isArray(state.searchHistory) ? state.searchHistory : []).slice(-30),
        };
        if (isAdmin) {
          payload.faction = state.faction || "civilian";
          payload.rank = state.faction === "civilian" ? "" : state.rank || "";
        }
        const { error } = await sb.from("profiles").update(payload).eq("id", currentUserId);
        if (error) console.warn("Supabase profile save error:", error.message);
      } catch (e) {
        console.warn("Supabase profile save failed:", e);
      }
    }, 250);
  }

  async function mapApplicationsWithUrls(rows) {
    const paths = (rows || []).map((r) => r.screenshot_path).filter(Boolean);
    const urlMap = new Map();
    if (sb && paths.length) {
      const { data: signed } = await sb.storage.from(SB_BUCKET).createSignedUrls(paths, 3600);
      if (Array.isArray(signed)) {
        signed.forEach((s) => {
          if (s.path && s.signedUrl) urlMap.set(s.path, s.signedUrl);
        });
      }
    }
    return (rows || []).map((r) => ({
      id: r.id,
      accountId: r.user_id,
      accountNick: r.account_nick,
      unturnedNick: r.unturned_nick,
      faction: r.faction,
      rank: r.rank,
      comment: r.comment || "",
      screenshotPath: r.screenshot_path || "",
      screenshot: urlMap.get(r.screenshot_path) || "",
      status: r.status || "pending",
      adminNote: r.admin_note || "",
      createdAt: r.created_at ? new Date(r.created_at).getTime() : Date.now(),
      reviewedAt: r.reviewed_at ? new Date(r.reviewed_at).getTime() : null,
    }));
  }

  async function sbLoadOwnApplications() {
    if (!sb || !currentUserId) return;
    const [appRes, bugRes] = await Promise.all([
      sb.from("applications").select("*").eq("user_id", currentUserId).order("created_at", { ascending: false }),
      sb.from("bug_reports").select("*").eq("user_id", currentUserId).order("created_at", { ascending: false }),
    ]);
    if (!appRes.error && Array.isArray(appRes.data)) {
      applications = await mapApplicationsWithUrls(appRes.data);
    }
    if (!bugRes.error && Array.isArray(bugRes.data)) {
      cloudBugReports = await mapBugReportsWithUrls(bugRes.data);
    }
  }

  async function mapBugReportsWithUrls(rows) {
    const paths = (rows || []).map((r) => r.screenshot_path).filter(Boolean);
    const urlMap = new Map();
    if (sb && paths.length) {
      const { data: signed } = await sb.storage.from(SB_BUCKET).createSignedUrls(paths, 3600);
      if (Array.isArray(signed)) {
        signed.forEach((s) => {
          if (s.path && s.signedUrl) urlMap.set(s.path, s.signedUrl);
        });
      }
    }
    return (rows || []).map((r) => ({ ...r, screenshot: urlMap.get(r.screenshot_path) || "" }));
  }

  function applySiteBanner() {
    const el = $("siteBanner");
    if (!el) return;
    const enabled = Boolean(cloudSiteSettings.banner_enabled) && String(cloudSiteSettings.banner_text || "").trim();
    if (!enabled) {
      el.className = "site-banner";
      el.innerHTML = "";
      return;
    }
    const style = ["info", "warn", "danger"].includes(cloudSiteSettings.banner_style) ? cloudSiteSettings.banner_style : "info";
    el.className = `site-banner show style-${style}`;
    el.innerHTML = `<span>📢 ${esc(cloudSiteSettings.banner_text)}</span>`;
  }

  function applyRuleOverridesToData() {
    if (!BASE_RULES.length) BASE_RULES = DATA.rules.map((r) => ({ ...r }));
    const ovMap = new Map(cloudRuleOverrides.map((o) => [o.rule_uid, o]));
    const next = [];
    for (const baseRule of BASE_RULES) {
      const ov = ovMap.get(baseRule.u);
      if (ov?.action === "hide") continue;
      if (ov?.action === "edit") {
        next.push({
          ...baseRule,
          p: ov.page_title || baseRule.p,
          k: ov.code !== undefined && ov.code !== null ? ov.code : baseRule.k,
          t: ov.title !== undefined && ov.title !== null ? ov.title : baseRule.t,
          b: ov.body || baseRule.b,
          n: ov.sanction !== undefined && ov.sanction !== null ? ov.sanction : baseRule.n,
          _override: true,
        });
      } else {
        next.push({ ...baseRule });
      }
    }
    for (const ov of cloudRuleOverrides) {
      if (ov.action !== "add") continue;
      const pg = PAGES_BY_TITLE.get(ov.page_title);
      next.push({
        u: ov.rule_uid,
        p: ov.page_title,
        c: ov.category || pg?.category || "Правила сервера",
        s: ov.section || "Добавлено администратором",
        k: ov.code || "",
        t: ov.title || "",
        b: ov.body || "",
        n: ov.sanction || "",
        _custom: true,
      });
    }
    DATA.rules = next;
  }

  async function sbLoadPublicPortalData() {
    if (!sb) return;
    try {
      const [newsRes, ovRes, setRes] = await Promise.all([
        sb.from("announcements").select("*").order("pinned", { ascending: false }).order("created_at", { ascending: false }),
        sb.from("rule_overrides").select("*").order("updated_at", { ascending: false }),
        sb.from("site_settings").select("*"),
      ]);
      if (!newsRes.error && Array.isArray(newsRes.data)) cloudAnnouncements = newsRes.data;
      if (!ovRes.error && Array.isArray(ovRes.data)) cloudRuleOverrides = ovRes.data;
      if (!setRes.error && Array.isArray(setRes.data)) {
        const nextSet = { ...cloudSiteSettings };
        for (const row of setRes.data) nextSet[row.key] = row.value;
        cloudSiteSettings = nextSet;
      }
    } catch (e) {
      console.warn("Supabase public data load error:", e);
    }
  }

  async function sbLogAudit(action, target = "", details = "") {
    if (!sb || !isAdmin || !currentUserId) return;
    try {
      await sb.from("admin_audit_log").insert({
        admin_id: currentUserId,
        admin_nick: accounts[currentUserId]?.nick || state.userName || "Admin",
        action,
        target: String(target || ""),
        details: String(details || ""),
      });
    } catch (_) {}
  }

  async function sbLoadAdminData() {
    if (!sb || !isAdmin) return;
    const [profRes, appRes, newsRes, ovRes, setRes, auditRes, bugRes] = await Promise.all([
      sb.from("profiles").select("*").order("created_at", { ascending: false }),
      sb.from("applications").select("*").order("created_at", { ascending: false }),
      sb.from("announcements").select("*").order("pinned", { ascending: false }).order("created_at", { ascending: false }),
      sb.from("rule_overrides").select("*").order("updated_at", { ascending: false }),
      sb.from("site_settings").select("*"),
      sb.from("admin_audit_log").select("*").order("created_at", { ascending: false }).limit(150),
      sb.from("bug_reports").select("*").order("created_at", { ascending: false }),
    ]);
    if (!profRes.error && Array.isArray(profRes.data)) {
      const next = {};
      for (const row of profRes.data) next[row.id] = mapProfileRow(row);
      accounts = next;
    }
    if (!appRes.error && Array.isArray(appRes.data)) {
      applications = await mapApplicationsWithUrls(appRes.data);
    }
    if (!newsRes.error && Array.isArray(newsRes.data)) cloudAnnouncements = newsRes.data;
    if (!ovRes.error && Array.isArray(ovRes.data)) cloudRuleOverrides = ovRes.data;
    if (!setRes.error && Array.isArray(setRes.data)) {
      const nextSet = { ...cloudSiteSettings };
      for (const row of setRes.data) nextSet[row.key] = row.value;
      cloudSiteSettings = nextSet;
    }
    if (!auditRes.error && Array.isArray(auditRes.data)) cloudAuditLog = auditRes.data;
    if (!bugRes.error && Array.isArray(bugRes.data)) cloudBugReports = await mapBugReportsWithUrls(bugRes.data);
  }

  async function sbSyncSession() {
    if (!sb) return;
    const { data: sessData } = await sb.auth.getSession();
    const user = sessData?.session?.user;
    if (!user) {
      currentUserId = "";
      accounts = {};
      applications = [];
      isAdmin = false;
      state = loadState();
      return;
    }
    const { data: prof, error } = await sb.from("profiles").select("*").eq("id", user.id).maybeSingle();
    if (error || !prof) {
      console.warn("Supabase profile load error:", error?.message || "profile missing");
      currentUserId = "";
      isAdmin = false;
      state = loadState();
      return;
    }
    if (prof.banned) {
      await sb.auth.signOut();
      currentUserId = "";
      isAdmin = false;
      state = loadState();
      toast("Этот аккаунт заблокирован администратором");
      return;
    }
    currentUserId = user.id;
    accounts = { [user.id]: mapProfileRow(prof) };
    isAdmin = Boolean(prof.is_admin);
    state = loadState();
    if (isAdmin) await sbLoadAdminData();
    else await sbLoadOwnApplications();
  }

  function compressImageToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Не удалось прочитать файл"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Файл не является корректным изображением"));
        img.onload = () => {
          const maxW = 1100;
          let w = img.naturalWidth || img.width;
          let h = img.naturalHeight || img.height;
          if (w > maxW) {
            h = Math.round((h * maxW) / w);
            w = maxW;
          }
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL("image/jpeg", 0.78));
        };
        img.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    });
  }

  function loadSessionId() {
    try {
      const sid = localStorage.getItem(SESSION_KEY) || "";
      return sid && accounts[sid] ? sid : "";
    } catch (_) {}
    return "";
  }

  function saveSessionId(sid) {
    currentUserId = sid || "";
    if (sb) return;
    try {
      if (currentUserId) localStorage.setItem(SESSION_KEY, currentUserId);
      else localStorage.removeItem(SESSION_KEY);
    } catch (_) {}
  }

  function getFaction(id) {
    return FACTION_MAP.get(id) || FACTIONS[0];
  }

  function getRoleDisplay() {
    const fac = getFaction(state.faction);
    if (fac.id === "civilian") return "Гражданский";
    return state.rank ? `${fac.name} • ${state.rank}` : fac.name;
  }

  async function hashPassword(password, salt) {
    const input = `${salt}::${password}`;
    if (window.crypto?.subtle) {
      const buf = new TextEncoder().encode(input);
      const dig = await window.crypto.subtle.digest("SHA-256", buf);
      return [...new Uint8Array(dig)].map((b) => b.toString(16).padStart(2, "0")).join("");
    }
    // Simple non-crypto fallback only for environments without Web Crypto
    let h = 2166136261;
    for (let i = 0; i < input.length; i++) {
      h ^= input.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return `fb_${(h >>> 0).toString(16)}`;
  }

  function randomSalt() {
    if (window.crypto?.getRandomValues) {
      const arr = new Uint8Array(12);
      window.crypto.getRandomValues(arr);
      return [...arr].map((b) => b.toString(16).padStart(2, "0")).join("");
    }
    return `${Date.now().toString(16)}${Math.random().toString(16).slice(2, 10)}`;
  }

  function loadState() {
    const acc = currentUserId ? accounts[currentUserId] : null;
    if (acc) {
      return {
        ...DEFAULT_STATE,
        ...(acc.data || {}),
        userName: acc.nick,
        faction: acc.faction || "civilian",
        rank: acc.rank || "",
      };
    }
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return { ...DEFAULT_STATE, ...parsed, userName: parsed.userName || "Гость" };
      }
    } catch (_) {}
    return { ...DEFAULT_STATE };
  }

  function saveState() {
    try {
      if (currentUserId && accounts[currentUserId]) {
        accounts[currentUserId].nick = state.userName;
        accounts[currentUserId].faction = state.faction;
        accounts[currentUserId].rank = state.rank;
        accounts[currentUserId].data = {
          theme: state.theme,
          favorites: state.favorites,
          quizBest: state.quizBest,
          quizSeenIds: state.quizSeenIds || [],
          searchLayout: state.searchLayout || "classic",
          searchHistory: (state.searchHistory || []).slice(-30),
        };
        if (sb) scheduleSbProfileSave();
        else saveAccounts();
      } else {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      }
    } catch (_) {}
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function toast(msg, ms = 2400) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), ms);
  }

  function normalizeText(text) {
    return String(text || "")
      .replace(/[\u200b\ufeff\xa0\u200c\u200d]/g, " ")
      .toLowerCase()
      .replace(/ё/g, "е")
      .replace(/\s+/g, " ")
      .trim();
  }

  function stemRu(word) {
    if (!CFG || word.length <= 3 || !/[а-я]/.test(word)) return word;
    for (const suf of CFG.ru_suffixes) {
      if (word.endsWith(suf) && word.length - suf.length >= 3) {
        return word.slice(0, -suf.length);
      }
    }
    return word;
  }

  function tokenize(text) {
    const norm = normalizeText(text);
    return norm.match(/[a-zа-я0-9]+(?:[._/-][a-zа-я0-9]+)*/g) || [];
  }

  function swapLayout(text) {
    let lat = 0, cyr = 0;
    for (const ch of text.toLowerCase()) {
      if (ch >= "a" && ch <= "z") lat++;
      else if (ch >= "а" && ch <= "я" || ch === "ё") cyr++;
    }
    const from = lat >= cyr ? EN_CHARS : RU_CHARS;
    const to = lat >= cyr ? RU_CHARS : EN_CHARS;
    let out = "";
    for (const ch of text) {
      const idx = from.indexOf(ch.toLowerCase());
      out += idx >= 0 ? to[idx] : ch;
    }
    return out;
  }

  function containsWholePhrase(text, phrase) {
    if (!text || !phrase) return false;
    let from = 0;
    while (true) {
      const idx = text.indexOf(phrase, from);
      if (idx === -1) return false;
      const beforeOk = idx === 0 || !WORD_CHAR_RE.test(text[idx - 1]);
      const end = idx + phrase.length;
      const afterOk = end >= text.length || !WORD_CHAR_RE.test(text[end]);
      if (beforeOk && afterOk) return true;
      from = idx + 1;
    }
  }

  function pyRegexToJs(pat) {
    // Convert Python word boundaries / \w so Cyrillic words match accurately in JS
    let p = pat.replace(/\\w/g, "[a-zа-яё0-9_]");
    p = p.replace(/\\b/g, "(?:^|[^a-zа-яё0-9_]|$)");
    try {
      return new RegExp(p, "i");
    } catch (_) {
      return null;
    }
  }

  function editDistanceLe(a, b, maxDist = 2) {
    if (Math.abs(a.length - b.length) > maxDist) return maxDist + 1;
    const m = a.length, n = b.length;
    const prev = Array.from({ length: n + 1 }, (_, i) => i);
    const curr = new Array(n + 1);
    for (let i = 1; i <= m; i++) {
      curr[0] = i;
      let rowMin = curr[0];
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
        if (curr[j] < rowMin) rowMin = curr[j];
      }
      if (rowMin > maxDist) return maxDist + 1;
      for (let j = 0; j <= n; j++) prev[j] = curr[j];
    }
    return prev[n];
  }

  function fuzzyLookup(tok) {
    if (tok.length < 4 || /^\d+$/.test(tok) || tok.includes(".")) return [];
    const out = [];
    const maxD = tok.length >= 7 ? 2 : 1;
    for (let l = Math.max(3, tok.length - maxD); l <= tok.length + maxD; l++) {
      const bucket = VOCAB_BY_LEN.get(l);
      if (!bucket) continue;
      for (const w of bucket) {
        if (w === tok) continue;
        const d = editDistanceLe(tok, w, maxD);
        if (d <= maxD) out.push([w, 1 - d / Math.max(tok.length, w.length)]);
      }
    }
    out.sort((a, b) => b[1] - a[1]);
    return out.slice(0, 4);
  }

  function buildIndex() {
    PAGES_BY_TITLE.clear();
    RULES_BY_UID.clear();
    RULES_BY_CODE.clear();
    TOKEN_IDX.clear();
    STEM_IDX.clear();
    VOCAB_BY_LEN.clear();

    for (const p of DATA.pages) PAGES_BY_TITLE.set(p.title, p);

    STOPWORDS = new Set(CFG.stopwords || []);
    CONCEPTS = (CFG.concepts || []).map((c) => {
      // Safe Cyrillic-aware matcher
      const safePat = c.pattern
        .replace(/\\w/g, "[a-zа-яё0-9_]")
        .replace(/\\b/g, "(?:^|$|[^a-zа-яё0-9_])");
      let re = null;
      try { re = new RegExp(safePat, "i"); } catch (_) {}
      return { ...c, re };
    });

    const vocabSet = new Set();
    INDEXED = DATA.rules.map((r, idx) => {
      RULES_BY_UID.set(r.u, r);
      const codeNorm = normalizeText(r.k);
      if (codeNorm && !RULES_BY_CODE.has(codeNorm)) RULES_BY_CODE.set(codeNorm, r);
      const bareNums = codeNorm.match(/\d+(?:\.\d+)*/g) || [];
      const codeVariants = [...bareNums];
      if (bareNums.length >= 2) {
        codeVariants.push(`${bareNums[0]} ч.${bareNums[1]}`);
        codeVariants.push(`${bareNums[0]} ч. ${bareNums[1]}`);
      }
      if (codeNorm) codeVariants.push(codeNorm);

      const titleNorm = normalizeText(r.t);
      const sectionNorm = normalizeText(r.s);
      const pageNorm = normalizeText(r.p);
      const bodyNorm = normalizeText(r.b);
      const punNorm = normalizeText(r.n);

      const hToks = new Set(tokenize(`${codeNorm} ${titleNorm} ${sectionNorm} ${pageNorm}`));
      const bToks = new Set(tokenize(`${bodyNorm} ${punNorm}`));
      const allToks = new Set([...hToks, ...bToks]);
      const hStems = new Set([...hToks].map(stemRu));
      const bStems = new Set([...bToks].map(stemRu));
      const allStems = new Set([...hStems, ...bStems]);

      for (const t of allToks) {
        if (!TOKEN_IDX.has(t)) TOKEN_IDX.set(t, []);
        TOKEN_IDX.get(t).push(idx);
        if (t.length >= 3) vocabSet.add(t);
      }
      for (const s of allStems) {
        if (!STEM_IDX.has(s)) STEM_IDX.set(s, []);
        STEM_IDX.get(s).push(idx);
      }

      return {
        r, idx, codeNorm, codeCompact: codeNorm.replace(/\s+/g, ""),
        codeVariants, titleNorm, sectionNorm, pageNorm, bodyNorm, punNorm,
        hToks, hStems, bToks, bStems, allToks, allStems,
      };
    });

    for (const w of vocabSet) {
      if (!VOCAB_BY_LEN.has(w.length)) VOCAB_BY_LEN.set(w.length, []);
      VOCAB_BY_LEN.get(w.length).push(w);
    }
  }

  function analyzeContext(query) {
    const qNorm = normalizeText(query);
    const rawToks = tokenize(qNorm);
    const contentTokens = rawToks.filter((t) => !STOPWORDS.has(t) && t.length >= 2);
    const activated = [];
    const activatedKeys = new Set();
    const extraTerms = new Set();
    const boostCodes = new Set();
    const boostPhrases = new Set();
    const summaries = [];

    for (const c of CONCEPTS) {
      if (c.re && c.re.test(` ${qNorm} `)) {
        activated.push(c.label);
        activatedKeys.add(c.key);
        for (const term of c.assoc_terms) extraTerms.add(term);
      }
    }

    for (const pa of CFG.pair_associations || []) {
      if (pa.concepts.every((k) => activatedKeys.has(k))) {
        summaries.push(pa.summary);
        for (const t of pa.boost_terms) extraTerms.add(t);
        for (const bc of pa.boost_codes) boostCodes.add(bc.toLowerCase());
        for (const bp of pa.boost_phrases) boostPhrases.add(bp.toLowerCase());
      }
    }

    for (const tok of contentTokens) {
      const syn = CFG.context_synonyms[tok];
      if (syn) syn.forEach((s) => extraTerms.add(s));
    }

    return {
      contentTokens,
      activatedConcepts: activated,
      extraTerms: [...extraTerms],
      boostCodes: [...boostCodes],
      boostPhrases: [...boostPhrases],
      summaryLabels: summaries,
    };
  }

  function searchRules(query, { category = "Все", mode = "context", limit = 60 } = {}) {
    const qRaw = String(query || "").trim();
    if (!qRaw) {
      return { hits: [], matchedSlang: [], contextLabels: [], activatedConcepts: [], mode };
    }

    const qNorm = normalizeText(qRaw);
    const isStrict = mode === "strict";
    let tokens = tokenize(qNorm);
    if (!tokens.length) {
      return { hits: [], matchedSlang: [], contextLabels: [], activatedConcepts: [], mode };
    }

    // Check layout swap if query produces weak Latin/Cyrillic mismatch
    const swappedNorm = normalizeText(swapLayout(qRaw));
    const swappedToks = tokenize(swappedNorm);
    const hasDirectHit = tokens.some(
      (t) =>
        TOKEN_IDX.has(t) ||
        STEM_IDX.has(stemRu(t)) ||
        CFG.slang_map[t] ||
        CFG.doc_abbrev_map[t] ||
        CFG.direct_rp_translit[t]
    );
    let usedLayoutSwap = false;
    if (!hasDirectHit && swappedToks.length) {
      const hasSwapHit = swappedToks.some(
        (t) =>
          TOKEN_IDX.has(t) ||
          STEM_IDX.has(stemRu(t)) ||
          CFG.slang_map[t] ||
          CFG.doc_abbrev_map[t] ||
          CFG.direct_rp_translit[t]
      );
      if (hasSwapHit) {
        tokens = swappedToks;
        usedLayoutSwap = true;
      }
    }

    const ctx = isStrict
      ? { contentTokens: tokens, activatedConcepts: [], extraTerms: [], boostCodes: [], boostPhrases: [], summaryLabels: [] }
      : analyzeContext(usedLayoutSwap ? swappedNorm : qNorm);

    const activeToks = isStrict ? tokens : (ctx.contentTokens.length ? ctx.contentTokens : tokens);

    // Detect law/doc abbreviations (works in BOTH strict & context!)
    const docHints = [];
    for (const t of tokens) {
      const mapped = CFG.doc_abbrev_map[t];
      if (mapped) docHints.push(...mapped);
    }

    // Detect direct code tokens (e.g. 1.05, 6.2, t1, m2.01, /cmd)
    const codeQueries = [];
    const codeMatches = qNorm.match(/(?:(?:ст(?:атья)?|п(?:ункт)?|ч(?:асть)?)\.?\s*)?([a-z]{1,4}\d+(?:\.\d+)*|\d+(?:\.\d+)+|\d+\s*ч\.?\s*\d+|\/[a-zа-я0-9_]+)/gi) || [];
    for (const cm of codeMatches) {
      const cleaned = cm.replace(/^(?:ст(?:атья)?|п(?:ункт)?|ч(?:асть)?)\.?\s*/i, "").replace(/\s+/g, "").toLowerCase();
      if (cleaned) codeQueries.push(cleaned);
    }

    // Slang expansion
    const matchedSlang = [];
    const slangTokens = new Set();
    const slangPhrases = new Set();
    for (const tok of activeToks) {
      const tr = CFG.direct_rp_translit[tok];
      if (tr) {
        slangTokens.add(tr);
        if (!matchedSlang.includes(tok)) matchedSlang.push(tok);
      }
      if (!isStrict && CFG.slang_map[tok]) {
        if (!matchedSlang.includes(tok)) matchedSlang.push(tok);
        for (const phrase of CFG.slang_map[tok]) {
          slangPhrases.add(normalizeText(phrase));
          tokenize(phrase).forEach((pt) => slangTokens.add(pt));
        }
      }
    }
    if (!isStrict) {
      for (let i = 0; i < tokens.length - 1; i++) {
        const pair = tokens[i] + tokens[i + 1];
        if (CFG.slang_map[pair]) {
          if (!matchedSlang.includes(pair)) matchedSlang.push(pair);
          CFG.slang_map[pair].forEach((phrase) => {
            slangPhrases.add(normalizeText(phrase));
            tokenize(phrase).forEach((pt) => slangTokens.add(pt));
          });
        }
      }
    }

    const extraTokens = new Set();
    for (const phrase of ctx.extraTerms) {
      tokenize(phrase).forEach((t) => extraTokens.add(t));
    }

    // Fuzzy matches for unknown words (>=4 chars)
    const fuzzyMap = new Map();
    if (!isStrict) {
      for (const tok of activeToks) {
        if (tok.length >= 4 && !TOKEN_IDX.has(tok) && !STEM_IDX.has(stemRu(tok))) {
          const fl = fuzzyLookup(tok);
          if (fl.length) fuzzyMap.set(tok, fl);
        }
      }
    }

    // Collect candidate indices quickly
    const candSet = new Set();
    const addByTok = (t) => {
      const a = TOKEN_IDX.get(t);
      if (a) for (const i of a) candSet.add(i);
      const st = stemRu(t);
      const b = STEM_IDX.get(st);
      if (b) for (const i of b) candSet.add(i);
    };
    activeToks.forEach(addByTok);
    slangTokens.forEach(addByTok);
    extraTokens.forEach(addByTok);
    for (const fl of fuzzyMap.values()) {
      for (const [fw] of fl) {
        const a = TOKEN_IDX.get(fw);
        if (a) for (const i of a) candSet.add(i);
      }
    }

    if (codeQueries.length || ctx.boostCodes.length || docHints.length) {
      for (const item of INDEXED) {
        if (category !== "Все" && item.r.c !== category) continue;
        if (docHints.some((dh) => item.pageNorm.includes(dh))) {
          candSet.add(item.idx);
          continue;
        }
        if (
          codeQueries.some(
            (cq) =>
              cq === item.codeCompact ||
              item.codeVariants.includes(cq) ||
              item.codeVariants.some((v) => v.startsWith(cq + ".") || v.startsWith(cq + " ")) ||
              (cq.length >= 3 && item.codeCompact.includes(cq))
          )
        ) {
          candSet.add(item.idx);
          continue;
        }
        if (ctx.boostCodes.some((bc) => item.codeNorm === bc || item.codeNorm.startsWith(bc + " "))) {
          candSet.add(item.idx);
        }
      }
    }

    const activeStems = activeToks.map(stemRu);
    const slangStemArr = [...slangTokens].map(stemRu);
    const extraStemArr = [...extraTokens].map(stemRu);
    const hlTerms = [...new Set([...activeToks, ...slangTokens].filter((t) => t.length >= 2))];

    const scored = [];
    for (const idx of candSet) {
      const it = INDEXED[idx];
      if (category !== "Все" && it.r.c !== category) continue;

      let score = 0;
      const reasons = [];

      // Document abbreviation boost (e.g. "ук", "оп", "пк")
      const docMatched = docHints.some((dh) => it.pageNorm.includes(dh));
      if (docMatched) {
        score += 36;
        reasons.push("Совпадение по документу");
      }

      // Direct code boost
      for (const cq of codeQueries) {
        if (cq === it.codeCompact || it.codeVariants.includes(cq)) {
          score += 95;
          reasons.push(`Точный код ${it.r.k}`);
        } else if (it.codeVariants.some((v) => v.startsWith(cq + ".") || v.startsWith(cq + " "))) {
          score += 62;
        } else if (cq.length >= 3 && it.codeCompact.includes(cq)) {
          score += 30;
        }
      }

      // Strict/exact short-word protection: "дм" matches ONLY whole word/code "дм" or "dm"
      for (let i = 0; i < activeToks.length; i++) {
        const tok = activeToks[i];
        const st = activeStems[i];
        if (tok.length <= 2) {
          const inHead = it.hToks.has(tok);
          const inBody = it.bToks.has(tok);
          if (inHead) score += 28;
          else if (inBody) score += 14;
          continue;
        }
        if (it.hToks.has(tok)) score += 24;
        else if (it.hStems.has(st)) score += 16;
        else if (it.bToks.has(tok)) score += 13;
        else if (it.bStems.has(st)) score += 8;
      }

      // Slang / translit boost
      for (const tr of slangTokens) {
        if (it.hToks.has(tr)) score += 22;
        else if (it.bToks.has(tr)) score += 10;
      }
      if (!isStrict) {
        for (const st of slangStemArr) {
          if (st.length >= 3) {
            if (it.hStems.has(st)) score += 9;
            else if (it.bStems.has(st)) score += 5;
          }
        }
        for (const ph of slangPhrases) {
          if (containsWholePhrase(it.titleNorm, ph)) score += 24;
          else if (containsWholePhrase(it.bodyNorm, ph)) score += 14;
        }
        for (const st of extraStemArr) {
          if (it.hStems.has(st)) score += 7;
          else if (it.bStems.has(st)) score += 3.5;
        }
        for (const bc of ctx.boostCodes) {
          if (it.codeNorm === bc || it.codeNorm.startsWith(bc + " ")) {
            score += 48;
            if (!reasons.length) reasons.push("Контекстная связь по ситуации");
          }
        }
        for (const bp of ctx.boostPhrases) {
          if (containsWholePhrase(it.bodyNorm, bp) || containsWholePhrase(it.titleNorm, bp)) {
            score += 34;
          }
        }
        for (const [origTok, fl] of fuzzyMap.entries()) {
          for (const [fw, ratio] of fl) {
            if (it.allToks.has(fw)) {
              score += 12 * ratio;
              reasons.push(`Опечатка: «${origTok}» → «${fw}»`);
              break;
            }
          }
        }
        if (ctx.summaryLabels.length && score >= 28 && !reasons.length) {
          reasons.push(ctx.summaryLabels[0]);
        }
      }

      // Exact phrase bonus
      if (qNorm.length >= 4) {
        if (containsWholePhrase(it.titleNorm, qNorm)) score += 30;
        else if (containsWholePhrase(it.bodyNorm, qNorm)) score += 18;
      }

      // Minimum threshold: prevent irrelevant noise
      if (score >= (isStrict ? 10 : 8)) {
        scored.push({
          rule: it.r,
          score,
          hlTerms,
          reason: reasons[0] || "",
        });
      }
    }

    scored.sort((a, b) => b.score - a.score || (a.rule.o || 0) - (b.rule.o || 0));
    return {
      hits: scored.slice(0, limit),
      matchedSlang,
      contextLabels: ctx.summaryLabels,
      activatedConcepts: ctx.activatedConcepts,
      mode,
      usedLayoutSwap,
    };
  }

  function highlightText(rawText, terms) {
    let safe = esc(rawText);
    if (!terms || !terms.length) return safe;
    const unique = [...new Set(terms.map((t) => t.trim()).filter((t) => t.length >= 2))]
      .sort((a, b) => b.length - a.length)
      .slice(0, 12);
    if (!unique.length) return safe;
    const pattern = unique.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
    try {
      const re = new RegExp(`(^|[^a-zа-яё0-9_])(${pattern})(?=$|[^a-zа-яё0-9_])`, "gi");
      return safe.replace(re, "$1<mark>$2</mark>");
    } catch (_) {
      return safe;
    }
  }

  const EMPTY_STUB_PAGES = new Set([
    "Законодательная база",
    "Правила сервера",
    "Фракции",
    "Дополнительное",
    "ЛОР сервера",
  ]);

  const WIKI_SECTIONS = [
    {
      id: "cat_rules",
      cat: "Правила сервера",
      title: "Правила сервера",
      desc: "Общие правила, терминология, команды и лидеры.",
      icon: "rules",
      docs: ["Общие правила", "Общая терминология", "Обязанности лидеров", "Команды игроков"],
    },
    {
      id: "cat_law",
      cat: "Законодательная база",
      title: "Законодательная база",
      desc: "Кодексы, Конституция и законы штата.",
      icon: "law",
      subgroups: [
        {
          id: "law_codes",
          title: "Кодексы",
          docs: [
            "Уголовный Кодекс",
            "Административный Кодекс",
            "Процессуальный Кодекс",
            "Дорожный Кодекс",
            "Этический кодекс",
            "Конституция",
          ],
        },
        {
          id: "law_acts",
          title: "Законы штата",
          docs: [
            'Закон "О закрытых и охраняемых территориях"',
            'Закон "Об обороте вооружения"',
            'Закон "О неприкосновенности должностных лиц штата"',
            'Закон "Об адвокатской деятельности"',
            'Закон "О прокурорской деятельности"',
            'Закон "О работе судебной системы"',
            'Закон "О системе ордеров"',
          ],
        },
      ],
    },
    {
      id: "cat_factions",
      cat: "Фракции и уставы",
      title: "Фракции и уставы",
      desc: "Уставы и регламенты каждой фракции.",
      icon: "factions",
      subgroups: [
        { id: "fac_police", title: "Полиция PPD", docs: ["Правила Полиции", "Устав Полиции/SWAT"] },
        { id: "fac_swat", title: "SWAT", docs: ["Правила SWAT", "Устав Полиции/SWAT"] },
        { id: "fac_guard", title: "Гвардия", docs: ["Правила Гвардии", "Устав Гвардии"] },
        { id: "fac_ems", title: "Медики EMS", docs: ["Правила Медиков", "Устав Медиков"] },
        { id: "fac_gov", title: "Правительство", docs: ["Правила Правительства", "Устав Правительства", "Устав Охраны"] },
        { id: "fac_mafia", title: "Мафия", docs: ["Правила Мафии"] },
      ],
    },
    {
      id: "cat_extra",
      cat: "Дополнительное",
      title: "Дополнительное",
      desc: "Капты, банки, рейды, конвои и донат.",
      icon: "extra",
      docs: ["Банки/Капты/Аирдропы/PVP", "Рейды/обыски", "Конвоирование поставок", "Возврат доната"],
    },
    {
      id: "cat_rp",
      cat: "RP-отыгровки",
      title: "RP-отыгровки",
      desc: "Примеры команд /me, /do и /try.",
      icon: "rp",
      directDoc: "RP-Отыгровки",
    },
    {
      id: "cat_lore",
      cat: "Лор сервера",
      title: "Лор сервера",
      desc: "История фракций и организаций штата.",
      icon: "lore",
      docs: ["Полиция", "SWAT", "Гвардия", "Медики", "Итальянская Мафия", "Русская Мафия", "Японская Мафия"],
    },
  ];

  function getOpenNavSet() {
    if (!Array.isArray(state.openNavGroups)) state.openNavGroups = [];
    return new Set(state.openNavGroups);
  }

  function setNavGroupOpen(id, open) {
    const s = getOpenNavSet();
    if (open) s.add(id);
    else s.delete(id);
    state.openNavGroups = [...s];
    saveState();
  }

  function getWikiParentsForDoc(docTitle) {
    const parents = [];
    for (const sec of WIKI_SECTIONS) {
      if (sec.directDoc === docTitle) return [];
      if (sec.docs && sec.docs.includes(docTitle)) {
        parents.push(sec.id);
        return parents;
      }
      if (sec.subgroups) {
        for (const sg of sec.subgroups) {
          if (sg.docs.includes(docTitle)) {
            parents.push(sec.id, sg.id);
            return parents;
          }
        }
      }
    }
    const page = PAGES_BY_TITLE.get(docTitle);
    if (page) {
      const sec = WIKI_SECTIONS.find((s) => s.cat === page.category);
      if (sec && !sec.directDoc) parents.push(sec.id);
    }
    return parents;
  }

  function countSectionUniqueDocs(sec, grouped) {
    const uniq = new Set();
    if (sec.directDoc) return PAGES_BY_TITLE.has(sec.directDoc) ? 1 : 0;
    if (sec.docs) sec.docs.forEach((t) => { if (PAGES_BY_TITLE.has(t)) uniq.add(t); });
    if (sec.subgroups) sec.subgroups.forEach((sg) => sg.docs.forEach((t) => { if (PAGES_BY_TITLE.has(t)) uniq.add(t); }));
    for (const p of grouped.get(sec.cat) || []) {
      if (!EMPTY_STUB_PAGES.has(p.title)) uniq.add(p.title);
    }
    return uniq.size;
  }

  function renderDocLeaf(title, iconSvg = NAV_SVGS.doc) {
    if (!PAGES_BY_TITLE.has(title)) return "";
    const imgCnt = (IMAGES.pages[title] || []).length;
    return `<button class="nav-item" data-doc="${esc(title)}" title="${esc(title)}">
      <span class="nav-ic">${iconSvg}</span>
      <span class="nav-lbl">${esc(title)}</span>
      ${imgCnt ? `<span class="nav-badge" title="Иллюстрации">${imgCnt}</span>` : ""}
    </button>`;
  }

  // Build Sidebar (Clean collapsible Wiki tree)
  function buildSidebar() {
    const sb = $("sidebar");
    const favCount = state.favorites.length;
    const pendingAppsCnt = applications.filter((a) => a.status === "pending").length + cloudBugReports.filter((b) => b.status === "open").length;
    const mainItems = [
      { id: "home", ic: NAV_SVGS.home, lbl: "Главная" },
      { id: "search", ic: NAV_SVGS.search, lbl: "Умный поиск" },
      { id: "quiz", ic: NAV_SVGS.quiz, lbl: "Тесты" },
      { id: "players", ic: NAV_SVGS.users, lbl: "Игроки" },
      { id: "favorites", ic: NAV_SVGS.favorites, lbl: "Избранное", badge: favCount ? String(favCount) : "" },
      { id: "changelog", ic: NAV_SVGS.changelog, lbl: "Изменения" },
      ...(isAdmin ? [{ id: "admin", ic: NAV_SVGS.admin, lbl: "Заявки", badge: pendingAppsCnt ? String(pendingAppsCnt) : "" }] : []),
      { id: "settings", ic: NAV_SVGS.settings, lbl: "Настройки" },
    ];

    let html = `<div class="nav-group"><div class="nav-group-hdr"><span>Главное</span></div><div class="nav-items">`;
    for (const it of mainItems) {
      html += `<button class="nav-item" data-view="${it.id}">
        <span class="nav-ic">${it.ic}</span>
        <span class="nav-lbl">${esc(it.lbl)}</span>
        ${it.badge ? `<span class="nav-badge">${esc(it.badge)}</span>` : ""}
      </button>`;
    }
    html += `</div></div>`;

    const fac = getFaction(state.faction);
    const openSet = getOpenNavSet();
    if (fac.id !== "civilian" && fac.docs.length) {
      const facOpen = openSet.has("my_faction");
      html += `<div class="nav-group faction-nav" style="--fac-color:${fac.color}; margin-bottom:10px;">
        <div class="wiki-node ${facOpen ? "open" : ""}" data-wiki-id="my_faction">
          <button class="wiki-trigger" type="button" data-wiki-toggle="my_faction">
            <span class="wiki-chev">▸</span>
            <span class="wiki-ic" style="color:${fac.color}; opacity:1;">${NAV_SVGS.pin}</span>
            <span class="wiki-lbl">Моя фракция • ${esc(fac.short)}</span>
            <span class="wiki-cnt">${fac.docs.filter((t) => PAGES_BY_TITLE.has(t)).length}</span>
          </button>
          <div class="wiki-children">${fac.docs.map((t) => renderDocLeaf(t, NAV_SVGS.pin)).join("")}</div>
        </div>
      </div>`;
    }

    const grouped = new Map();
    for (const p of DATA.pages) {
      if (p.category === "Главная" || EMPTY_STUB_PAGES.has(p.title)) continue;
      if (!grouped.has(p.category)) grouped.set(p.category, []);
      grouped.get(p.category).push(p);
    }

    const hasAnyOpen = WIKI_SECTIONS.some((s) => openSet.has(s.id));
    html += `<div class="nav-section-head">
      <span>База знаний</span>
      ${hasAnyOpen ? `<button class="nav-collapse-all" type="button" id="wikiCollapseAllBtn" title="Свернуть все разделы">Свернуть</button>` : ""}
    </div>`;

    for (const sec of WIKI_SECTIONS) {
      const secIcon = NAV_SVGS[sec.icon] || NAV_SVGS.doc;
      if (sec.directDoc) {
        if (!PAGES_BY_TITLE.has(sec.directDoc)) continue;
        html += `<div class="wiki-node">
          <button class="nav-item" data-doc="${esc(sec.directDoc)}" style="font-weight:600; padding-left:29px;">
            <span class="nav-ic">${secIcon}</span>
            <span class="nav-lbl">${esc(sec.title)}</span>
          </button>
        </div>`;
        continue;
      }

      const totalDocs = countSectionUniqueDocs(sec, grouped);
      if (!totalDocs) continue;

      const isOpen = openSet.has(sec.id);
      const listed = new Set();
      let childrenHtml = "";

      if (sec.subgroups) {
        for (const sg of sec.subgroups) {
          const validDocs = sg.docs.filter((t) => PAGES_BY_TITLE.has(t));
          if (!validDocs.length) continue;
          validDocs.forEach((t) => listed.add(t));
          const sgOpen = openSet.has(sg.id);
          const sgActive = currentView === "doc" && validDocs.includes(currentDocTitle);
          childrenHtml += `<div class="wiki-node level-2 ${sgOpen ? "open" : ""} ${sgActive ? "has-active" : ""}" data-wiki-id="${sg.id}">
            <button class="wiki-trigger" type="button" data-wiki-toggle="${sg.id}">
              <span class="wiki-chev">▸</span>
              <span class="wiki-ic">${NAV_SVGS.folder}</span>
              <span class="wiki-lbl">${esc(sg.title)}</span>
              <span class="wiki-cnt">${validDocs.length}</span>
            </button>
            <div class="wiki-children">${validDocs.map((t) => renderDocLeaf(t)).join("")}</div>
          </div>`;
        }
      } else if (sec.docs) {
        for (const t of sec.docs) {
          if (!PAGES_BY_TITLE.has(t)) continue;
          listed.add(t);
          childrenHtml += renderDocLeaf(t);
        }
      }

      // Автоматически добавляем любые новые страницы категории, которых ещё нет в ручной карте
      for (const p of grouped.get(sec.cat) || []) {
        if (!listed.has(p.title)) {
          childrenHtml += renderDocLeaf(p.title);
        }
      }

      const secActive =
        currentView === "doc" &&
        ((grouped.get(sec.cat) || []).some((p) => p.title === currentDocTitle) ||
          (sec.subgroups || []).some((sg) => sg.docs.includes(currentDocTitle)));

      html += `<div class="wiki-node ${isOpen ? "open" : ""} ${secActive ? "has-active" : ""}" data-wiki-id="${sec.id}">
        <button class="wiki-trigger" type="button" data-wiki-toggle="${sec.id}">
          <span class="wiki-chev">▸</span>
          <span class="wiki-ic">${secIcon}</span>
          <span class="wiki-lbl">${esc(sec.title)}</span>
          <span class="wiki-cnt">${totalDocs}</span>
        </button>
        <div class="wiki-children">${childrenHtml}</div>
      </div>`;
    }

    sb.innerHTML = html;

    sb.querySelectorAll("[data-wiki-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.wikiToggle;
        const node = btn.closest(".wiki-node");
        if (!node) return;
        const willOpen = !node.classList.contains("open");
        node.classList.toggle("open", willOpen);
        setNavGroupOpen(id, willOpen);
        // Обновляем видимость кнопки «Свернуть»
        const head = sb.querySelector(".nav-section-head");
        if (head) {
          const anyOpen = WIKI_SECTIONS.some((s) => getOpenNavSet().has(s.id));
          const oldBtn = $("wikiCollapseAllBtn");
          if (anyOpen && !oldBtn) {
            const cb = document.createElement("button");
            cb.className = "nav-collapse-all";
            cb.type = "button";
            cb.id = "wikiCollapseAllBtn";
            cb.textContent = "Свернуть";
            cb.addEventListener("click", () => {
              state.openNavGroups = [];
              saveState();
              buildSidebar();
            });
            head.appendChild(cb);
          } else if (!anyOpen && oldBtn) {
            oldBtn.remove();
          }
        }
      });
    });

    $("wikiCollapseAllBtn")?.addEventListener("click", () => {
      state.openNavGroups = [];
      saveState();
      buildSidebar();
    });

    sb.querySelectorAll("[data-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        showView(btn.dataset.view);
        closeMobileSidebar();
      });
    });

    sb.querySelectorAll("[data-doc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openDoc(btn.dataset.doc);
        closeMobileSidebar();
      });
    });

    syncSidebarActive();
  }

  function syncSidebarActive() {
    const sb = $("sidebar");
    sb.querySelectorAll(".nav-item").forEach((el) => {
      const isActive =
        (currentView === "doc" && el.dataset.doc === currentDocTitle) ||
        (currentView !== "doc" && el.dataset.view === currentView);
      el.classList.toggle("active", isActive);
    });
    sb.querySelectorAll(".wiki-node").forEach((node) => {
      node.classList.toggle("has-active", Boolean(node.querySelector(".nav-item.active")));
    });
  }

  function closeMobileSidebar() {
    document.body.classList.remove("sidebar-open");
  }

  function showView(name) {
    currentView = name;
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    const target = $(`view-${name}`);
    if (target) target.classList.add("active");
    syncSidebarActive();
    window.scrollTo({ top: 0, behavior: "instant" });

    if (name === "favorites") renderFavorites();
    if (name === "changelog") renderChangelog();
    if (name === "home") renderHome();
    if (name === "players") loadAndRenderPlayers();
    if (name === "profile" && activeProfileId) renderProfileView(activeProfileId);
    if (name === "admin") {
      if (sb && isAdmin) {
        sbLoadAdminData().then(() => {
          buildSidebar();
          if (currentView === "admin") renderAdminPanel();
        });
      }
      renderAdminPanel();
    }
    if (name === "settings") {
      if (sb && currentUserId) {
        sbLoadOwnApplications().then(() => {
          if (currentView === "settings") renderApplyPanel();
        });
      }
      syncSettingsUI();
    }
  }

  function renderDocGallery(pageTitle) {
    const host = $("docGallery");
    if (!host) return;
    const imgs = IMAGES.pages[pageTitle] || [];
    if (!imgs.length) {
      host.innerHTML = "";
      return;
    }
    host.innerHTML = `<div style="margin:10px 0 6px; display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; padding:9px 14px; background:var(--bg-card); border:1px solid var(--border); border-radius:var(--radius-sm);">
      <span style="font-size:12.5px; color:var(--text-muted);">🖼 В этом документе <strong style="color:var(--accent);">${imgs.length}</strong> карт / иллюстраций — расположены прямо рядом со своими пунктами.</span>
      <button type="button" class="btn btn-sm btn-ghost" id="docOpenGalleryBtn">Открыть все</button>
    </div>`;
    $("docOpenGalleryBtn")?.addEventListener("click", () => openLightbox(imgs, 0, pageTitle));
  }

  function renderInlineImages(list, pageTitle, allImgs) {
    if (!list || !list.length) return "";
    const singleCls = list.length === 1 ? " single" : "";
    return `<div class="inline-img-strip${singleCls}">
      ${list
        .map((im) => {
          const gi = Math.max(0, allImgs.indexOf(im));
          const cap = im.caption || im.alt || `Иллюстрация ${gi + 1}`;
          return `<button type="button" class="gal-card" data-inline-gal="${gi}" title="Увеличить">
            <img class="gal-thumb" src="${esc(im.src)}" alt="${esc(cap)}" loading="lazy" />
            <div class="gal-cap">${esc(cap)}</div>
          </button>`;
        })
        .join("")}
    </div>`;
  }

  function openLightbox(items, idx, fallbackTitle = "") {
    if (!items || !items.length) return;
    lbItems = items;
    lbIndex = idx;
    updateLightbox(fallbackTitle);
    $("imgLightbox").classList.add("open");
    $("imgLightbox").setAttribute("aria-hidden", "false");
  }

  function updateLightbox(fallbackTitle = "") {
    const im = lbItems[lbIndex];
    if (!im) return;
    $("lbImg").src = im.src;
    $("lbImg").alt = im.caption || im.alt || fallbackTitle;
    $("lbCap").textContent = im.caption || im.alt || `${currentDocTitle || fallbackTitle} — изображение ${lbIndex + 1}`;
    $("lbCounter").textContent = `${lbIndex + 1} / ${lbItems.length}`;
    $("lbPrevBtn").style.display = lbItems.length > 1 ? "inline-flex" : "none";
    $("lbNextBtn").style.display = lbItems.length > 1 ? "inline-flex" : "none";
  }

  function closeLightbox() {
    $("imgLightbox").classList.remove("open");
    $("imgLightbox").setAttribute("aria-hidden", "true");
    $("lbImg").src = "";
  }

  function openDoc(pageTitle, focusUid = null) {
    const page = PAGES_BY_TITLE.get(pageTitle);
    if (!page) {
      toast("Документ не найден");
      return;
    }
    currentDocTitle = pageTitle;
    const parents = getWikiParentsForDoc(pageTitle);
    if (parents.length) {
      const openSet = getOpenNavSet();
      let changed = false;
      for (const pid of parents) {
        if (!openSet.has(pid)) {
          openSet.add(pid);
          changed = true;
        }
      }
      if (changed) {
        state.openNavGroups = [...openSet];
        saveState();
      }
      buildSidebar();
    }
    $("docBreadcrumb").textContent = page.category;
    $("docTitle").textContent = page.title;
    $("docSourceLink").href = page.url;
    $("docFilterInput").value = "";
    showView("doc");
    renderDocGallery(pageTitle);
    renderDocRules(pageTitle, "");

    if (focusUid) {
      requestAnimationFrame(() => {
        const el = document.querySelector(`[data-uid="${CSS.escape(focusUid)}"]`);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
          el.classList.add("flash");
          setTimeout(() => el.classList.remove("flash"), 2200);
        }
      });
    }
  }

  function renderRuleCard(rule, opts = {}) {
    const isFav = state.favorites.includes(rule.u);
    const bodyHtml = opts.hlTerms ? highlightText(rule.b, opts.hlTerms) : esc(rule.b);
    const titleHtml = opts.hlTerms ? highlightText(rule.t || "", opts.hlTerms) : esc(rule.t || "");
    const showCrumb = opts.showCrumb !== false;
    return `<article class="rule-card" data-uid="${esc(rule.u)}">
      <div class="rule-top">
        <div class="rule-meta">
          ${rule.k ? `<span class="code-badge" data-jump-doc="${esc(rule.p)}" data-jump-uid="${esc(rule.u)}" title="Открыть в документе">${esc(rule.k)}</span>` : ""}
          ${rule.t ? `<span class="rule-title">${titleHtml}</span>` : ""}
        </div>
        <div class="rule-actions">
          <button class="icon-btn ${isFav ? "fav-active" : ""}" data-fav="${esc(rule.u)}" title="${isFav ? "Убрать из избранного" : "В избранное"}">${isFav ? "★" : "☆"}</button>
          <button class="icon-btn" data-copy="${esc(rule.u)}" title="Копировать пункт">📋</button>
        </div>
      </div>
      ${showCrumb ? `<div class="rule-crumb">${esc(rule.c)} • <a href="#" data-jump-doc="${esc(rule.p)}" data-jump-uid="${esc(rule.u)}">${esc(rule.p)}</a>${rule.s ? ` • ${esc(rule.s)}` : ""}</div>` : ""}
      <div class="rule-body">${bodyHtml}</div>
      ${rule.n ? `<div class="rule-sanction">⚖ Наказание: ${esc(rule.n)}</div>` : ""}
      ${opts.reason ? `<div class="rule-reason">💡 ${esc(opts.reason)}</div>` : ""}
    </article>`;
  }

  function bindRuleCardActions(container) {
    container.querySelectorAll("[data-fav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const uid = btn.dataset.fav;
        const idx = state.favorites.indexOf(uid);
        if (idx >= 0) {
          state.favorites.splice(idx, 1);
          btn.textContent = "☆";
          btn.classList.remove("fav-active");
          toast("Удалено из избранного");
        } else {
          state.favorites.push(uid);
          btn.textContent = "★";
          btn.classList.add("fav-active");
          toast("Добавлено в избранное");
        }
        saveState();
        buildSidebar();
        if (currentView === "favorites") renderFavorites();
      });
    });

    container.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const r = RULES_BY_UID.get(btn.dataset.copy);
        if (!r) return;
        const txt = [
          r.k ? `[${r.k}] ${r.t || ""}`.trim() : r.t || "",
          `(${r.p}${r.s ? " / " + r.s : ""})`,
          r.b,
          r.n ? `Наказание: ${r.n}` : "",
        ].filter(Boolean).join("\n");
        navigator.clipboard?.writeText(txt).then(
          () => toast("Пункт скопирован"),
          () => toast("Не удалось скопировать")
        );
      });
    });

    container.querySelectorAll("[data-jump-doc]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        openDoc(el.dataset.jumpDoc, el.dataset.jumpUid || null);
      });
    });
  }

  function renderDocRules(pageTitle, filterText) {
    const q = normalizeText(filterText);
    const rules = DATA.rules.filter((r) => {
      if (r.p !== pageTitle) return false;
      if (!q) return true;
      return normalizeText(`${r.k} ${r.t} ${r.s} ${r.b} ${r.n}`).includes(q);
    });
    $("docStatsLbl").textContent = `Пунктов: ${rules.length}`;
    const host = $("docContent");
    if (!rules.length) {
      host.innerHTML = `<div class="empty-state">По фильтру ничего не найдено</div>`;
      return;
    }

    const allImgs = IMAGES.pages[pageTitle] || [];
    const imgsByUid = new Map();
    const unanchoredImgs = [];
    for (const im of allImgs) {
      if (im.anchor_uid && rules.some((rr) => rr.u === im.anchor_uid)) {
        if (!imgsByUid.has(im.anchor_uid)) imgsByUid.set(im.anchor_uid, []);
        imgsByUid.get(im.anchor_uid).push(im);
      } else {
        unanchoredImgs.push(im);
      }
    }

    let html = "";
    let lastSec = null;
    for (const r of rules) {
      if (r.s && r.s !== lastSec) {
        if (lastSec !== null) html += `</div>`;
        html += `<div class="doc-section-hdr">${esc(r.s)}</div><div class="rules-list">`;
        lastSec = r.s;
      } else if (lastSec === null) {
        html += `<div class="rules-list">`;
        lastSec = "";
      }
      html += renderRuleCard(r, { showCrumb: false, hlTerms: q ? tokenize(q) : null });
      const anchored = imgsByUid.get(r.u);
      if (anchored && anchored.length) {
        html += renderInlineImages(anchored, pageTitle, allImgs);
      }
    }
    html += `</div>`;
    if (unanchoredImgs.length && !q) {
      html += `<div class="doc-section-hdr">🖼 Дополнительные изображения</div>`;
      html += renderInlineImages(unanchoredImgs, pageTitle, allImgs);
    }
    host.innerHTML = html;
    bindRuleCardActions(host);
    host.querySelectorAll("[data-inline-gal]").forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(allImgs, Number(btn.dataset.inlineGal), pageTitle));
    });
  }

  // Home View
  function renderHome() {
    const fac = getFaction(state.faction);
    const roleLabel = getRoleDisplay();
    const isLogged = Boolean(currentUserId && accounts[currentUserId]);

    $("homeGreeting").textContent = `Добро пожаловать, ${state.userName}`;
    $("homeRole").textContent = roleLabel;
    $("homeRole").style.color = fac.color;
    $("homeAuthHint").innerHTML = isLogged
      ? ""
      : `• <a href="#" id="homeSignInLink">Войти или привязать фракцию</a>`;
    $("homeSignInLink")?.addEventListener("click", (e) => {
      e.preventDefault();
      openAuthModal("register");
    });

    $("headerUserName").textContent = state.userName;
    if (isAdmin) {
      $("headerUserRole").textContent = "Администратор";
      $("headerUserRole").style.color = "#eab308";
    } else {
      $("headerUserRole").textContent = fac.short;
      $("headerUserRole").style.color = fac.color;
    }
    const authBtn = $("headerAuthBtn");
    if (isLogged) {
      authBtn.textContent = "Выйти";
      authBtn.className = "btn btn-sm btn-ghost";
    } else {
      authBtn.textContent = "Войти";
      authBtn.className = "btn btn-sm btn-accent";
    }

    const grid = $("homeQuickCards");
    if (grid) {
      const cards = fac.homeCards.map((c) => ({
        title: c.title,
        desc: c.desc,
        action: () => {
          if (c.doc) openDoc(c.doc);
          else if (c.view) showView(c.view);
          else if (c.action === "auth") openAuthModal("register");
          else if (c.action === "desktop") window.open(RELEASE_URL, "_blank", "noopener");
        },
      }));
      grid.innerHTML = cards
        .map(
          (c, i) => `<button class="quick-card" data-qcard="${i}">
            <div class="quick-card-head"><span>→</span><span>${esc(c.title)}</span></div>
            <div class="quick-card-desc">${esc(c.desc)}</div>
          </button>`
        )
        .join("");
      grid.querySelectorAll("[data-qcard]").forEach((btn) => {
        btn.addEventListener("click", () => cards[Number(btn.dataset.qcard)].action());
      });
    }

    const reportBugBtn = $("homeReportBugBtn");
    if (reportBugBtn && !reportBugBtn.dataset.bound) {
      reportBugBtn.dataset.bound = "1";
      reportBugBtn.addEventListener("click", () => {
        showView("settings");
        setTimeout(() => {
          const el = $("bugReportPanel");
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 80);
      });
    }

    const profileBtn = $("homeProfileActionBtn");
    if (profileBtn && !profileBtn.dataset.bound) {
      profileBtn.dataset.bound = "1";
      profileBtn.addEventListener("click", () => {
        if (currentUserId) openProfile(currentUserId);
        else openAuthModal("register");
      });
    }

    const creatorLink = $("homeCreatorProfileLink");
    if (creatorLink && !creatorLink.dataset.bound) {
      creatorLink.dataset.bound = "1";
      creatorLink.addEventListener("click", async () => {
        if (!publicProfiles.length && sb) await loadPublicProfiles();
        const found = publicProfiles.find((p) => p.nick.toLowerCase() === "arkadiy remnant" || p.is_admin);
        if (found) openProfile(found.id);
        else showView("players");
      });
    }

    const loreBtn = $("homeOpenServerLoreBtn");
    if (loreBtn && !loreBtn.dataset.bound) {
      loreBtn.dataset.bound = "1";
      loreBtn.addEventListener("click", () => openDoc("Genius Sculptor Role Play"));
    }

    document.querySelectorAll("#view-home [data-copy-val]").forEach((btn) => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", async () => {
        const val = btn.dataset.copyVal || "";
        const act = btn.querySelector(".copy-chip-act");
        try {
          await navigator.clipboard.writeText(val);
        } catch (_) {
          const ta = document.createElement("textarea");
          ta.value = val;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
        }
        if (act) {
          act.textContent = "Скопировано";
          setTimeout(() => { act.textContent = "Копировать"; }, 1600);
        }
        toast(`Скопировано: ${val}`);
      });
    });

    const statsEl = $("homeStats");
    if (statsEl) {
      statsEl.innerHTML = `
        <div class="stat-chip"><span class="stat-val">${DATA.pages.length}</span><span class="stat-lbl">документов в базе</span></div>
        <div class="stat-chip"><span class="stat-val">${DATA.rules.length}</span><span class="stat-lbl">правил и статей</span></div>
        <div class="stat-chip"><span class="stat-val">${state.favorites.length}</span><span class="stat-lbl">в избранном</span></div>
        <div class="stat-chip"><span class="stat-val">v${esc(DATA.app_version || "1.0.0")}</span><span class="stat-lbl">актуальный релиз</span></div>
      `;
    }
    const metaInline = $("homeMetaInline");
    if (metaInline) {
      metaInline.textContent = `· ${DATA.pages.length} документов · ${DATA.rules.length} правил · v${DATA.app_version || "1.0.2"}`;
    }

    const latestCloud = cloudAnnouncements.find((n) => n.pinned) || cloudAnnouncements[0];
    const latest = latestCloud
      ? {
          title: `${latestCloud.pinned ? "📌 " : ""}${latestCloud.title}`,
          date: new Date(latestCloud.created_at).toLocaleDateString("ru-RU"),
          text: latestCloud.body,
        }
      : latestManifest?.posts?.[0];
    const welcomeSub = String(cloudSiteSettings.welcome_note || "").trim();
    const subEl = document.querySelector("#view-home .page-sub");
    if (subEl && welcomeSub) {
      subEl.innerHTML = `Твоя роль: <strong id="homeRole" style="color:${fac.color};">${esc(roleLabel)}</strong> <span id="homeAuthHint">${isLogged ? "" : `• <a href="#" id="homeSignInLink">Войти или привязать фракцию</a>`}</span> • ${esc(welcomeSub)}`;
      $("homeSignInLink")?.addEventListener("click", (e) => {
        e.preventDefault();
        openAuthModal("register");
      });
    }
    applySiteBanner();
    $("homeLatestPost").innerHTML = latest
      ? `<div style="font-weight:700; color:var(--text); margin-bottom:4px;">${esc(latest.title)} <span style="font-size:12px; color:var(--text-dim);">• ${esc(latest.date || "")}</span></div>
         <div style="white-space:pre-wrap; font-size:13px;">${esc(latest.text)}</div>`
      : `База правил обновлена ${esc(DATA.exported_at)}.`;
  }

  // Search View
  function runSearchUI(q) {
    lastSearchQuery = q;
    const cat = $("searchCatSelect").value;
    const res = searchRules(q, { category: cat, mode: searchMode, limit: 60 });

    const meta = $("searchMetaChips");
    const chips = [];
    if (res.usedLayoutSwap) chips.push(`<span class="chip chip-accent">⌨ Исправлена раскладка</span>`);
    if (res.matchedSlang.length) chips.push(`<span class="chip chip-blue">💬 Сленг: ${esc(res.matchedSlang.join(", "))}</span>`);
    if (res.activatedConcepts.length) chips.push(`<span class="chip chip-blue">🧠 Контекст: ${esc(res.activatedConcepts.join(", "))}</span>`);
    if (res.contextLabels.length) chips.push(`<span class="chip chip-accent">📌 ${esc(res.contextLabels[0])}</span>`);
    meta.innerHTML = chips.join("");

    const list = $("searchResults");
    if (!q.trim()) {
      $("searchCountLbl").textContent = "Введи запрос, код пункта 1.05, ук 6.2, t1 или опиши ситуацию";
      list.innerHTML = `<div class="empty-state">Начни вводить запрос выше — результаты появятся мгновенно ⚡</div>`;
      return;
    }

    $("searchCountLbl").textContent = res.hits.length
      ? `Найдено: ${res.hits.length} • ${searchMode === "context" ? "Контекстный" : "Строгий"} режим`
      : "Ничего не найдено — попробуй переформулировать запрос";

    if (!res.hits.length) {
      list.innerHTML = `<div class="empty-state">По запросу <strong>«${esc(q)}»</strong> совпадений нет.<br><br><small style="color:var(--text-dim);">Попробуй включить «Контекстный» режим или упростить формулировку.</small></div>`;
      return;
    }

    list.innerHTML = res.hits
      .map((h) => renderRuleCard(h.rule, { hlTerms: h.hlTerms, reason: h.reason }))
      .join("");
    bindRuleCardActions(list);
  }

  // Dialog Search Mode (chat-style window with persistent history)
  function applySearchLayout(layout) {
    const mode = layout === "dialog" ? "dialog" : "classic";
    state.searchLayout = mode;
    saveState();
    $("layoutClassicBtn").classList.toggle("active", mode === "classic");
    $("layoutDialogBtn").classList.toggle("active", mode === "dialog");
    $("searchClassicWrap").style.display = mode === "classic" ? "block" : "none";
    $("searchDialogWrap").style.display = mode === "dialog" ? "block" : "none";
    if (mode === "dialog") {
      renderDialogHistory();
      setTimeout(() => $("dlgInput")?.focus(), 40);
    }
  }

  function formatTimeShort(ts) {
    try {
      const d = ts ? new Date(ts) : new Date();
      return d.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
    } catch (_) {
      return "";
    }
  }

  function renderDialogEmpty() {
    $("dlgMessages").innerHTML = `<div class="msg msg-ai">
      <div class="msg-hdr">🔍 Умный поиск GSRP Codex</div>
Опиши любую RP-ситуацию или напиши номер статьи / аббревиатуру, например: <strong>ук 6.2</strong>, <strong>дм</strong>, <strong>лив с разборок</strong>.
Все запросы и найденные пункты сохраняются в истории диалога — можно быстро вернуться к любому прошлому поиску или переключиться на <strong>📋 Классический</strong> вид.</div>`;
  }

  function buildDialogResultBubble(entry) {
    const res = searchRules(entry.q, { category: entry.cat || "Все", mode: entry.mode || "context", limit: 30 });
    const chips = [];
    if (res.usedLayoutSwap) chips.push(`<span class="chip chip-accent">⌨ Исправлена раскладка</span>`);
    if (res.matchedSlang.length) chips.push(`<span class="chip chip-blue">💬 Сленг: ${esc(res.matchedSlang.join(", "))}</span>`);
    if (res.activatedConcepts.length) chips.push(`<span class="chip chip-blue">🧠 Контекст: ${esc(res.activatedConcepts.join(", "))}</span>`);
    if (res.contextLabels.length) chips.push(`<span class="chip chip-accent">📌 ${esc(res.contextLabels[0])}</span>`);

    const limitShown = entry.showAll ? res.hits.length : Math.min(5, res.hits.length);
    const cardsHtml = res.hits.length
      ? `<div class="dlg-results-list">${res.hits.slice(0, limitShown).map((h) => renderRuleCard(h.rule, { hlTerms: h.hlTerms, reason: h.reason })).join("")}</div>`
      : `<div style="color:var(--text-muted); margin-top:6px;">По этому запросу ничего не найдено. Попробуй включить <strong>Контекстный</strong> режим или упростить формулировку.</div>`;

    const moreBtn = res.hits.length > limitShown
      ? `<button class="btn btn-sm btn-ghost" style="margin-top:8px;" data-dlg-more="${esc(entry.id)}">Показать все результаты: ${res.hits.length}</button>`
      : "";

    return `<div class="msg msg-user">
        <div class="msg-hdr">👤 ${esc(state.userName)} <span class="msg-time">${esc(formatTimeShort(entry.ts))} • ${entry.mode === "strict" ? "Строгий" : "Контекстный"}${entry.cat && entry.cat !== "Все" ? " • " + esc(entry.cat) : ""}</span></div>
        <div>${esc(entry.q)}</div>
      </div>
      <div class="msg msg-ai msg-search">
        <div class="msg-hdr" style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <span>🔍 Найдено: <strong>${res.hits.length}</strong></span>
          <button class="btn btn-sm btn-ghost" style="padding:2px 8px; font-size:11px;" data-dlg-classic="${esc(entry.q)}">Открыть в классическом</button>
        </div>
        ${chips.length ? `<div class="chips-row" style="margin:6px 0 4px;">${chips.join("")}</div>` : ""}
        ${cardsHtml}
        ${moreBtn}
      </div>`;
  }

  function renderDialogHistory() {
    const hist = Array.isArray(state.searchHistory) ? state.searchHistory : [];
    const box = $("dlgMessages");
    $("dlgHistoryCount").textContent = hist.length ? `Запросов в истории: ${hist.length}` : "";
    if (!hist.length) {
      renderDialogEmpty();
      return;
    }
    box.innerHTML = hist.map((entry) => buildDialogResultBubble(entry)).join("");
    bindRuleCardActions(box);
    box.querySelectorAll("[data-dlg-more]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = hist.find((h) => h.id === btn.dataset.dlgMore);
        if (item) {
          item.showAll = true;
          renderDialogHistory();
        }
      });
    });
    box.querySelectorAll("[data-dlg-classic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const q = btn.dataset.dlgClassic;
        $("searchInput").value = q;
        $("topSearchInput").value = q;
        applySearchLayout("classic");
        runSearchUI(q);
      });
    });
    box.scrollTop = box.scrollHeight;
  }

  function submitDialogSearch(rawQ) {
    const q = String(rawQ || "").trim();
    if (!q) return;
    if (!Array.isArray(state.searchHistory)) state.searchHistory = [];
    const cat = $("dlgCatSelect").value || "Все";
    state.searchHistory.push({
      id: `sh_${Date.now()}_${Math.random().toString(16).slice(2, 6)}`,
      q,
      mode: searchMode,
      cat,
      ts: Date.now(),
      showAll: false,
    });
    if (state.searchHistory.length > 30) {
      state.searchHistory = state.searchHistory.slice(-30);
    }
    saveState();
    $("dlgInput").value = "";
    $("searchInput").value = q;
    $("topSearchInput").value = q;
    renderDialogHistory();
  }

  // Favorites View
  function renderFavorites() {
    const host = $("favoritesList");
    const items = state.favorites.map((u) => RULES_BY_UID.get(u)).filter(Boolean);
    if (!items.length) {
      host.innerHTML = `<div class="empty-state">В избранном пока пусто. Нажимай ☆ на нужных пунктах, чтобы сохранить их сюда.</div>`;
      return;
    }
    host.innerHTML = items.map((r) => renderRuleCard(r)).join("");
    bindRuleCardActions(host);
  }

  // Changelog View
  async function fetchChangelog() {
    try {
      const resp = await fetch(`${MANIFEST_URL}?t=${Date.now()}`, { cache: "no-store" });
      if (resp.ok) {
        latestManifest = await resp.json();
        return;
      }
    } catch (_) {}
    try {
      const resp = await fetch("data/changelog.json");
      if (resp.ok) latestManifest = await resp.json();
    } catch (_) {}
  }

  function renderChangelog() {
    const host = $("changelogList");
    const cloudPosts = cloudAnnouncements.map((n) => ({
      title: `${n.pinned ? "📌 " : ""}${n.title}`,
      version: n.version || "",
      tag: n.tag || "Новость",
      date: n.created_at ? new Date(n.created_at).toLocaleString("ru-RU") : "",
      text: n.body || "",
      author: n.author_nick || "",
    }));
    const posts = [...cloudPosts, ...(latestManifest?.posts || [])];
    if (!posts.length) {
      host.innerHTML = `<div class="panel">Пока нет публикаций.</div>`;
      return;
    }
    host.innerHTML = posts
      .map(
        (p) => `<div class="panel">
          <div class="panel-title">
            <span>${esc(p.title)}</span>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              ${p.tag ? `<span class="chip chip-blue">${esc(p.tag)}</span>` : ""}
              ${p.version ? `<span class="chip chip-accent">v${esc(p.version)}</span>` : ""}
            </div>
          </div>
          <div style="font-size:12px; color:var(--text-dim); margin-bottom:8px;">${esc(p.date || "")}${p.author ? ` • ${esc(p.author)}` : ""}</div>
          <div style="white-space:pre-wrap; line-height:1.6;">${esc(p.text || "")}</div>
        </div>`
      )
      .join("");
  }

  // Voice Input (Web Speech API)
  function startVoice(onResult, btnEl) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      toast("Голосовой ввод работает в Chrome / Edge / Opera");
      return;
    }
    if (activeRecognition) {
      try { activeRecognition.stop(); } catch (_) {}
      activeRecognition = null;
      document.querySelectorAll(".recording").forEach((el) => el.classList.remove("recording"));
      return;
    }
    const rec = new SR();
    rec.lang = "ru-RU";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    activeRecognition = rec;
    btnEl?.classList.add("recording");
    toast("🎤 Говори...");

    rec.onresult = (e) => {
      const transcript = e.results?.[0]?.[0]?.transcript || "";
      if (transcript) onResult(transcript);
    };
    rec.onerror = (e) => toast(`Ошибка микрофона: ${e.error}`);
    rec.onend = () => {
      btnEl?.classList.remove("recording");
      activeRecognition = null;
    };
    rec.start();
  }

  // Quiz Engine v2: Anti-spoiler, 6 question types, authentic RP scenarios, anti-repeat memory
  const QUIZ_SCENARIOS = [
    {
      id: "sc_dm",
      topic: "Общая терминология",
      meta: "RP-ситуация • Терминология",
      question: "Игрок без какой-либо РП-причины и диалога открыл огонь и убил другого игрока. Как называется это нарушение?",
      answer: "DM — Death Match",
      wrong: ["FD — Free Damage", "DB — Drive By", "PG — Power Gaming"],
      explain: "Убийство без РП-причины — DM, Death Match. Наказание: от 1 варна, бан от 1 дня.",
      doc: "Общая терминология",
    },
    {
      id: "sc_fd",
      topic: "Общая терминология",
      meta: "RP-ситуация • Терминология",
      question: "Игрок просто так нанёс несколько ударов прохожему и оставил его живым с половиной здоровья. Что он нарушил?",
      answer: "FD — Free Damage",
      wrong: ["DM — Death Match", "TK — Team Kill", "SK — Spawn Kill"],
      explain: "Нанесение урона без РП-причины и без убийства — FD, Free Damage. Наказание: от 1 варна.",
      doc: "Общая терминология",
    },
    {
      id: "sc_db",
      topic: "Общая терминология",
      meta: "RP-ситуация • Терминология",
      question: "Водитель специально разогнался и переехал пешехода на тротуаре автомобилем. Какой это термин?",
      answer: "DB — Drive By",
      wrong: ["BH — Bunny Hop", "RK — Revenge Killing", "MG — Meta Gaming"],
      explain: "Намеренный наезд транспортом на игрока — DB, Drive By. Наказание: от 1 варна.",
      doc: "Общая терминология",
    },
    {
      id: "sc_mg",
      topic: "Общая терминология",
      meta: "RP-ситуация • Терминология",
      question: "Друг в Discord подсказал игроку, где прячется его цель, и игрок сразу приехал туда в игре. Что это за нарушение?",
      answer: "MG — Meta Gaming",
      wrong: ["PG — Power Gaming", "NLR — New Life Rule", "NRP — Non Role Play"],
      explain: "Использование внеигровой NRP-информации в РП-процессе — MG, Meta Gaming.",
      doc: "Общая терминология",
    },
    {
      id: "sc_pg",
      topic: "Общая терминология",
      meta: "RP-ситуация • Терминология",
      question: "Безоружный гражданский бросился с кулаками сразу на троих вооружённых бойцов. Какой это термин?",
      answer: "PG — Power Gaming",
      wrong: ["DM — Death Match", "SK — Spawn Kill", "BH — Bunny Hop"],
      explain: "Изображение героя и нереалистичное поведение, например драка 1 vs 3 — PG, Power Gaming. Бан от 1 дня.",
      doc: "Общая терминология",
    },
    {
      id: "sc_nlr",
      topic: "Общая терминология",
      meta: "RP-ситуация • Терминология",
      question: "Сколько минут событий обязан забыть персонаж после смерти согласно правилу новой жизни?",
      answer: "30 минут",
      wrong: ["5 минут", "10 минут", "60 минут"],
      explain: "По NLR — New Life Rule — после смерти вы забываете всё, что произошло в течение последних 30 минут.",
      doc: "Общая терминология",
    },
    {
      id: "sc_rk",
      topic: "Общая терминология",
      meta: "RP-ситуация • Терминология",
      question: "Игрок умер в перестрелке и сразу после возрождения побежал обратно на место гибели, чтобы помочь союзникам и забрать вещи. Что это?",
      answer: "RK — Revenge Killing",
      wrong: ["SK — Spawn Kill", "RPK — Role Play Kill", "FD — Free Damage"],
      explain: "Возвращение на место смерти ради помощи союзникам или возврата вещей — RK, Revenge Killing.",
      doc: "Общая терминология",
    },
    {
      id: "sc_bh",
      topic: "Общая терминология",
      meta: "RP-ситуация • Терминология",
      question: "Игрок передвигается по городу постоянными прыжками и стрейфами для ускорения бега. Какое это нарушение?",
      answer: "BH — Bunny Hop",
      wrong: ["PG — Power Gaming", "DB — Drive By", "MG — Meta Gaming"],
      explain: "NRP-бег с постоянными прыжками и стрейфами — BH, Bunny Hop. Наказание: от 1 варна.",
      doc: "Общая терминология",
    },
    {
      id: "sc_tk",
      topic: "Общая терминология",
      meta: "RP-ситуация • Терминология",
      question: "Боец намеренно застрелил напарника из своей же фракции/группы. Как называется это нарушение?",
      answer: "TK — Team Kill",
      wrong: ["DM — Death Match", "SK — Spawn Kill", "FD — Free Damage"],
      explain: "Намеренное убийство союзника из одной фракции/группы — TK, Team Kill. Бан от 1 дня.",
      doc: "Общая терминология",
    },
    {
      id: "sc_sk",
      topic: "Общая терминология",
      meta: "RP-ситуация • Терминология",
      question: "Игрок стоит на точке появления и убивает людей сразу в момент их возрождения. Что это и какое наказание?",
      answer: "SK — Spawn Kill, бан от 7 суток",
      wrong: ["DM — Death Match, бан от 1 дня", "DB — Drive By, от 1 варна", "RK — Revenge Killing, от 1 варна"],
      explain: "Убийство игрока при его возрождении — SK, Spawn Kill. Наказание: бан от 7 суток.",
      doc: "Общая терминология",
    },
    {
      id: "sc_rpk",
      topic: "Общая терминология",
      meta: "RP-ситуация • Терминология",
      question: "Как называется убийство с целью полной ликвидации личности персонажа в РП?",
      answer: "RPK — Role Play Kill",
      wrong: ["TK — Team Kill", "NLR — New Life Rule", "FD — Free Damage"],
      explain: "RPK — Role Play Kill, убийство с целью полной ликвидации личности персонажа.",
      doc: "Общая терминология",
    },
    {
      id: "sc_selfdef_gov",
      topic: "Общая терминология",
      meta: "RP-ситуация • Самооборона",
      question: "Гражданский пытается «самообороняться» с оружием против сотрудников гос. фракций. Разрешено ли это?",
      answer: "Запрещено",
      wrong: ["Разрешено всегда", "Разрешено только в городе", "Разрешено, если вас двое"],
      explain: "Правилами общей терминологии запрещено самообороняться от сотрудников государственных фракций.",
      doc: "Общая терминология",
    },
    {
      id: "sc_rob_time",
      topic: "Общие правила",
      meta: "RP-ситуация • Ограбления",
      question: "Когда и кому разрешено грабить игроков по Общим правилам?",
      answer: "Только мафии в красных зонах ночью, пока горят фонари",
      wrong: ["Любому игроку в любое время в городе", "Только днём возле полицейского участка", "Только гражданским при наличии пистолета"],
      explain: "Согласно п. 1.09 грабить разрешено только мафии в красных зонах ночью, пока горят фонари.",
      doc: "Общие правила",
    },
    {
      id: "sc_leave_rp",
      topic: "Общие правила",
      meta: "RP-ситуация • Общие правила",
      question: "Игрок вышел из сервера прямо во время RP/NonRP разборок. Какой пункт Общих правил нарушен?",
      answer: "Пункт 1.10",
      wrong: ["Пункт 1.01", "Пункт 1.05", "Пункт 1.12"],
      explain: "П. 1.10 Общих правил запрещает выходить из игры во время rp/nonrp разборок.",
      doc: "Общие правила",
    },
    {
      id: "sc_nick",
      topic: "Общие правила",
      meta: "RP-ситуация • Никнейм",
      question: "Каким требованиям обязан соответствовать ник игрока на сервере?",
      answer: "Состоять из читаемого имени и фамилии с большой буквы",
      wrong: ["Любой игровой тег без фамилии", "Обязательно на английском с цифрами", "Должен совпадать с названием фракции"],
      explain: "П. 1.05 Общих правил требует, чтобы ник состоял из читаемого имени и фамилии с большой буквы.",
      doc: "Общие правила",
    },
    {
      id: "sc_mic",
      topic: "Общие правила",
      meta: "RP-ситуация • Микрофон",
      question: "Игрок включает в голосовой чат громкую музыку и неприятные звуки через саундпад. Это разрешено?",
      answer: "Запрещено",
      wrong: ["Разрешено в красных зонах", "Разрешено, если это РП-радио", "Разрешено только лидерам"],
      explain: "П. 1.11 разрешает использовать микрофон только для общения; неприятные звуки запрещены.",
      doc: "Общие правила",
    },
    {
      id: "sc_frac_items",
      topic: "Общие правила",
      meta: "RP-ситуация • Фракционные вещи",
      question: "Гражданский подобрал и носит с собой форму/экипировку, принадлежащую государственной фракции. Можно ли это?",
      answer: "Запрещено",
      wrong: ["Разрешено, если купил у игрока", "Разрешено вне зелёной зоны", "Разрешено до первого предупреждения"],
      explain: "П. 1.07 Общих правил запрещает иметь вещи фракционных игроков.",
      doc: "Общие правила",
    },
    {
      id: "sc_admin_call",
      topic: "Общие правила",
      meta: "RP-ситуация • Администрация",
      question: "Игрок зовёт администрацию в чат просто поболтать без нарушения и важного повода. Что это нарушает?",
      answer: "Пункт 1.04 — обращение к администрации без веской причины",
      wrong: ["Пункт 1.01 — цвет кожи", "Пункт 1.09 — правила ограблений", "Пункт 1.12 — обман новичков"],
      explain: "По п. 1.04 обращаться к администрации без веской причины запрещено — писать только по важному делу.",
      doc: "Общие правила",
    },
    {
      id: "sc_scam_newbie",
      topic: "Общие правила",
      meta: "RP-ситуация • Обман",
      question: "Игрок обманул новичка на квесте с монетами и присвоил деньги. Разрешено ли это как «РП-мошенничество»?",
      answer: "Запрещено",
      wrong: ["Разрешено, если в маске", "Разрешено ночью", "Разрешено в рамках мафии"],
      explain: "П. 1.12 Общих правил прямо запрещает обманывать новичков, например на квестах с монетами.",
      doc: "Общие правила",
    },
    {
      id: "sc_provoke",
      topic: "Общие правила",
      meta: "RP-ситуация • Поведение",
      question: "Игрок специально подъезжает к участку, сигналит, мешает работе сотрудников и нарывается на конфликт. Какой пункт нарушен?",
      answer: "Пункт 1.06 — провокация фракций",
      wrong: ["Пункт 1.02 — флуд в чат", "Пункт 1.08 — самооборона от ОПГ", "Пункт 1.11 — микрофон"],
      explain: "П. 1.06 запрещает провоцировать фракции: нарываться на конфликт и мешать работе.",
      doc: "Общие правила",
    },
    {
      id: "sc_air_zone",
      topic: 'Закон "О закрытых и охраняемых территориях"',
      meta: "RP-ситуация • Закрытые территории",
      question: "Разрешены ли полёты над закрытой территорией PPD и SWAT без разрешения?",
      answer: "Запрещены",
      wrong: ["Разрешены на любой высоте", "Разрешены только на вертолёте", "Разрешены ночью"],
      explain: "Согласно п. 2.2 Закона о закрытых и охраняемых территориях полёты над закрытой территорией PPD и SWAT запрещены.",
      doc: 'Закон "О закрытых и охраняемых территориях"',
    },
    {
      id: "sc_skin",
      topic: "Общие правила",
      meta: "RP-ситуация • Внешность",
      question: "Игрок создал персонажа с кислотно-зелёной кожей. Нарушает ли это Общие правила?",
      answer: "Да — кожа должна быть естественного цвета",
      wrong: ["Нет, это свободный RP-образ", "Только в государственных фракциях", "Только во время красного кода"],
      explain: "П. 1.01 Общих правил требует, чтобы кожа персонажа была естественного цвета.",
      doc: "Общие правила",
    },
    {
      id: "sc_chat_mg",
      topic: "Общие правила",
      meta: "RP-ситуация • Чат",
      question: "Что запрещено делать во всех чатах согласно п. 1.02 Общих правил?",
      answer: "Флудить, злоупотреблять КАПСОМ и писать MG-информацию",
      wrong: ["Писать на русском языке", "Общаться с полицией", "Задавать вопросы о квестах"],
      explain: "П. 1.02 запрещает флуд, злоупотребление КАПСОМ и MG-информацию во всех чатах.",
      doc: "Общие правила",
    },
    {
      id: "sc_weapon_opg",
      topic: "Общие правила",
      meta: "RP-ситуация • Оружие",
      question: "В каком случае гражданским разрешено использовать оружие по п. 1.08 Общих правил?",
      answer: "Против ОПГ в качестве самообороны",
      wrong: ["В перестрелке с полицией", "Для ограбления прохожих днём", "Для участия в захвате территории мафии"],
      explain: "П. 1.08 разрешает использовать оружие против ОПГ в качестве самообороны.",
      doc: "Общие правила",
    },
    {
      id: "sc_dk_93_park",
      topic: "Дорожный Кодекс",
      meta: "RP-ситуация • Дорожный Кодекс",
      question: "Водитель припарковался на служебной стоянке госучреждения. Какой пункт Дорожного Кодекса нарушен и какое наказание?",
      answer: "Пункт 9.3 — штраф 1500 exp и эвакуация ТС",
      wrong: ["Пункт 9.5 — штраф 500 exp", "Пункт 9.2 — штраф 500 exp", "Пункт 8.2 — штраф 500 exp"],
      explain: "П. 9.3 запрещает остановку и парковку на служебных стоянках гос. учреждений. Наказание: штраф 1500 exp, эвакуация ТС.",
      doc: "Дорожный Кодекс",
    },
    {
      id: "sc_dk_95_slots",
      topic: "Дорожный Кодекс",
      meta: "RP-ситуация • Дорожный Кодекс",
      question: "Легковая машина встала поперёк сразу на два парковочных места, хотя помещается в одном. Что грозит водителю?",
      answer: "Штраф 500 exp по п. 9.5 ДК",
      wrong: ["Штраф 1500 exp и лишение прав", "Предупреждение без штрафа", "Эвакуация без штрафа"],
      explain: "П. 9.5 ДК запрещает занимать более одного парковочного места, если транспорт помещается в его границах. Штраф: 500 exp.",
      doc: "Дорожный Кодекс",
    },
    {
      id: "sc_dk_92_double",
      topic: "Дорожный Кодекс",
      meta: "RP-ситуация • Дорожный Кодекс",
      question: "Водитель поставил машину вторым рядом параллельно уже припаркованному авто. Какой пункт ДК он нарушил?",
      answer: "Пункт 9.2 — штраф 500 exp",
      wrong: ["Пункт 9.1 — разрешено на левой стороне", "Пункт 1.10 — до трёх минут", "Пункт 2.3 — авария"],
      explain: "П. 9.2 ДК запрещает ставить транспорт на проезжей части вторым и более рядом, параллельно уже стоящему. Штраф: 500 exp.",
      doc: "Дорожный Кодекс",
    },
    {
      id: "sc_dk_82_overtake",
      topic: "Дорожный Кодекс",
      meta: "RP-ситуация • Дорожный Кодекс",
      question: "Водитель обогнал машину прямо на пешеходном переходе. Разрешён ли такой манёвр и какое наказание?",
      answer: "Запрещён — штраф 500 exp по п. 8.2 ДК",
      wrong: ["Разрешён при отсутствии пешеходов", "Запрещён — штраф 1500 exp и эвакуация", "Разрешён только в дневное время"],
      explain: "П. 8.2 ДК запрещает обгон на пешеходных переходах, мостах, при повороте налево, на опасных поворотах и спецтранспорта с маячками. Штраф: 500 exp.",
      doc: "Дорожный Кодекс",
    },
    {
      id: "sc_dk_110_stop",
      topic: "Дорожный Кодекс",
      meta: "RP-ситуация • Дорожный Кодекс",
      question: "Сколько максимум длится остановка по Дорожному Кодексу, прежде чем она начнёт считаться парковкой?",
      answer: "Не более 3 минут",
      wrong: ["Не более 1 минуты", "Не более 10 минут", "Не более 15 минут"],
      explain: "Согласно п. 1.10 ДК остановка длится не более трёх минут; больший срок расценивается как парковка.",
      doc: "Дорожный Кодекс",
    },
    {
      id: "sc_dk_19_side",
      topic: "Дорожный Кодекс",
      meta: "RP-ситуация • Дорожный Кодекс",
      question: "Какое движение установлено в штате PEIL по Дорожному Кодексу?",
      answer: "Правостороннее",
      wrong: ["Левостороннее", "Смешанное в зависимости от города", "Не регулируется"],
      explain: "Согласно п. 1.9 ДК в штате PEIL движение является правосторонним.",
      doc: "Дорожный Кодекс",
    },
    {
      id: "sc_dk_21_docs",
      topic: "Дорожный Кодекс",
      meta: "RP-ситуация • Дорожный Кодекс",
      question: "Водитель отказался предъявить водительские права сотруднику правоохранительных органов по первому требованию. Какой штраф по ДК?",
      answer: "500 exp по п. 2.1",
      wrong: ["750 exp по п. 2.3", "1000 exp по п. 1.8", "1500 exp по п. 9.3"],
      explain: "П. 2.1 ДК обязывает предъявить водительские права по первому требованию сотрудника; штраф 500 exp.",
      doc: "Дорожный Кодекс",
    },
    {
      id: "sc_dk_23_crash",
      topic: "Дорожный Кодекс",
      meta: "RP-ситуация • Дорожный Кодекс",
      question: "После аварии водитель сразу уехал с места ДТП, не дожидаясь оформления. Какой штраф предусмотрен п. 2.3 ДК?",
      answer: "750 exp",
      wrong: ["500 exp", "1000 exp", "1500 exp"],
      explain: "По п. 2.3 ДК при аварии водитель обязан остановиться и не трогаться с места; штраф 750 exp.",
      doc: "Дорожный Кодекс",
    },
    {
      id: "sc_dk_18_heavy",
      topic: "Дорожный Кодекс",
      meta: "RP-ситуация • Дорожный Кодекс",
      question: "В ДТП столкнулись три автомобиля и пострадали более двух гражданских. Как квалифицируется авария и какой штраф?",
      answer: "Тяжёлое ДТП — штраф 1000 exp",
      wrong: ["Лёгкое ДТП — штраф 500 exp", "Нарушение парковки — штраф 1500 exp", "Нарушение обгона — штраф 500 exp"],
      explain: "П. 1.8 ДК определяет тяжёлое ДТП как столкновение 2+ автомобилей с более чем 2 гражданскими участниками; штраф 1000 exp.",
      doc: "Дорожный Кодекс",
    },
    {
      id: "sc_dk_17_light",
      topic: "Дорожный Кодекс",
      meta: "RP-ситуация • Дорожный Кодекс",
      question: "Один водитель на пустой дороге не справился с управлением и врезался в столб. Как классифицируется такое ДТП?",
      answer: "Лёгкое ДТП — штраф 500 exp",
      wrong: ["Тяжёлое ДТП — штраф 1000 exp", "Без штрафа, если авто на ходу", "Уголовное преступление"],
      explain: "По п. 1.7 ДК столкновение с объектом при участии не более одного человека — лёгкое ДТП, штраф 500 exp.",
      doc: "Дорожный Кодекс",
    },
    {
      id: "sc_dk_91_left",
      topic: "Дорожный Кодекс",
      meta: "RP-ситуация • Дорожный Кодекс",
      question: "Разрешена ли остановка и стоянка на левой стороне дороги внутри населённого пункта?",
      answer: "Да, согласно примечанию к п. 9.1 ДК",
      wrong: ["Нет, строго запрещена везде", "Только грузовым автомобилям", "Только для сотрудников полиции"],
      explain: "Примечание к п. 9.1 ДК: в населённых пунктах остановка и стоянка разрешаются на левой стороне дороги.",
      doc: "Дорожный Кодекс",
    },
    {
      id: "sc_uk_62_murder",
      topic: "Уголовный Кодекс",
      meta: "RP-ситуация • Уголовный Кодекс",
      question: "Какое наказание предусмотрено ст. 6.2 ч. 1 УК за умышленное убийство человека?",
      answer: "30 месяцев лишения свободы",
      wrong: ["15 месяцев лишения свободы", "25 месяцев лишения свободы", "40 месяцев лишения свободы"],
      explain: "Ст. 6.2 ч. 1 УК: умышленное причинение смерти другому человеку наказывается 30 месяцами лишения свободы.",
      doc: "Уголовный Кодекс",
    },
    {
      id: "sc_uk_62_neg",
      topic: "Уголовный Кодекс",
      meta: "RP-ситуация • Уголовный Кодекс",
      question: "Человек погиб в результате причинения смерти по неосторожности или в состоянии аффекта. Какой срок по ст. 6.2 ч. 2 УК?",
      answer: "25 месяцев лишения свободы",
      wrong: ["10 месяцев лишения свободы", "30 месяцев лишения свободы", "40 месяцев лишения свободы"],
      explain: "По ст. 6.2 ч. 2 УК причинение смерти по неосторожности / в состоянии аффекта наказывается 25 месяцами лишения свободы.",
      doc: "Уголовный Кодекс",
    },
    {
      id: "sc_uk_63_aggr",
      topic: "Уголовный Кодекс",
      meta: "RP-ситуация • Уголовный Кодекс",
      question: "Преступник убил двоих гражданских сразу. Какая статья УК и какой срок заключения?",
      answer: "Ст. 6.3 — 40 месяцев лишения свободы",
      wrong: ["Ст. 6.2 ч. 1 — 30 месяцев", "Ст. 6.1 ч. 2 — 15 месяцев", "Ст. 6.6 — 15 месяцев"],
      explain: "Ст. 6.3 УК: тяжкое убийство (двух или более лиц либо в связи со служебной деятельностью) — 40 месяцев лишения свободы.",
      doc: "Уголовный Кодекс",
    },
    {
      id: "sc_uk_61_gbh",
      topic: "Уголовный Кодекс",
      meta: "RP-ситуация • Уголовный Кодекс",
      question: "Какой срок предусматривает ст. 6.1 ч. 2 УК за умышленное нанесение особо тяжких телесных повреждений?",
      answer: "15 месяцев лишения свободы",
      wrong: ["10 месяцев лишения свободы", "25 месяцев лишения свободы", "30 месяцев лишения свободы"],
      explain: "Ст. 6.1 ч. 2 УК устанавливает 15 месяцев лишения свободы за умышленное нанесение особо тяжких телесных повреждений.",
      doc: "Уголовный Кодекс",
    },
    {
      id: "sc_uk_52_choice",
      topic: "Уголовный Кодекс",
      meta: "RP-ситуация • Уголовный Кодекс",
      question: "По статье УК предусмотрены либо срок, либо штраф. Кто выбирает вид наказания при отсутствии прокурора, суда и ордера?",
      answer: "Задержанный при условии немедленной оплаты штрафа",
      wrong: ["Любой офицер полиции на месте", "Всегда назначается максимальный срок", "Выбирается случайным образом"],
      explain: "По ст. 5.2 ч. 1.3 УК задержанный сам выбирает срок или штраф при условии немедленной оплаты штрафа.",
      doc: "Уголовный Кодекс",
    },
    {
      id: "sc_uk_12_analogy",
      topic: "Уголовный Кодекс",
      meta: "RP-ситуация • Уголовный Кодекс",
      question: "Допускается ли применение уголовного закона по аналогии согласно ст. 1.2 ч. 2 УК?",
      answer: "Нет, не допускается",
      wrong: ["Да, по решению офицера", "Да, в период красного кода", "Только против членов мафии"],
      explain: "Ст. 1.2 ч. 2 УК (принцип законности): применение уголовного закона по аналогии не допускается.",
      doc: "Уголовный Кодекс",
    },
    {
      id: "sc_ak_presump",
      topic: "Административный Кодекс",
      meta: "RP-ситуация • Административный Кодекс",
      question: "Обязан ли гражданин сам доказывать свою невиновность по административному делу (ст. 1.5 ч. 3 АК)?",
      answer: "Нет, кроме случаев, прямо указанных в законе",
      wrong: ["Да, всегда обязан", "Обязан только без адвоката", "Обязан в присутствии губернатора"],
      explain: "По ст. 1.5 ч. 3 АК презумпция невиновности освобождает лицо от обязанности доказывать свою невиновность, если иное не установлено нормой Особенной части.",
      doc: "Административный Кодекс",
    },
    {
      id: "sc_pk_13_pay",
      topic: "Процессуальный Кодекс",
      meta: "RP-ситуация • Процессуальный Кодекс",
      question: "Как должен поступить сотрудник на финальном этапе задержания (п. 13 ПК), если задержанный оплатил штраф по статье с альтернативой?",
      answer: "Освободить задержанного после оплаты штрафа",
      wrong: ["Всё равно посадить в КПЗ на половину срока", "Выписать второй штраф сверху", "Передать его в мафию"],
      explain: "П. 13 ПК: поместить в КПЗ на срок по УК либо выписать штраф в пределах статьи и освободить после оплаты.",
      doc: "Процессуальный Кодекс",
    },
    {
      id: "sc_mafia_chase",
      topic: "Правила Мафии",
      meta: "RP-ситуация • Правила Мафии",
      question: "Во время погони в красной зоне полицейский первым открыл огонь по члену мафии из огнестрельного оружия. Может ли мафия убить его?",
      answer: "Да, согласно п. m2.06",
      wrong: ["Нет, убивать полицию запрещено всегда", "Только если рядом лидер мафии", "Только ночью при горящих фонарях"],
      explain: "П. m2.06 разрешает мафии убить полицейского при погоне в красной зоне, если первый выстрел из огнестрельного оружия совершил госслужащий.",
      doc: "Правила Мафии",
    },
    {
      id: "sc_mafia_bariga",
      topic: "Правила Мафии",
      meta: "RP-ситуация • Правила Мафии",
      question: "Игрок на роли «Барыга» решил в одиночку ограбить прохожего без участия мафии. Разрешено ли это?",
      answer: "Запрещено по п. m2.07",
      wrong: ["Разрешено в красных зонах", "Разрешено при наличии маски", "Разрешено днём"],
      explain: "П. m2.07 Правил Мафии запрещает барыгам грабить без мафии.",
      doc: "Правила Мафии",
    },
    {
      id: "sc_mafia_bank",
      topic: "Правила Мафии",
      meta: "RP-ситуация • Правила Мафии",
      question: "Мафия без согласования с администрацией решила устроить ограбление банка или рейд. Допустимо ли это?",
      answer: "Запрещено по п. m2.08",
      wrong: ["Разрешено при онлайне от 3 человек", "Разрешено ночью", "Разрешено с одобрения полиции"],
      explain: "П. m2.08 запрещает устраивать рейды и ограбление банка без разрешения администрации.",
      doc: "Правила Мафии",
    },
    {
      id: "sc_mafia_road",
      topic: "Правила Мафии",
      meta: "RP-ситуация • Правила Мафии",
      question: "Бандиты полностью перегородили трассу автомобилями, чтобы грабить проезжающих. Что гласит п. m2.12?",
      answer: "Перекрывать дороги для ограблений запрещено",
      wrong: ["Разрешено, если вас минимум четверо", "Разрешено только на мостах", "Разрешено до приезда полиции"],
      explain: "П. m2.12 прямо запрещает перекрывать дороги для ограблений.",
      doc: "Правила Мафии",
    },
    {
      id: "sc_mafia_govcar",
      topic: "Правила Мафии",
      meta: "RP-ситуация • Правила Мафии",
      question: "Может ли мафия угнать полицейский или военный транспорт без разрешения администрации?",
      answer: "Нет — запрещено по п. m2.09",
      wrong: ["Да, во время погони", "Да, если водитель вышел из игры", "Да, ночью"],
      explain: "П. m2.09 запрещает угонять государственный транспорт без разрешения администрации.",
      doc: "Правила Мафии",
    },
    {
      id: "sc_mafia_notes",
      topic: "Правила Мафии",
      meta: "RP-ситуация • Правила Мафии",
      question: "Барыга решил бесплатно раздать игрокам записки из своего кита. Нарушает ли он Правила Мафии?",
      answer: "Да — запрещено по п. m2.11",
      wrong: ["Нет, это добрый жест", "Можно раздавать только новичкам", "Можно раздавать на спавне"],
      explain: "П. m2.11 запрещает барыгам бесплатно раздавать записки из кита.",
      doc: "Правила Мафии",
    },
    {
      id: "sc_pol_rps",
      topic: "Правила Полиции",
      meta: "RP-ситуация • Полиция",
      question: "Офицер полиции хочет использовать команду /rps на чужой машине без согласия владельца. Можно ли это?",
      answer: "Запрещено по п. p06",
      wrong: ["Разрешено на всех парковках", "Разрешено только при погоне", "Разрешено без ограничений"],
      explain: "П. p06 Правил Полиции запрещает использовать /rps без разрешения владельца ТС.",
      doc: "Правила Полиции",
    },
    {
      id: "sc_pol_shoot",
      topic: "Правила Полиции",
      meta: "RP-ситуация • Полиция",
      question: "В каком случае сотруднику полиции разрешено участвовать в перестрелке по п. p07?",
      answer: "По запросу поддержки от Гвардии/SWAT или с начала в кооперации с ними",
      wrong: ["Всегда в одиночку в красной зоне", "Только для самообороны на трассе", "Только днём возле мэрии"],
      explain: "По п. p07 полиция участвует в перестрелках только при запросе поддержки от Гвардии/SWAT либо с самого начала в кооперации с ними.",
      doc: "Правила Полиции",
    },
    {
      id: "sc_pol_nrp",
      topic: "Правила Полиции",
      meta: "RP-ситуация • Полиция",
      question: "На сервере нет администрации, а игрок явно нарушает NRP. Как разрешено поступить полиции по п. p08?",
      answer: "Арестовать и посадить вдали от тюрьмы, но не убивать",
      wrong: ["Расстрелять на месте без разбора", "Отпустить без действий", "Передать его мафии"],
      explain: "П. p08 запрещает убивать нон-рпшников; разрешается арестовать (посадить вдали от тюрьмы), если администрации нет.",
      doc: "Правила Полиции",
    },
    {
      id: "sc_pol_release",
      topic: "Правила Полиции",
      meta: "RP-ситуация • Полиция",
      question: "Полицейский по дружбе снял розыск и выпустил знакомого из тюрьмы без процессуальных действий. Что нарушено?",
      answer: "Пункт p09 Правил Полиции",
      wrong: ["Пункт p06 Правил Полиции", "Пункт s06 Правил SWAT", "Пункт d01 Правил Медиков"],
      explain: "П. p09 запрещает выпуск из тюрьмы или снятие розыска без процессуальных действий и законных оснований.",
      doc: "Правила Полиции",
    },
    {
      id: "sc_swat_civ",
      topic: "Правила SWAT",
      meta: "RP-ситуация • SWAT",
      question: "Боец SWAT застрелил безоружного гражданского без крайней необходимости. Какой пункт нарушен?",
      answer: "Пункт s06 Правил SWAT",
      wrong: ["Пункт p07 Правил Полиции", "Пункт d02 Правил Медиков", "Пункт c05 Правил каптов"],
      explain: "П. s06 Правил SWAT запрещает убивать гражданских без крайней необходимости.",
      doc: "Правила SWAT",
    },
    {
      id: "sc_ems_ins",
      topic: "Правила Медиков",
      meta: "RP-ситуация • Медики",
      question: "У пациента есть действующая медицинская страховка. Сколько медик должен взять за лечение по п. d01?",
      answer: "Бесплатно (0 exp)",
      wrong: ["250 exp", "500 exp", "1000 exp"],
      explain: "П. d01 Правил Медиков: если у человека есть мед. страховка, лечение оказывается бесплатно.",
      doc: "Правила Медиков",
    },
    {
      id: "sc_ems_max",
      topic: "Правила Медиков",
      meta: "RP-ситуация • Медики",
      question: "Какая максимальная стоимость лечения установлена п. d02 Правил Медиков?",
      answer: "500 exp",
      wrong: ["250 exp", "750 exp", "1000 exp"],
      explain: "Согласно п. d02 Правил Медиков максимальная стоимость лечения составляет 500 exp.",
      doc: "Правила Медиков",
    },
    {
      id: "sc_ems_car",
      topic: "Правила Медиков",
      meta: "RP-ситуация • Медики",
      question: "Где обязан оставить фракционный автомобиль медик перед выходом с сервера (п. d03)?",
      answer: "На парковке одной из больниц (Монтегю или Стратфорд)",
      wrong: ["На ближайшей обочине", "Возле полицейского участка", "Где угодно вне красной зоны"],
      explain: "П. d03 требует перед выходом оставлять фракционный транспорт на парковке больницы г. Монтегю или Стратфорд.",
      doc: "Правила Медиков",
    },
    {
      id: "sc_kapt_online",
      topic: "Банки/Капты/Аирдропы/PVP",
      meta: "RP-ситуация • Капты",
      question: "Сколько минимум человек должно быть онлайн со стороны каждой фракции для проведения капта (п. c03)?",
      answer: "От 3 человек с каждой стороны",
      wrong: ["От 1 человека", "От 2 человек", "От 5 человек"],
      explain: "По п. c03 капты проводятся при онлайне от 3-х человек со стороны обеих фракций и при онлайне лидеров (c01).",
      doc: "Банки/Капты/Аирдропы/PVP",
    },
    {
      id: "sc_kapt_cd",
      topic: "Банки/Капты/Аирдропы/PVP",
      meta: "RP-ситуация • Капты",
      question: "Какое минимальное время (КД) установлено между каптами по п. c06 и разрешён ли на капте бронированный транспорт?",
      answer: "30 минут, бронированный транспорт запрещён (c05)",
      wrong: ["10 минут, бронированный транспорт разрешён", "60 минут, бронетранспорт разрешён для лидера", "15 минут, без ограничений по транспорту"],
      explain: "П. c06 устанавливает интервал 30 минут между каптами, а п. c05 запрещает находиться в бронированном транспорте во время капта.",
      doc: "Банки/Капты/Аирдропы/PVP",
    },
    {
      id: "sc_raid_barricade",
      topic: "Рейды/обыски",
      meta: "RP-ситуация • Рейды",
      question: "Какие из следующих оснований дают право на обыск/рейд частной собственности?",
      answer: "Наводка на особо опасного преступника, заложник-госслужащий или видимый нелегал",
      wrong: ["Личная неприязнь к владельцу", "Обычное отсутствие ответа в голосовой чат", "Просьба случайного прохожего без улик"],
      explain: "По правилам рейдов/обысков основаниями являются наводка на ООП, взятие заложника, расследование с одобрением куратора, баррикадирование/тонировка окон, видимый нелегал или укрытие подозреваемого.",
      doc: "Рейды/обыски",
    },
  ];

  const QUIZ_TOPICS = [
    "Все",
    "RP-ситуации",
    "Общие правила",
    "Общая терминология",
    "Уголовный Кодекс",
    "Административный Кодекс",
    "Процессуальный Кодекс",
    "Дорожный Кодекс",
    "Устав Полиции/SWAT",
    "Правила Полиции",
    "Правила SWAT",
    "Устав Гвардии",
    "Правила Гвардии",
    "Устав Медиков",
    "Правила Медиков",
    "Устав Охраны",
    "Правила Мафии",
    "Банки/Капты/Аирдропы/PVP",
    "Рейды/обыски",
    'Закон "О закрытых и охраняемых территориях"',
    'Закон "Об обороте вооружения"',
    "Конституция",
    "Обязанности лидеров",
    "Команды игроков",
  ];

  function countAvailableQuizQuestions(cat) {
    const scCount = QUIZ_SCENARIOS.filter((s) => cat === "Все" || cat === "RP-ситуации" || s.topic === cat).length;
    if (cat === "RP-ситуации") return scCount;
    const allRulesPool = DATA.rules.filter((r) => r.k && r.b && r.b.length >= 25 && r.b.length <= 450);
    const filtered = cat === "Все" ? allRulesPool : allRulesPool.filter((r) => r.p === cat);
    let dyn = 0;
    for (const r of filtered) {
      let types = 1;
      if (r.n && r.n.length >= 6 && r.n.length <= 120 && !/^ч\.\s*\d/i.test(r.n.trim())) types++;
      if (/\b(?:запрещено|запрещается|разрешено|разрешается)\b/i.test(r.b)) types++;
      if (filtered.length >= 5) types++;
      dyn += Math.min(types, 2);
    }
    return scCount + dyn;
  }

  function initQuizOptions() {
    const sel = $("quizCatSelect");
    sel.innerHTML = QUIZ_TOPICS
      .filter((p) => p === "Все" || p === "RP-ситуации" || PAGES_BY_TITLE.has(p))
      .map((p) => `<option value="${esc(p)}">${esc(p)}</option>`)
      .join("");
    updateQuizBestLabel();
  }

  function updateQuizBestLabel() {
    const cat = $("quizCatSelect").value || "Все";
    const best = state.quizBest[cat];
    const avail = DATA && DATA.rules ? countAvailableQuizQuestions(cat) : 0;
    const availTxt = avail > 0 ? `Доступно вопросов: ${avail}` : "";
    const bestTxt = best
      ? `Лучший результат по теме «${cat}»: ${best}%`
      : "Эта тема ещё не проходилась";
    $("quizBestLbl").textContent = [availTxt, bestTxt].filter(Boolean).join(" • ");
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function escapeRegExp(s) {
    return String(s || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function scrubRulePrompt(rule, { hideCode = true, hidePun = true, hideTermName = false } = {}) {
    let text = String(rule.b || "").trim();
    // Strip leading "1.05.", "Пункт 1.05 —", "ст. 6.2 ч. 1", "t1.", "m2.14"
    text = text.replace(/^(?:пункт|статья|ст\.?|п\.?)\s*\d+(?:\.\d+)*(?:\s*ч\.?\s*\d+)?[\s.:—–-]*/i, "");
    text = text.replace(/^[a-z]{1,4}\d+(?:\.\d+)*[\s.:—–-]+/i, "");
    text = text.replace(/^\d+(?:\.\d+)+[\s.:—–-]+/, "");
    // Strip leading "DM (Death Match) —" or "RPK —"
    if (hideTermName || (rule.p === "Общая терминология" && rule.k)) {
      text = text.replace(/^[A-ZА-Я]{2,6}\s*(?:\([^)]+\))?\s*[—–-]\s*/i, "");
    }
    // Strip trailing inline punishments like "(бан от 1 дня)" or "(от 1 варна)"
    if (hidePun) {
      text = text.replace(/\s*\([^)]*(?:варн|бан|кик|деморган|мут|лишени|штраф|выговор|сут|час|дн)[^)]*\)\s*[;.]?$/gi, "");
      text = text.replace(/\s*наказание\s*:.*$/i, "");
      text = text.replace(/\s*санкци[яи]\s*:.*$/i, "");
    }
    // Mask any leftover explicit code or term abbreviation
    if (hideCode && rule.k && rule.k.length >= 2) {
      const codeRe = new RegExp(`(^|[^a-zа-яё0-9_])${escapeRegExp(rule.k)}(?=$|[^a-zа-яё0-9_])`, "gi");
      text = text.replace(codeRe, "$1[…]");
    }
    text = text.replace(/\s+/g, " ").replace(/[;]+$/, "").trim();
    if (text.length > 260) text = text.slice(0, 260).replace(/\s+\S*$/, "") + "…";
    // Capitalize first letter nicely
    if (text) text = text.charAt(0).toUpperCase() + text.slice(1);
    return text;
  }

  function hasOptionCollision(prompt, answerLabel) {
    const pn = normalizeText(prompt);
    const an = normalizeText(answerLabel).replace(/^\[|\]$/g, "").trim();
    if (!an || an.length < 3) return false;
    // Ignore generic short words like "пункт"
    if (an.length >= 4 && pn.includes(an)) return true;
    return false;
  }

  function pickUniqueDistractors(candidates, excludeNorms, labelFn, needed = 3) {
    const out = [];
    const seen = new Set(excludeNorms);
    for (const c of shuffle(candidates)) {
      const lbl = String(labelFn(c) || "").trim();
      const norm = normalizeText(lbl);
      if (!lbl || seen.has(norm)) continue;
      seen.add(norm);
      out.push(lbl);
      if (out.length >= needed) break;
    }
    return out;
  }

  function buildDynamicQuestion(target, sameDocPool, allPool, forcedType = null) {
    const cleanBody = scrubRulePrompt(target, { hideCode: true, hidePun: true, hideTermName: true });
    if (!cleanBody || cleanBody.length < 22) return null;

    const types = [];
    if (forcedType) {
      types.push(forcedType);
    } else {
      if (target.p === "Общая терминология" && /^[A-Z]{2,5}$/.test(target.k || "")) {
        types.push("term", "term");
      }
      if (target.n && target.n.length >= 6 && target.n.length <= 120 && !/^ч\.\s*\d/i.test(target.n.trim())) types.push("punishment");
      if (target.k && target.k.length >= 2 && sameDocPool.length >= 5) types.push("code", "reverse");
      if (/\b(?:запрещено|запрещается|разрешено|разрешается)\b/i.test(cleanBody)) types.push("allow_deny");
    }

    for (const qtype of shuffle(types)) {
      // 1) Угадай RP-термин (без спойлера самого названия!)
      if (qtype === "term") {
        const termPool = allPool.filter((r) => r.p === "Общая терминология" && /^[A-Z]{2,5}$/.test(r.k || "") && r.u !== target.u);
        const ansLabel = target.t && target.t.length < 40 ? target.t : target.k;
        if (hasOptionCollision(cleanBody, target.k) || hasOptionCollision(cleanBody, ansLabel)) continue;
        const wrongs = pickUniqueDistractors(
          termPool,
          [normalizeText(ansLabel), normalizeText(target.k)],
          (r) => (r.t && r.t.length < 40 ? r.t : r.k),
          3
        );
        if (wrongs.length === 3) {
          return {
            qid: `term:${target.u}`,
            meta: "Угадай термин RP",
            question: `Какому RP-термину соответствует определение:\n«${cleanBody}»?`,
            options: shuffle([{ label: ansLabel, correct: true }, ...wrongs.map((l) => ({ label: l, correct: false }))]),
            explain: `${ansLabel} — ${cleanBody}${target.n ? ` • Наказание: ${target.n}` : ""}`,
            rule: target,
          };
        }
      }

      // 2) Угадай наказание (без кода и без наказания в вопросе!)
      if (qtype === "punishment") {
        const ansPun = (target.n || "").trim();
        if (!ansPun || ansPun.length < 6 || ansPun.length > 120 || /^ч\.\s*\d/i.test(ansPun)) continue;
        if (hasOptionCollision(cleanBody, ansPun)) continue;
        const punPool = allPool.filter(
          (r) => r.n && r.n.length >= 6 && r.n.length <= 120 && !/^ч\.\s*\d/i.test(r.n.trim()) && normalizeText(r.n) !== normalizeText(ansPun)
        );
        const wrongs = pickUniqueDistractors(punPool, [normalizeText(ansPun)], (r) => r.n.trim(), 3);
        if (wrongs.length === 3) {
          return {
            qid: `pun:${target.u}`,
            meta: `Какое наказание • ${target.p}`,
            question: `Какое наказание предусмотрено за нарушение:\n«${cleanBody}»?`,
            options: shuffle([{ label: ansPun, correct: true }, ...wrongs.map((l) => ({ label: l, correct: false }))]),
            explain: `[${target.k}] (${target.p}) — ${ansPun}`,
            rule: target,
          };
        }
      }

      // 3) Разрешено или запрещено? (маскируем сам глагол)
      if (qtype === "allow_deny") {
        const isDeny = /\b(?:запрещено|запрещается)\b/i.test(cleanBody);
        const masked = cleanBody.replace(/\b(?:запрещено|запрещается|разрешено|разрешается)\b/gi, "[ … ]");
        if (masked === cleanBody || masked.length < 22) continue;
        const ans = isDeny ? "Запрещено" : "Разрешено";
        const other = isDeny ? "Разрешено" : "Запрещено";
        return {
          qid: `ad:${target.u}`,
          meta: `Разрешено или запрещено • ${target.p}`,
          question: `Определи пропуск в правиле:\n«${masked}»`,
          options: shuffle([
            { label: ans, correct: true },
            { label: other, correct: false },
            { label: "Не регулируется правилами", correct: false },
            { label: "Зависит только от решения игрока", correct: false },
          ]),
          explain: `Верно: «${ans}». [${target.k}] ${target.p}${target.n ? ` • Наказание: ${target.n}` : ""}`,
          rule: target,
        };
      }

      // 4) Угадай номер пункта (все 4 варианта из ОДНОГО документа, без кода в тексте!)
      if (qtype === "code") {
        const ansCode = target.k.trim();
        if (hasOptionCollision(cleanBody, ansCode)) continue;
        const wrongs = pickUniqueDistractors(
          sameDocPool.filter((r) => r.u !== target.u && r.k),
          [normalizeText(ansCode)],
          (r) => r.k.trim(),
          3
        );
        if (wrongs.length === 3) {
          return {
            qid: `code:${target.u}`,
            meta: `Найди номер пункта • ${target.p}`,
            question: `Какой пункт/статья в документе «${target.p}» гласит:\n«${cleanBody}»?`,
            options: shuffle([{ label: ansCode, correct: true }, ...wrongs.map((l) => ({ label: l, correct: false }))]),
            explain: `Верный пункт: [${ansCode}] (${target.p})${target.n ? ` • Наказание: ${target.n}` : ""}`,
            rule: target,
          };
        }
      }

      // 5) Обратный вопрос: дан код пункта → выбери правильную суть (без кодов в вариантах!)
      if (qtype === "reverse") {
        const shortAns = cleanBody.length > 130 ? cleanBody.slice(0, 130).replace(/\s+\S*$/, "") + "…" : cleanBody;
        const wrongs = pickUniqueDistractors(
          sameDocPool.filter((r) => r.u !== target.u && r.b && r.b.length >= 25),
          [normalizeText(shortAns)],
          (r) => {
            const c = scrubRulePrompt(r, { hideCode: true, hidePun: true, hideTermName: true });
            return c.length > 130 ? c.slice(0, 130).replace(/\s+\S*$/, "") + "…" : c;
          },
          3
        );
        if (wrongs.length === 3) {
          return {
            qid: `rev:${target.u}`,
            meta: `Обратный вопрос • ${target.p}`,
            question: `Что устанавливает пункт [${target.k}] в документе «${target.p}»?`,
            options: shuffle([{ label: shortAns, correct: true }, ...wrongs.map((l) => ({ label: l, correct: false }))]),
            explain: `[${target.k}] (${target.p}) — ${cleanBody}`,
            rule: target,
          };
        }
      }
    }
    return null;
  }

  function startQuiz() {
    const cat = $("quizCatSelect").value || "Все";
    const count = Number($("quizCountSelect").value || 10);
    const seenArr = Array.isArray(state.quizSeenIds) ? state.quizSeenIds : [];
    const seenSet = new Set(seenArr);

    // 1) Collect matching curated RP scenarios
    const scenarioMatches = QUIZ_SCENARIOS
      .filter((s) => cat === "Все" || cat === "RP-ситуации" || s.topic === cat)
      .map((s) => ({
        qid: s.id,
        meta: s.meta,
        question: s.question,
        options: shuffle([{ label: s.answer, correct: true }, ...s.wrong.map((w) => ({ label: w, correct: false }))]),
        explain: s.explain,
        rule: { p: s.doc, u: "", k: "" },
      }));

    // 2) Collect dynamic questions from rules.json
    const dynamicPool = [];
    if (cat !== "RP-ситуации") {
      const allRulesPool = DATA.rules.filter((r) => r.k && r.b && r.b.length >= 25 && r.b.length <= 450);
      const filteredRules = cat === "Все" ? allRulesPool : allRulesPool.filter((r) => r.p === cat);
      const byDoc = new Map();
      for (const r of allRulesPool) {
        if (!byDoc.has(r.p)) byDoc.set(r.p, []);
        byDoc.get(r.p).push(r);
      }

      // Prioritize unseen rules first so every attempt feels fresh!
      const unseen = shuffle(filteredRules.filter((r) => !seenSet.has(r.u)));
      const seen = shuffle(filteredRules.filter((r) => seenSet.has(r.u)));
      const ordered = [...unseen, ...seen];

      // Pass 1: one question per rule
      const usedQids = new Set();
      for (const r of ordered) {
        if (dynamicPool.length >= Math.max(count * 2, 260)) break;
        const q = buildDynamicQuestion(r, byDoc.get(r.p) || filteredRules, allRulesPool);
        if (q && !usedQids.has(q.qid)) {
          usedQids.add(q.qid);
          dynamicPool.push(q);
        }
      }

      // Pass 2: if user picked 100/200 in a smaller topic, generate distinct alternate formats
      if (dynamicPool.length < count) {
        for (const qtype of ["punishment", "allow_deny", "code", "reverse", "term"]) {
          for (const r of ordered) {
            if (dynamicPool.length >= count + 40) break;
            const q = buildDynamicQuestion(r, byDoc.get(r.p) || filteredRules, allRulesPool, qtype);
            if (q && !usedQids.has(q.qid)) {
              usedQids.add(q.qid);
              dynamicPool.push(q);
            }
          }
          if (dynamicPool.length >= count + 40) break;
        }
      }
    }

    // Mix scenarios (~30%) and dynamic questions (~70%) evenly, prioritizing unseen IDs!
    let combined;
    if (cat === "RP-ситуации") {
      combined = [...shuffle(scenarioMatches.filter((q) => !seenSet.has(q.qid))), ...shuffle(scenarioMatches.filter((q) => seenSet.has(q.qid)))];
    } else if (scenarioMatches.length && dynamicPool.length) {
      const freshSc = shuffle(scenarioMatches.filter((q) => !seenSet.has(q.qid)));
      const oldSc = shuffle(scenarioMatches.filter((q) => seenSet.has(q.qid)));
      const freshDyn = shuffle(dynamicPool.filter((q) => !seenSet.has(q.qid)));
      const oldDyn = shuffle(dynamicPool.filter((q) => seenSet.has(q.qid)));
      const scTarget = Math.min(scenarioMatches.length, Math.max(1, Math.round(count * 0.3)));
      const scPick = [...freshSc, ...oldSc].slice(0, scTarget);
      const dynPick = [...freshDyn, ...oldDyn].slice(0, Math.max(0, count - scPick.length));
      combined = [...shuffle([...scPick, ...dynPick]), ...freshDyn, ...oldDyn, ...freshSc, ...oldSc];
    } else {
      const allCandidates = [...scenarioMatches, ...dynamicPool];
      combined = [...shuffle(allCandidates.filter((q) => !seenSet.has(q.qid))), ...shuffle(allCandidates.filter((q) => seenSet.has(q.qid)))];
    }

    // Deduplicate by prompt text
    const finalQs = [];
    const usedPrompts = new Set();
    for (const q of combined) {
      const pk = normalizeText(q.question);
      if (usedPrompts.has(pk)) continue;
      usedPrompts.add(pk);
      finalQs.push(q);
      if (finalQs.length >= count) break;
    }

    if (finalQs.length < 3) {
      toast("Недостаточно вопросов в этой теме");
      return;
    }

    // Save seen IDs (keep last 350 so 200-question marathons stay fresh next time too)
    const nextSeen = [...new Set([...finalQs.map((q) => q.qid), ...finalQs.map((q) => q.rule?.u).filter(Boolean), ...seenArr])].slice(0, 350);
    state.quizSeenIds = nextSeen;
    saveState();

    quizState = { cat, questions: shuffle(finalQs), idx: 0, score: 0, answered: false, mistakes: [] };
    $("quizSetupPanel").style.display = "none";
    $("quizResultPanel").style.display = "none";
    $("quizRunPanel").style.display = "block";
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const q = quizState.questions[quizState.idx];
    const total = quizState.questions.length;
    quizState.answered = false;
    $("quizProgress").style.width = `${(quizState.idx / total) * 100}%`;
    $("quizStepLbl").textContent = `Вопрос ${quizState.idx + 1} / ${total}`;
    $("quizScoreLbl").textContent = `Верно: ${quizState.score}`;
    $("quizQMeta").textContent = q.meta;
    $("quizQText").textContent = q.question;
    $("quizExplain").style.display = "none";
    $("quizNextBtn").style.display = "none";

    const host = $("quizOptions");
    const letters = ["A", "B", "C", "D"];
    host.innerHTML = q.options
      .map((opt, i) => `<button class="quiz-opt" data-opt="${i}"><strong style="color:var(--accent); margin-right:6px;">${letters[i] || i + 1}.</strong>${esc(opt.label)}</button>`)
      .join("");
    host.querySelectorAll(".quiz-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (quizState.answered) return;
        quizState.answered = true;
        const pick = Number(btn.dataset.opt);
        const isOk = q.options[pick].correct;
        const rightOpt = q.options.find((o) => o.correct);
        if (isOk) {
          quizState.score++;
        } else {
          quizState.mistakes.push({
            question: q.question,
            picked: q.options[pick].label,
            correct: rightOpt?.label || "",
            explain: q.explain,
            doc: q.rule?.p || "",
            uid: q.rule?.u || "",
          });
        }
        host.querySelectorAll(".quiz-opt").forEach((b, bi) => {
          b.disabled = true;
          if (q.options[bi].correct) b.classList.add("correct");
          else if (bi === pick && !isOk) b.classList.add("wrong");
        });
        $("quizScoreLbl").textContent = `Верно: ${quizState.score}`;
        const exp = $("quizExplain");
        exp.style.display = "block";
        exp.innerHTML = `<div class="chip ${isOk ? "chip-accent" : ""}" style="border-radius:8px; padding:10px 13px; display:block; line-height:1.45;">
          ${isOk ? "✅ Верно!" : "❌ Неверно."} ${esc(q.explain)}
        </div>`;
        $("quizNextBtn").style.display = "inline-flex";
        $("quizNextBtn").textContent =
          quizState.idx + 1 < total ? "Далее →" : "Завершить тест";
      });
    });
  }

  function finishQuiz() {
    const total = quizState.questions.length;
    const pct = Math.round((quizState.score / total) * 100);
    if (!state.quizBest[quizState.cat] || pct > state.quizBest[quizState.cat]) {
      state.quizBest[quizState.cat] = pct;
      saveState();
    }
    let emoji = "📘", rank = "Новичок — стоит повторить правила";
    if (pct === 100) { emoji = "🏆"; rank = "Знаток устава и законов!"; }
    else if (pct >= 80) { emoji = "🥇"; rank = "Офицер — отличный результат!"; }
    else if (pct >= 60) { emoji = "🥈"; rank = "Кадет — уверенный уровень"; }
    else if (pct >= 40) { emoji = "🥉"; rank = "Гражданский — неплохое начало"; }

    $("quizRunPanel").style.display = "none";
    $("quizResultPanel").style.display = "block";
    $("quizResEmoji").textContent = emoji;
    $("quizResScore").textContent = `${quizState.score} из ${total} • ${pct}%`;
    $("quizResRank").textContent = rank;

    const mw = $("quizMistakesWrap");
    if (mw) {
      if (!quizState.mistakes.length) {
        mw.innerHTML = `<div style="text-align:center; color:var(--green); font-weight:700;">Ни одной ошибки — блестяще! 🎉</div>`;
      } else {
        mw.innerHTML = `<div style="font-size:14px; font-weight:700; color:var(--accent); margin-bottom:10px;">Разбор ошибок: ${quizState.mistakes.length}</div>` +
          quizState.mistakes
            .map(
              (m, idx) => `<div style="background:var(--bg-input); border:1px solid var(--border); border-radius:var(--radius-sm); padding:12px 14px; margin-bottom:10px;">
                <div style="font-weight:700; font-size:13.5px; margin-bottom:6px; white-space:pre-wrap;">${idx + 1}. ${esc(m.question)}</div>
                <div style="font-size:12.5px; color:var(--red-fg);">Твой ответ: ${esc(m.picked)}</div>
                <div style="font-size:12.5px; color:#86efac; margin-top:2px;">Верно: ${esc(m.correct)}</div>
                <div style="font-size:12px; color:var(--text-muted); margin-top:4px;">${esc(m.explain)}</div>
                ${m.doc ? `<button class="btn btn-sm btn-ghost" style="margin-top:8px;" data-quiz-open="${esc(m.doc)}" data-quiz-uid="${esc(m.uid)}">📄 Открыть: ${esc(m.doc)}</button>` : ""}
              </div>`
            )
            .join("");
        mw.querySelectorAll("[data-quiz-open]").forEach((b) => {
          b.addEventListener("click", () => openDoc(b.dataset.quizOpen, b.dataset.quizUid || null));
        });
      }
    }
    updateQuizBestLabel();
  }

  // Settings & Theme
  function applyTheme(themeId) {
    applyAppearance({ theme: themeId || "slate" });
    saveState();
  }

  // Auth Modal & Accounts
  function populateRankSelect(selectEl, factionId, selectedValue = "") {
    if (!selectEl) return;
    const fac = getFaction(factionId);
    if (!fac.ranks || !fac.ranks.length) {
      selectEl.innerHTML = `<option value="">Гражданский</option>`;
      return;
    }
    selectEl.innerHTML = `<option value="">— Выбери звание / должность —</option>` +
      fac.ranks.map((r) => `<option value="${esc(r)}">${esc(r)}</option>`).join("");
    if (selectedValue && fac.ranks.includes(selectedValue)) {
      selectEl.value = selectedValue;
    } else {
      selectEl.value = "";
    }
  }

  function populateFactionUI() {
    const sel = $("setUserFaction");
    if (sel) {
      sel.innerHTML = FACTIONS.map((f) => `<option value="${f.id}">${f.icon} ${esc(f.name)}</option>`).join("");
    }
    const appSel = $("applyFaction");
    if (appSel) {
      const nonCiv = FACTIONS.filter((f) => f.id !== "civilian");
      appSel.innerHTML = nonCiv.map((f) => `<option value="${f.id}">${f.icon} ${esc(f.name)}</option>`).join("");
      populateRankSelect($("applyRank"), appSel.value, "");
    }
  }

  function openAuthModal(tab = "login") {
    $("authError").classList.remove("show");
    $("authError").textContent = "";
    switchAuthTab(tab);
    $("authModal").classList.add("open");
    $("authModal").setAttribute("aria-hidden", "false");
    setTimeout(() => {
      if (tab === "login") $("loginNick").focus();
      else $("regNick").focus();
    }, 60);
  }

  function closeAuthModal() {
    $("authModal").classList.remove("open");
    $("authModal").setAttribute("aria-hidden", "true");
  }

  function switchAuthTab(tab) {
    document.querySelectorAll("[data-auth-tab]").forEach((b) => b.classList.toggle("active", b.dataset.authTab === tab));
    $("authLoginForm").style.display = tab === "login" ? "block" : "none";
    $("authRegForm").style.display = tab === "register" ? "block" : "none";
    $("authError").classList.remove("show");
  }

  function showAuthError(msg) {
    const el = $("authError");
    el.textContent = msg;
    el.classList.add("show");
  }

  function activateAccount(accId) {
    saveSessionId(accId);
    syncAdminFlag();
    state = loadState();
    buildSidebar();
    syncSettingsUI();
    renderHome();
    if (currentView === "favorites") renderFavorites();
  }

  async function logoutAccount() {
    if (sb) {
      try { await sb.auth.signOut(); } catch (_) {}
      accounts = {};
      applications = [];
    }
    saveSessionId("");
    syncAdminFlag();
    state = loadState();
    if (currentView === "admin") showView("home");
    buildSidebar();
    syncSettingsUI();
    renderHome();
    toast("Ты вышел из аккаунта");
  }

  function renderSettingsAccounts() {
    const isLogged = Boolean(currentUserId && accounts[currentUserId]);
    const fac = getFaction(state.faction);
    $("settingsLoginBtn").style.display = isLogged ? "none" : "inline-flex";
    $("settingsLogoutBtn").style.display = isLogged ? "inline-flex" : "none";
    $("setRankField").style.display = fac.id === "civilian" ? "none" : "flex";

    $("settingsAccountSummary").innerHTML = isLogged
      ? `<div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
          <span style="font-size:15px; font-weight:800;">${esc(state.userName)}</span>
          <span class="fac-badge" style="color:${fac.color}; border-color:${fac.color}55;">${fac.icon} ${esc(fac.name)}${state.rank ? " • " + esc(state.rank) : ""}</span>
        </div>`
      : `<div style="color:var(--text-muted); font-size:13px;">Сейчас активен гостевой режим со статусом <strong>Гражданский</strong>. Войди или зарегистрируйся, чтобы подать заявку на фракцию и сохранять избранное.</div>`;

    const stEl = $("accountStorageStatus");
    if (stEl) {
      stEl.textContent = sb ? "Аккаунт, избранное, заявки и скриншоты синхронизируются с облаком Supabase." : "";
      stEl.style.display = sb ? "block" : "none";
    }

    // Чужие аккаунты и удаление скрыты от обычных игроков
    const wrap = $("savedAccountsWrap");
    if (!isAdmin) {
      wrap.innerHTML = "";
      return;
    }
    const cnt = Object.keys(accounts).length;
    wrap.innerHTML = `<div style="font-size:12.5px; color:var(--accent);">🛡 Управление базой аккаунтов: ${cnt}, удаление, сброс паролей и блокировки доступны в <strong>Панели администратора</strong>.</div>`;
  }

  function renderApplyPanel() {
    const isLogged = Boolean(currentUserId && accounts[currentUserId]);
    const appsOpen = cloudSiteSettings.applications_open !== false;
    $("applyGuestNotice").style.display = isLogged ? "none" : "block";
    if (isLogged && !appsOpen && !isAdmin) {
      $("factionApplyForm").style.display = "none";
      $("applyMyStatusBadge").innerHTML = `<span class="app-status-badge app-status-rejected">Приём заявок закрыт</span>`;
      $("applyLastResult").innerHTML = `<div class="panel" style="padding:10px 12px; margin:0;">Сейчас приём заявок временно закрыт администратором.</div>`;
      return;
    }
    $("factionApplyForm").style.display = isLogged ? "block" : "none";
    const badge = $("applyMyStatusBadge");
    const lastBox = $("applyLastResult");
    if (!isLogged) {
      badge.innerHTML = "";
      lastBox.innerHTML = "";
      return;
    }
    const mine = applications.filter((a) => a.accountId === currentUserId).sort((a, b) => b.createdAt - a.createdAt);
    const latest = mine[0];
    if (!latest) {
      badge.innerHTML = `<span class="chip">Заявок пока нет</span>`;
      lastBox.innerHTML = "";
      return;
    }
    const fac = getFaction(latest.faction);
    if (latest.status === "pending") {
      badge.innerHTML = `<span class="app-status-badge app-status-pending">⏳ На рассмотрении</span>`;
      lastBox.innerHTML = `<div class="panel" style="padding:10px 12px; margin:0; background:var(--bg-input); border-left:3px solid var(--accent-line); font-size:12.5px;">
        Твоя заявка в <strong>${esc(fac.name)} • ${esc(latest.rank)}</strong> от ${esc(new Date(latest.createdAt).toLocaleString("ru-RU"))} ждёт проверки администратором. Ник Unturned: <strong>${esc(latest.unturnedNick)}</strong>.
      </div>`;
    } else if (latest.status === "approved") {
      badge.innerHTML = `<span class="app-status-badge app-status-approved">✅ Одобрено</span>`;
      lastBox.innerHTML = `<div class="panel" style="padding:10px 12px; margin:0; background:var(--green-soft); font-size:12.5px;">
        Заявка в <strong>${esc(fac.name)} • ${esc(latest.rank)}</strong> одобрена!${latest.adminNote ? ` Комментарий: ${esc(latest.adminNote)}` : ""}
      </div>`;
    } else {
      badge.innerHTML = `<span class="app-status-badge app-status-rejected">❌ Отклонено</span>`;
      lastBox.innerHTML = `<div class="panel" style="padding:10px 12px; margin:0; background:var(--red-soft); color:var(--red-fg); font-size:12.5px;">
        Последняя заявка отклонена.${latest.adminNote ? ` Причина: ${esc(latest.adminNote)}` : " Можно подать новую заявку ниже."}
      </div>`;
    }
  }

  function renderAdminAccessBox() {
    // Видимый блок входа в админку полностью убран — админ входит через обычный «Войти»
  }

  function switchAdminTab(tab) {
    adminActiveTab = tab || "apps";
    document.querySelectorAll("[data-adm-tab]").forEach((b) => {
      b.classList.toggle("active", b.dataset.admTab === adminActiveTab);
    });
    document.querySelectorAll(".admin-pane").forEach((p) => {
      p.classList.toggle("active", p.id === `admin-pane-${adminActiveTab}`);
    });
  }

  function renderMyBugReports() {
    const host = $("myBugReportsList");
    const badge = $("bugMyCountBadge");
    if (!host) return;
    if (!currentUserId) {
      if (badge) badge.textContent = "";
      host.innerHTML = "";
      return;
    }
    const mine = cloudBugReports.filter((b) => b.user_id === currentUserId);
    if (badge) badge.textContent = mine.length ? `Отправлено: ${mine.length}` : "";
    if (!mine.length) { host.innerHTML = ""; return; }
    const stLbl = { open: ["Открыто", "app-status-pending"], in_progress: ["В работе", "chip-blue"], resolved: ["Решено", "app-status-approved"], closed: ["Закрыто", "app-status-rejected"] };
    host.innerHTML = `<div class="customizer-lbl" style="margin-top:8px;">Твои обращения</div>` + mine
      .slice(0, 6)
      .map((b) => {
        const [lbl, cls] = stLbl[b.status] || stLbl.open;
        return `<div class="account-row" style="flex-direction:column; align-items:stretch; gap:4px;">
          <div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; align-items:center;">
            <strong>${esc(b.title)}</strong>
            <span class="app-status-badge ${cls}">${lbl}</span>
          </div>
          <div style="font-size:12px; color:var(--text-muted);">${esc(b.category)} • ${esc(new Date(b.created_at).toLocaleString("ru-RU"))}</div>
          ${b.admin_note ? `<div style="font-size:12px; color:var(--accent);">Ответ администратора: ${esc(b.admin_note)}</div>` : ""}
        </div>`;
      })
      .join("");
  }

  function renderAdminBugsTab() {
    const host = $("adminBugsList");
    if (!host) return;
    document.querySelectorAll("[data-bug-flt]").forEach((b) => {
      b.className = b.dataset.bugFlt === adminBugFilter ? "btn btn-sm btn-accent" : "btn btn-sm btn-ghost";
    });
    const q = normalizeText($("adminBugSearch")?.value || "");
    const srcFlt = $("adminBugSourceFilter")?.value || "all";
    const items = cloudBugReports.filter((b) => {
      if (adminBugFilter !== "all" && b.status !== adminBugFilter) return false;
      if (srcFlt !== "all" && b.source !== srcFlt) return false;
      if (q && !normalizeText(`${b.title} ${b.description} ${b.author_nick} ${b.category}`).includes(q)) return false;
      return true;
    });
    if (!items.length) {
      host.innerHTML = `<div class="panel empty-state">Обращений в этой категории пока нет.</div>`;
      return;
    }
    const stLbl = { open: ["Открыто", "app-status-pending"], in_progress: ["В работе", "chip-blue"], resolved: ["Решено", "app-status-approved"], closed: ["Закрыто", "app-status-rejected"] };
    host.innerHTML = items
      .map((b) => {
        const [lbl, cls] = stLbl[b.status] || stLbl.open;
        return `<div class="admin-app-card" style="${b.screenshot ? "" : "grid-template-columns:1fr;"}">
          <div>
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
              <strong>${esc(b.title)}</strong>
              <span class="app-status-badge ${cls}">${lbl}</span>
              <span class="chip">${b.source === "desktop" ? "Приложение" : "Сайт"}</span>
              <span class="chip chip-blue">${esc(b.category)}</span>
            </div>
            <div style="font-size:12px; color:var(--text-dim); margin-bottom:6px;">От: <strong style="color:var(--text);">${esc(b.author_nick)}</strong> • ${esc(new Date(b.created_at).toLocaleString("ru-RU"))}</div>
            <div style="font-size:13px; white-space:pre-wrap; margin-bottom:8px;">${esc(b.description)}</div>
            <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
              <input class="text-ctrl" data-bug-note="${esc(b.id)}" value="${esc(b.admin_note || "")}" placeholder="Ответ или заметка администратора" style="flex:1; min-width:190px;" />
              <select class="select-ctrl" data-bug-st="${esc(b.id)}" style="padding:5px 8px; font-size:12px;">
                <option value="open" ${b.status === "open" ? "selected" : ""}>Открыто</option>
                <option value="in_progress" ${b.status === "in_progress" ? "selected" : ""}>В работе</option>
                <option value="resolved" ${b.status === "resolved" ? "selected" : ""}>Решено</option>
                <option value="closed" ${b.status === "closed" ? "selected" : ""}>Закрыто</option>
              </select>
              <button class="btn btn-sm btn-accent" data-bug-save="${esc(b.id)}">Сохранить</button>
              <button class="btn btn-sm btn-danger" data-bug-del="${esc(b.id)}">Удалить</button>
            </div>
          </div>
          ${b.screenshot ? `<div><button type="button" class="admin-shot-btn" data-bug-zoom="${esc(b.id)}"><img class="admin-shot-img" src="${b.screenshot}" alt="Скриншот бага" /><div class="admin-shot-cap">Открыть скриншот</div></button></div>` : ""}
        </div>`;
      })
      .join("");

    host.querySelectorAll("[data-bug-zoom]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const it = cloudBugReports.find((x) => x.id === btn.dataset.bugZoom);
        if (it?.screenshot) openLightbox([{ src: it.screenshot, caption: `${it.title} • ${it.author_nick}` }], 0, "Скриншот обращения");
      });
    });
    host.querySelectorAll("[data-bug-save]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!sb) return;
        const id = btn.dataset.bugSave;
        const note = host.querySelector(`[data-bug-note="${CSS.escape(id)}"]`)?.value.trim() || "";
        const st = host.querySelector(`[data-bug-st="${CSS.escape(id)}"]`)?.value || "open";
        const { error } = await sb.from("bug_reports").update({ status: st, admin_note: note, updated_at: new Date().toISOString() }).eq("id", id);
        if (error) { toast(`Ошибка: ${error.message}`); return; }
        await sbLogAudit("Обновление бага", id, st);
        await sbLoadAdminData();
        buildSidebar();
        renderAdminPanel();
        toast("Статус обращения обновлён ✓");
      });
    });
    host.querySelectorAll("[data-bug-del]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!sb || !confirm("Удалить это обращение?")) return;
        const id = btn.dataset.bugDel;
        const it = cloudBugReports.find((x) => x.id === id);
        if (it?.screenshot_path) await sb.storage.from(SB_BUCKET).remove([it.screenshot_path]).catch(() => {});
        const { error } = await sb.from("bug_reports").delete().eq("id", id);
        if (error) { toast(`Ошибка: ${error.message}`); return; }
        await sbLogAudit("Удаление бага", it?.title || id);
        await sbLoadAdminData();
        buildSidebar();
        renderAdminPanel();
        toast("Обращение удалено");
      });
    });
  }

  function renderAdminNewsTab() {
    const host = $("adminNewsList");
    if (!host) return;
    $("admNewsCountLbl").textContent = `Записей: ${cloudAnnouncements.length}`;
    if (!cloudAnnouncements.length) {
      host.innerHTML = `<div style="color:var(--text-muted); font-size:13px;">Объявлений пока нет. Опубликуй первую запись выше — она сразу появится на Главной и в Изменениях у всех игроков.</div>`;
      return;
    }
    host.innerHTML = cloudAnnouncements
      .map(
        (n) => `<div class="account-row" style="flex-direction:column; align-items:stretch; gap:6px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <strong>${n.pinned ? "📌 " : ""}${esc(n.title)}</strong>
              <span class="chip chip-blue">${esc(n.tag || "Новость")}</span>
              ${n.version ? `<span class="chip chip-accent">v${esc(n.version)}</span>` : ""}
            </div>
            <span style="font-size:11.5px; color:var(--text-dim);">${esc(new Date(n.created_at).toLocaleString("ru-RU"))}</span>
          </div>
          <div style="font-size:12.5px; color:var(--text-muted); white-space:pre-wrap;">${esc(n.body)}</div>
          <div style="display:flex; gap:6px; flex-wrap:wrap; justify-content:flex-end;">
            <button class="btn btn-sm btn-ghost" data-news-pin="${esc(n.id)}">${n.pinned ? "Открепить" : "📌 Закрепить"}</button>
            <button class="btn btn-sm btn-ghost" data-news-edit="${esc(n.id)}">✏ Изменить</button>
            <button class="btn btn-sm btn-danger" data-news-del="${esc(n.id)}">🗑 Удалить</button>
          </div>
        </div>`
      )
      .join("");

    host.querySelectorAll("[data-news-pin]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.dataset.newsPin;
        const item = cloudAnnouncements.find((x) => x.id === id);
        if (!item || !sb) return;
        const { error } = await sb.from("announcements").update({ pinned: !item.pinned, updated_at: new Date().toISOString() }).eq("id", id);
        if (error) { toast(`Ошибка: ${error.message}`); return; }
        await sbLogAudit(item.pinned ? "Открепление новости" : "Закрепление новости", item.title);
        await sbLoadAdminData();
        renderHome();
        renderChangelog();
        renderAdminBugsTab();
    renderAdminNewsTab();
        toast(item.pinned ? "Запись откреплена" : "Запись закреплена на главной ✓");
      });
    });
    host.querySelectorAll("[data-news-edit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = cloudAnnouncements.find((x) => x.id === btn.dataset.newsEdit);
        if (!item) return;
        $("admNewsEditId").value = item.id;
        $("admNewsTitle").value = item.title;
        $("admNewsTag").value = item.tag || "Новость";
        $("admNewsVersion").value = item.version || "";
        $("admNewsBody").value = item.body || "";
        $("admNewsPinned").checked = Boolean(item.pinned);
        $("admNewsFormTitle").textContent = "✏ Редактирование записи";
        $("admNewsCancelEditBtn").style.display = "inline-flex";
        $("admNewsTitle").focus();
      });
    });
    host.querySelectorAll("[data-news-del]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.dataset.newsDel;
        const item = cloudAnnouncements.find((x) => x.id === id);
        if (!item || !sb || !confirm(`Удалить запись «${item.title}»?`)) return;
        const { error } = await sb.from("announcements").delete().eq("id", id);
        if (error) { toast(`Ошибка: ${error.message}`); return; }
        await sbLogAudit("Удаление новости", item.title);
        await sbLoadAdminData();
        renderHome();
        renderChangelog();
        renderAdminBugsTab();
    renderAdminNewsTab();
        toast("Запись удалена");
      });
    });
  }

  function renderAdminRuleSearch() {
    const host = $("admRuleSearchResults");
    if (!host) return;
    const q = $("admRuleSearchInput")?.value.trim() || "";
    const hits = q ? searchRules(q, { category: "Все", mode: "context", limit: 15 }).hits : DATA.rules.slice(0, 10).map((r) => ({ rule: r }));
    if (!hits.length) {
      host.innerHTML = `<div style="color:var(--text-muted); font-size:12.5px;">Ничего не найдено.</div>`;
      return;
    }
    host.innerHTML = hits
      .map(
        ({ rule: r }) => `<div class="account-row" style="flex-direction:column; align-items:stretch; gap:5px; margin-top:6px;">
          <div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; align-items:center;">
            <div>${r.k ? `<span class="code-badge">${esc(r.k)}</span> ` : ""}<strong>${esc(r.p)}</strong> ${r._override || r._custom ? `<span class="rule-override-badge">${r._custom ? "Новое" : "Изменено"}</span>` : ""}</div>
            <div style="display:flex; gap:5px;">
              <button class="btn btn-sm btn-ghost" data-arule-edit="${esc(r.u)}">✏ Править</button>
              <button class="btn btn-sm btn-danger" data-arule-hide="${esc(r.u)}">🚫 Скрыть</button>
            </div>
          </div>
          <div style="font-size:12px; color:var(--text-muted);">${esc((r.t ? r.t + " — " : "") + r.b.slice(0, 160))}${r.b.length > 160 ? "…" : ""}</div>
        </div>`
      )
      .join("");

    host.querySelectorAll("[data-arule-edit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const r = RULES_BY_UID.get(btn.dataset.aruleEdit);
        if (!r) return;
        $("admRuleUid").value = r.u;
        $("admRulePage").value = r.p;
        $("admRuleCode").value = r.k || "";
        $("admRuleTitle").value = r.t || "";
        $("admRuleBody").value = r.b || "";
        $("admRuleSanction").value = r.n || "";
        $("admRuleBody").focus();
      });
    });
    host.querySelectorAll("[data-arule-hide]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const r = RULES_BY_UID.get(btn.dataset.aruleHide);
        if (!r || !sb || !confirm(`Скрыть пункт «${r.k || r.p}» для всех игроков?`)) return;
        const { error } = await sb.from("rule_overrides").upsert({
          rule_uid: r.u,
          action: "hide",
          page_title: r.p,
          code: r.k || "",
          title: r.t || "",
          body: r.b || "",
          sanction: r.n || "",
          updated_by: state.userName,
          updated_at: new Date().toISOString(),
        });
        if (error) { toast(`Ошибка: ${error.message}`); return; }
        await sbLogAudit("Скрытие правила", `${r.p} ${r.k || ""}`);
        await sbLoadAdminData();
        applyRuleOverridesToData();
        buildIndex();
        renderAdminRuleSearch();
        renderAdminRuleOverrides();
        renderHome();
        toast("Пункт скрыт для всех игроков ✓");
      });
    });
  }

  function renderAdminRuleOverrides() {
    const host = $("adminRuleOverridesList");
    if (!host) return;
    $("admRuleOverridesCount").textContent = `Активных правок: ${cloudRuleOverrides.length}`;
    if (!cloudRuleOverrides.length) {
      host.innerHTML = `<div style="color:var(--text-muted); font-size:13px;">Активных правок нет — показывается оригинальная база правил.</div>`;
      return;
    }
    host.innerHTML = cloudRuleOverrides
      .map(
        (o) => `<div class="account-row" style="flex-direction:column; align-items:stretch; gap:5px;">
          <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px; align-items:center;">
            <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">
              <span class="rule-override-badge">${o.action === "add" ? "Новое" : o.action === "hide" ? "Скрыто" : "Изменено"}</span>
              <strong>${esc(o.page_title)}</strong>
              ${o.code ? `<span class="code-badge">${esc(o.code)}</span>` : ""}
            </div>
            <button class="btn btn-sm btn-danger" data-arule-revert="${esc(o.rule_uid)}">↩ Откатить</button>
          </div>
          <div style="font-size:12px; color:var(--text-muted);">${esc((o.title ? o.title + " — " : "") + (o.body || "").slice(0, 180))}</div>
          <div style="font-size:11px; color:var(--text-dim);">Автор: ${esc(o.updated_by || "—")} • ${esc(new Date(o.updated_at).toLocaleString("ru-RU"))}</div>
        </div>`
      )
      .join("");

    host.querySelectorAll("[data-arule-revert]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const uid = btn.dataset.aruleRevert;
        if (!sb || !confirm("Откатить эту правку и вернуть исходное правило?")) return;
        const { error } = await sb.from("rule_overrides").delete().eq("rule_uid", uid);
        if (error) { toast(`Ошибка: ${error.message}`); return; }
        await sbLogAudit("Откат правила", uid);
        await sbLoadAdminData();
        applyRuleOverridesToData();
        buildIndex();
        renderAdminRuleSearch();
        renderAdminRuleOverrides();
        renderHome();
        toast("Исходное правило восстановлено ✓");
      });
    });
  }

  function renderAdminPortalTab() {
    if ($("admSetAppsOpen")) $("admSetAppsOpen").checked = cloudSiteSettings.applications_open !== false;
    if ($("admSetBannerEnabled")) $("admSetBannerEnabled").checked = Boolean(cloudSiteSettings.banner_enabled);
    if ($("admSetBannerText")) $("admSetBannerText").value = cloudSiteSettings.banner_text || "";
    if ($("admSetBannerStyle")) $("admSetBannerStyle").value = cloudSiteSettings.banner_style || "info";
    if ($("admSetWelcomeNote")) $("admSetWelcomeNote").value = cloudSiteSettings.welcome_note || "";

    const ah = $("adminAuditList");
    if (!ah) return;
    if (!cloudAuditLog.length) {
      ah.innerHTML = `<div style="color:var(--text-muted); font-size:13px;">Журнал пока пуст.</div>`;
      return;
    }
    ah.innerHTML = cloudAuditLog
      .map(
        (l) => `<div class="admin-audit-row">
          <span class="chip chip-accent">${esc(l.action)}</span>
          <div><strong>${esc(l.admin_nick)}</strong>${l.target ? ` → <strong>${esc(l.target)}</strong>` : ""}${l.details ? ` <span style="color:var(--text-muted);">• ${esc(l.details)}</span>` : ""}</div>
          <span style="font-size:11.5px; color:var(--text-dim); white-space:nowrap;">${esc(new Date(l.created_at).toLocaleString("ru-RU"))}</span>
        </div>`
      )
      .join("");
  }

  function renderAdminPanel() {
    if (!isAdmin) {
      showView("home");
      return;
    }
    switchAdminTab(adminActiveTab);

    // Populate faction & document selects once
    const ff = $("adminAccFacFilter");
    const af = $("adminAppFacFilter");
    const cf = $("admCreateFac");
    const rp = $("admRulePage");
    if (ff && ff.options.length <= 1) {
      ff.innerHTML = `<option value="all">Все фракции</option>` + FACTIONS.map((f) => `<option value="${f.id}">${f.icon} ${esc(f.name)}</option>`).join("");
    }
    if (af && af.options.length <= 1) {
      af.innerHTML = `<option value="all">Все фракции</option>` + FACTIONS.filter((f) => f.id !== "civilian").map((f) => `<option value="${f.id}">${f.icon} ${esc(f.name)}</option>`).join("");
    }
    if (cf && !cf.options.length) {
      cf.innerHTML = FACTIONS.map((f) => `<option value="${f.id}">${f.icon} ${esc(f.name)}</option>`).join("");
      populateRankSelect($("admCreateRank"), cf.value, "");
    }
    if (rp && !rp.options.length) {
      rp.innerHTML = DATA.pages.filter((p) => p.category !== "Главная").map((p) => `<option value="${esc(p.title)}">${esc(p.title)}</option>`).join("");
    }

    // Applications tab
    document.querySelectorAll("[data-admin-flt]").forEach((b) => {
      b.className = b.dataset.adminFlt === adminFilter ? "btn btn-sm btn-accent" : "btn btn-sm btn-ghost";
    });
    const qApp = normalizeText($("adminAppSearch")?.value || "");
    const fApp = af?.value || "all";
    const listHost = $("adminAppsList");
    const filtered = applications
      .filter((a) => {
        if (adminFilter !== "all" && a.status !== adminFilter) return false;
        if (fApp !== "all" && a.faction !== fApp) return false;
        if (qApp && !normalizeText(`${a.accountNick} ${a.unturnedNick} ${a.comment || ""} ${a.rank || ""}`).includes(qApp)) return false;
        return true;
      })
      .sort((a, b) => b.createdAt - a.createdAt);

    if (!filtered.length) {
      listHost.innerHTML = `<div class="panel empty-state" style="grid-column:1/-1;">Заявок в этой категории пока нет.</div>`;
    } else {
      listHost.innerHTML = filtered
        .map((a) => {
          const fac = getFaction(a.faction);
          const stBadge =
            a.status === "pending"
              ? `<span class="app-status-badge app-status-pending">⏳ На рассмотрении</span>`
              : a.status === "approved"
              ? `<span class="app-status-badge app-status-approved">✅ Одобрено</span>`
              : `<span class="app-status-badge app-status-rejected">❌ Отклонено</span>`;
          const appFacOpts = FACTIONS.filter((f) => f.id !== "civilian").map((f) => `<option value="${f.id}" ${f.id === a.faction ? "selected" : ""}>${f.icon} ${esc(f.short)}</option>`).join("");
          const appRankOpts = (fac.ranks || []).map((r) => `<option value="${esc(r)}" ${r === a.rank ? "selected" : ""}>${esc(r)}</option>`).join("");
          return `<div class="admin-app-card">
            <div>
              <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:8px;">
                <strong style="font-size:15px;">${esc(a.accountNick)}</strong>
                ${stBadge}
                <span style="font-size:11.5px; color:var(--text-dim);">${esc(new Date(a.createdAt).toLocaleString("ru-RU"))}</span>
              </div>
              <div style="font-size:13px; margin-bottom:5px;">
                Заявка в: <span class="fac-badge" style="color:${fac.color}; border-color:${fac.color}55;">${fac.icon} ${esc(fac.name)} • ${esc(a.rank)}</span>
              </div>
              <div style="font-size:13px; color:var(--text-muted); margin-bottom:4px;">Ник в Unturned: <strong style="color:var(--text);">${esc(a.unturnedNick)}</strong></div>
              ${a.comment ? `<div style="font-size:12.5px; color:var(--text-muted); margin-bottom:8px;">Комментарий: «${esc(a.comment)}»</div>` : ""}
              ${a.adminNote ? `<div style="font-size:12px; color:var(--accent); margin-bottom:8px;">Ответ админа: ${esc(a.adminNote)}</div>` : ""}
              ${
                a.status === "pending"
                  ? `<div style="display:flex; gap:6px; flex-wrap:wrap; margin:8px 0;">
                      <select class="select-ctrl" data-app-fac="${esc(a.id)}" style="padding:4px 8px; font-size:12px;">${appFacOpts}</select>
                      <select class="select-ctrl" data-app-rank="${esc(a.id)}" style="padding:4px 8px; font-size:12px;">${appRankOpts}</select>
                    </div>
                    <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:8px; align-items:center;">
                      <input class="text-ctrl" data-note-for="${esc(a.id)}" placeholder="Комментарий или причина" style="flex:1; min-width:160px;" />
                      <button class="btn btn-sm btn-accent" data-approve="${esc(a.id)}">✅ Одобрить</button>
                      <button class="btn btn-sm btn-danger" data-reject="${esc(a.id)}">❌ Отклонить</button>
                    </div>`
                  : `<div style="margin-top:8px;"><button class="btn btn-sm btn-danger" data-del-app="${esc(a.id)}">🗑 Удалить из истории</button></div>`
              }
            </div>
            <div>
              ${
                a.screenshot
                  ? `<button type="button" class="admin-shot-btn" data-zoom-shot="${esc(a.id)}">
                      <img class="admin-shot-img" src="${a.screenshot}" alt="Скриншот ${esc(a.unturnedNick)}" />
                      <div class="admin-shot-cap">🔍 Открыть скриншот</div>
                    </button>`
                  : `<div style="font-size:12px; color:var(--text-dim);">Без скриншота</div>`
              }
            </div>
          </div>`;
        })
        .join("");

      listHost.querySelectorAll("[data-app-fac]").forEach((sel) => {
        sel.addEventListener("change", () => {
          const rSel = listHost.querySelector(`[data-app-rank="${CSS.escape(sel.dataset.appFac)}"]`);
          populateRankSelect(rSel, sel.value, "");
        });
      });
      listHost.querySelectorAll("[data-zoom-shot]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = applications.find((x) => x.id === btn.dataset.zoomShot);
          if (item?.screenshot) openLightbox([{ src: item.screenshot, caption: `${item.accountNick} • Ник в Unturned: ${item.unturnedNick}` }], 0, "Скриншот заявки");
        });
      });
      listHost.querySelectorAll("[data-approve]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.dataset.approve;
          const app = applications.find((x) => x.id === id);
          if (!app) return;
          const noteEl = listHost.querySelector(`[data-note-for="${CSS.escape(id)}"]`);
          const fSel = listHost.querySelector(`[data-app-fac="${CSS.escape(id)}"]`);
          const rSel = listHost.querySelector(`[data-app-rank="${CSS.escape(id)}"]`);
          const adminNote = noteEl ? noteEl.value.trim() : "";
          const finalFac = fSel?.value || app.faction;
          const finalRank = rSel?.value || app.rank;
          if (sb) {
            const { error: e1 } = await sb.from("applications").update({ status: "approved", faction: finalFac, rank: finalRank, admin_note: adminNote, reviewed_at: new Date().toISOString() }).eq("id", id);
            if (e1) { toast(`Ошибка: ${e1.message}`); return; }
            const { error: e2 } = await sb.from("profiles").update({ faction: finalFac, rank: finalRank }).eq("id", app.accountId);
            if (e2) toast(`Заявка одобрена, но ошибка обновления роли: ${e2.message}`);
            await sbLogAudit("Одобрение заявки", app.accountNick, `${getFaction(finalFac).short} • ${finalRank}`);
            await sbLoadAdminData();
            if (currentUserId === app.accountId) state = loadState();
          } else {
            app.status = "approved";
            app.faction = finalFac;
            app.rank = finalRank;
            app.adminNote = adminNote;
            app.reviewedAt = Date.now();
            if (accounts[app.accountId]) {
              accounts[app.accountId].faction = finalFac;
              accounts[app.accountId].rank = finalRank;
              saveAccounts();
              if (currentUserId === app.accountId) state = loadState();
            }
            saveApplications();
          }
          buildSidebar();
          renderHome();
          renderAdminPanel();
          toast(`Заявка ${app.accountNick} одобрена • ${getFaction(finalFac).short} • ${finalRank} ✓`);
        });
      });
      listHost.querySelectorAll("[data-reject]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.dataset.reject;
          const app = applications.find((x) => x.id === id);
          if (!app) return;
          const noteEl = listHost.querySelector(`[data-note-for="${CSS.escape(id)}"]`);
          const adminNote = noteEl ? noteEl.value.trim() : "";
          if (sb) {
            const { error } = await sb.from("applications").update({ status: "rejected", admin_note: adminNote, reviewed_at: new Date().toISOString() }).eq("id", id);
            if (error) { toast(`Ошибка: ${error.message}`); return; }
            await sbLogAudit("Отклонение заявки", app.accountNick, adminNote);
            await sbLoadAdminData();
          } else {
            app.status = "rejected";
            app.adminNote = adminNote;
            app.reviewedAt = Date.now();
            saveApplications();
          }
          buildSidebar();
          renderAdminPanel();
          toast(`Заявка ${app.accountNick} отклонена`);
        });
      });
      listHost.querySelectorAll("[data-del-app]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.dataset.delApp;
          const app = applications.find((x) => x.id === id);
          if (sb) {
            if (app?.screenshotPath) await sb.storage.from(SB_BUCKET).remove([app.screenshotPath]).catch(() => {});
            const { error } = await sb.from("applications").delete().eq("id", id);
            if (error) { toast(`Ошибка удаления: ${error.message}`); return; }
            await sbLogAudit("Удаление заявки", app?.accountNick || id);
            await sbLoadAdminData();
          } else {
            applications = applications.filter((x) => x.id !== id);
            saveApplications();
          }
          buildSidebar();
          renderAdminPanel();
        });
      });
    }

    // KPIs
    const accIdsAll = Object.keys(accounts);
    const pendingCnt = applications.filter((a) => a.status === "pending").length;
    const fracMembersCnt = accIdsAll.filter((id) => accounts[id].faction && accounts[id].faction !== "civilian").length;
    const bannedCnt = accIdsAll.filter((id) => accounts[id].banned).length;
    const overridesCnt = cloudRuleOverrides.length;
    const openBugsCnt = cloudBugReports.filter((b) => b.status === "open").length;
    $("adminStatsRow").innerHTML = `
      <div class="stat-chip"><span class="stat-val">${accIdsAll.length}</span><span class="stat-lbl">аккаунтов</span></div>
      <div class="stat-chip"><span class="stat-val">${pendingCnt}</span><span class="stat-lbl">новых заявок</span></div>
      <div class="stat-chip"><span class="stat-val">${openBugsCnt}</span><span class="stat-lbl">открытых багов</span></div>
      <div class="stat-chip"><span class="stat-val">${fracMembersCnt}</span><span class="stat-lbl">во фракциях</span></div>
      <div class="stat-chip"><span class="stat-val">${bannedCnt}</span><span class="stat-lbl">в бане</span></div>
      <div class="stat-chip"><span class="stat-val">${overridesCnt}</span><span class="stat-lbl">правок правил</span></div>
    `;

    // Accounts tab
    const accHost = $("adminAccountsList");
    const qAcc = normalizeText($("adminAccSearch")?.value || "");
    const fAcc = ff?.value || "all";
    const sAcc = $("adminAccStatusFilter")?.value || "all";
    const ids = accIdsAll.filter((id) => {
      const a = accounts[id];
      if (fAcc !== "all" && (a.faction || "civilian") !== fAcc) return false;
      if (sAcc === "admins" && !a.isAdmin) return false;
      if (sAcc === "banned" && !a.banned) return false;
      if (sAcc === "faction" && (!a.faction || a.faction === "civilian")) return false;
      if (sAcc === "civilian" && a.faction && a.faction !== "civilian") return false;
      if (qAcc && !normalizeText(`${a.nick} ${a.rank || ""} ${getFaction(a.faction).name}`).includes(qAcc)) return false;
      return true;
    });
    $("adminAccCountLbl").textContent = `Показано: ${ids.length} из ${accIdsAll.length}`;

    if (!ids.length) {
      accHost.innerHTML = `<div style="color:var(--text-muted); font-size:13px;">Аккаунты не найдены.</div>`;
    } else {
      accHost.innerHTML = ids
        .map((id) => {
          const a = accounts[id];
          const facOpts = FACTIONS.map((f) => `<option value="${f.id}" ${f.id === (a.faction || "civilian") ? "selected" : ""}>${f.icon} ${esc(f.short)}</option>`).join("");
          const fac = getFaction(a.faction);
          const rankOpts = fac.ranks.length
            ? [`<option value="">— Звание —</option>`, ...fac.ranks.map((r) => `<option value="${esc(r)}" ${r === a.rank ? "selected" : ""}>${esc(r)}</option>`)].join("")
            : `<option value="">Гражданский</option>`;
          const regDate = a.createdAt ? new Date(a.createdAt).toLocaleDateString("ru-RU") : "—";
          const favCnt = (a.data?.favorites || []).length;
          const quizBestVals = Object.values(a.data?.quizBest || {});
          const bestQuiz = quizBestVals.length ? `${Math.max(...quizBestVals)}%` : "—";
          const isBanned = Boolean(a.banned);
          return `<div class="account-row" style="flex-direction:column; align-items:stretch; gap:8px; ${isBanned ? "border-color:rgba(239,68,68,0.5);" : ""}">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
              <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                <input class="text-ctrl" data-adm-nick="${esc(id)}" value="${esc(a.nick)}" style="padding:4px 8px; font-size:13px; font-weight:700; width:170px;" />
                <button class="admin-nick-link" type="button" data-open-profile="${esc(id)}">Профиль →</button>
                ${a.isAdmin ? `<span class="app-status-badge app-status-pending">🛡 АДМИН</span>` : ""}
                ${isBanned ? `<span class="app-status-badge app-status-rejected">🚫 Бан</span>` : ""}
                ${id === currentUserId ? `<span class="chip chip-accent">Ты</span>` : ""}
              </div>
              <div style="font-size:11.5px; color:var(--text-dim);">Рег: ${esc(regDate)} • Избр: ${favCnt} • Тест: ${bestQuiz}</div>
            </div>
            <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center; justify-content:space-between;">
              <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
                <select class="select-ctrl" data-adm-fac="${esc(id)}" style="padding:5px 8px; font-size:12px;">${facOpts}</select>
                <select class="select-ctrl" data-adm-rank="${esc(id)}" style="padding:5px 8px; font-size:12px;">${rankOpts}</select>
                <button class="btn btn-sm btn-accent" data-adm-save="${esc(id)}">Сохранить</button>
              </div>
              <div style="display:flex; gap:5px; flex-wrap:wrap;">
                <button class="btn btn-sm btn-ghost" data-adm-toggleadmin="${esc(id)}" title="Выдать или снять права администратора">${a.isAdmin ? "Снять адм" : "🛡 Админ"}</button>
                <button class="btn btn-sm btn-ghost" data-adm-resetpw="${esc(id)}" title="Сбросить пароль">🔑 Пароль</button>
                <button class="btn btn-sm btn-ghost" data-adm-ban="${esc(id)}">${isBanned ? "✅ Разбан" : "🚫 Бан"}</button>
                <button class="btn btn-sm btn-danger" data-adm-del="${esc(id)}" title="Удалить аккаунт">🗑</button>
              </div>
            </div>
          </div>`;
        })
        .join("");

      accHost.querySelectorAll("[data-adm-fac]").forEach((sel) => {
        sel.addEventListener("change", () => {
          const id = sel.dataset.admFac;
          populateRankSelect(accHost.querySelector(`[data-adm-rank="${CSS.escape(id)}"]`), sel.value, "");
        });
      });
      accHost.querySelectorAll("[data-adm-save]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.dataset.admSave;
          const nInp = accHost.querySelector(`[data-adm-nick="${CSS.escape(id)}"]`);
          const fSel = accHost.querySelector(`[data-adm-fac="${CSS.escape(id)}"]`);
          const rSel = accHost.querySelector(`[data-adm-rank="${CSS.escape(id)}"]`);
          const nextNick = (nInp?.value || accounts[id].nick).trim();
          const nextFac = fSel.value || "civilian";
          const nextRank = nextFac === "civilian" ? "" : rSel.value;
          if (nextNick.length < 2) { toast("Ник минимум 2 символа"); return; }
          if (sb) {
            const { error } = await sb.from("profiles").update({ nick: nextNick, faction: nextFac, rank: nextRank }).eq("id", id);
            if (error) { toast(`Ошибка: ${error.message}`); return; }
            await sbLogAudit("Изменение профиля", nextNick, `${getFaction(nextFac).short} ${nextRank}`);
            await sbLoadAdminData();
          } else {
            accounts[id].nick = nextNick;
            accounts[id].faction = nextFac;
            accounts[id].rank = nextRank;
            saveAccounts();
          }
          if (currentUserId === id) state = loadState();
          buildSidebar();
          renderHome();
          renderAdminPanel();
          toast(`Сохранено: ${nextNick} ✓`);
        });
      });
      accHost.querySelectorAll("[data-adm-toggleadmin]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.dataset.admToggleadmin;
          if (id === currentUserId) { toast("Нельзя снять права администратора с себя"); return; }
          const nextAdm = !accounts[id].isAdmin;
          if (!confirm(`${nextAdm ? "Выдать" : "Снять"} права администратора для «${accounts[id].nick}»?`)) return;
          if (sb) {
            const { error } = await sb.from("profiles").update({ is_admin: nextAdm }).eq("id", id);
            if (error) { toast(`Ошибка: ${error.message}`); return; }
            await sbLogAudit(nextAdm ? "Выдача админки" : "Снятие админки", accounts[id].nick);
            await sbLoadAdminData();
          } else {
            accounts[id].isAdmin = nextAdm;
            saveAccounts();
          }
          renderAdminPanel();
          toast(`${accounts[id]?.nick}: ${nextAdm ? "теперь администратор" : "права сняты"} ✓`);
        });
      });
      accHost.querySelectorAll("[data-adm-resetpw]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.dataset.admResetpw;
          const newPw = prompt(`Новый пароль для «${accounts[id].nick}», минимум 6 символов:`);
          if (newPw === null) return;
          if (newPw.length < 6) { toast("Пароль минимум 6 символов"); return; }
          if (sb) {
            const { data: sess } = await sb.auth.getSession();
            const token = sess?.session?.access_token;
            const resp = await fetch(`${SB_CFG.url}/functions/v1/admin-reset-password`, {
              method: "POST",
              headers: { "Content-Type": "application/json", apikey: SB_CFG.anonKey, Authorization: `Bearer ${token}` },
              body: JSON.stringify({ target_user_id: id, new_password: newPw }),
            });
            const payload = await resp.json().catch(() => ({}));
            if (!resp.ok) { toast(`Ошибка: ${payload.error || resp.status}`); return; }
            await sbLoadAdminData();
            renderAdminPortalTab();
            toast(`Пароль для «${accounts[id].nick}» изменён ✓`);
          } else {
            const salt = randomSalt();
            accounts[id].salt = salt;
            accounts[id].passHash = await hashPassword(newPw, salt);
            saveAccounts();
            toast(`Пароль для «${accounts[id].nick}» изменён ✓`);
          }
        });
      });
      accHost.querySelectorAll("[data-adm-ban]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.dataset.admBan;
          const nextBanned = !accounts[id].banned;
          if (sb) {
            const { error } = await sb.from("profiles").update({ banned: nextBanned }).eq("id", id);
            if (error) { toast(`Ошибка: ${error.message}`); return; }
            await sbLogAudit(nextBanned ? "Блокировка" : "Разблокировка", accounts[id].nick);
            await sbLoadAdminData();
          } else {
            accounts[id].banned = nextBanned;
            saveAccounts();
          }
          if (nextBanned && currentUserId === id) { await logoutAccount(); return; }
          renderAdminPanel();
          toast(nextBanned ? `Аккаунт «${accounts[id]?.nick || ""}» заблокирован` : `Аккаунт «${accounts[id]?.nick || ""}» разблокирован`);
        });
      });
      accHost.querySelectorAll("[data-adm-del]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.dataset.admDel;
          if (accounts[id]?.isAdmin && id === currentUserId) { toast("Нельзя удалить собственный аккаунт администратора"); return; }
          const name = accounts[id]?.nick || id;
          if (!confirm(`Удалить аккаунт «${name}» и все его заявки?`)) return;
          if (sb) {
            const { error } = await sb.rpc("admin_delete_user", { target_user_id: id });
            if (error) { toast(`Ошибка удаления: ${error.message}`); return; }
            await sbLogAudit("Удаление аккаунта", name);
            await sbLoadAdminData();
          } else {
            delete accounts[id];
            applications = applications.filter((a) => a.accountId !== id);
            saveAccounts();
            saveApplications();
          }
          buildSidebar();
          renderHome();
          renderAdminPanel();
          toast(`Аккаунт «${name}» удалён`);
        });
      });
    }

    renderAdminBugsTab();
    renderAdminNewsTab();
    renderAdminRuleSearch();
    renderAdminRuleOverrides();
    renderAdminPortalTab();
  }

  function syncSettingsUI() {
    const facId = getFaction(state.faction).id;
    $("setUserName").value = state.userName;
    $("setUserFaction").value = facId;
    populateRankSelect($("setUserRank"), facId, state.rank || "");
    $("setUserFaction").disabled = !isAdmin;
    $("setUserRank").disabled = !isAdmin || facId === "civilian";
    $("hintUserFaction").textContent = isAdmin ? "Режим админа: можно менять вручную" : "Выдаётся администратором по заявке";
    $("hintUserRank").textContent = isAdmin ? "Режим админа: можно менять вручную" : "Выдаётся администратором по заявке";
    applyTheme(state.theme);
    renderSettingsAccounts();
    renderApplyPanel();
    renderMyBugReports();
    renderAdminAccessBox();
  }

  // Populate Category Select
  function populateSearchCats() {
    const opts = `<option value="Все">Все разделы</option>` +
      CAT_ORDER.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
    $("searchCatSelect").innerHTML = opts;
    if ($("dlgCatSelect")) $("dlgCatSelect").innerHTML = opts;
  }

  // ==================== Players Directory & Public Profiles ====================
  let publicProfiles = [];
  let activeProfileId = "";
  let profileEditMode = false;
  let profileKudosGiven = new Set();
  let activeProfileComments = [];

  function nickInitials(nick) {
    const parts = String(nick || "?").trim().split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return String(parts[0] || "?").slice(0, 2).toUpperCase();
  }

  async function loadPublicProfiles() {
    if (!sb) {
      publicProfiles = [];
      return [];
    }
    try {
      const { data, error } = await sb.rpc("get_public_profiles", {
        search_q: "",
        faction_f: "all",
        lim: 200,
      });
      if (error) throw error;
      publicProfiles = Array.isArray(data) ? data : [];
    } catch (err) {
      console.error("get_public_profiles:", err);
      toast("Не удалось загрузить список игроков");
    }
    if (currentUserId) {
      try {
        const { data: kd } = await sb
          .from("profile_kudos")
          .select("target_id")
          .eq("author_id", currentUserId);
        profileKudosGiven = new Set((kd || []).map((r) => r.target_id));
      } catch (_) {}
    } else {
      profileKudosGiven = new Set();
    }
    return publicProfiles;
  }

  async function loadAndRenderPlayers(force = false) {
    const facSel = $("playersFactionFilter");
    if (facSel && facSel.options.length <= 1) {
      facSel.innerHTML =
        `<option value="all">Все фракции</option>` +
        FACTIONS.map((f) => `<option value="${esc(f.id)}">${esc(f.name)}</option>`).join("");
    }
    const grid = $("playersGrid");
    if (grid && (!publicProfiles.length || force)) {
      grid.innerHTML = `<div class="empty-state">Загрузка игроков...</div>`;
    }
    await loadPublicProfiles();
    renderPlayersGrid();
  }

  function renderPlayersGrid() {
    const grid = $("playersGrid");
    if (!grid) return;
    const q = normalizeText($("playersSearchInput")?.value || "");
    const facF = $("playersFactionFilter")?.value || "all";
    const list = publicProfiles.filter((p) => {
      if (facF !== "all" && p.faction !== facF) return false;
      if (!q) return true;
      const hay = normalizeText(`${p.nick} ${p.rank || ""} ${p.callsign || ""} ${p.discord_tag || ""} ${p.unturned_nick || ""} ${getFaction(p.faction).name}`);
      return hay.includes(q);
    });
    const cntLbl = $("playersCountLbl");
    if (cntLbl) cntLbl.textContent = `Найдено: ${list.length}`;

    if (!list.length) {
      grid.innerHTML = `<div class="empty-state">Игроки не найдены</div>`;
      return;
    }

    grid.innerHTML = list
      .map((p) => {
        const fac = getFaction(p.faction);
        const roleTxt = p.rank ? `${fac.short} · ${p.rank}` : fac.name;
        const statusTxt = p.status_text || p.bio || "";
        return `<button class="player-card" type="button" data-open-profile="${esc(p.id)}">
          <div class="player-card-top">
            <div class="player-avatar">${esc(nickInitials(p.nick))}</div>
            <div style="min-width:0; flex:1;">
              <div class="player-card-nick">
                <span>${esc(p.nick)}</span>
                ${p.is_admin ? `<span class="home-ver-pill">Админ</span>` : ""}
                ${p.banned ? `<span class="app-status-badge app-status-rejected">Бан</span>` : ""}
                ${p.id === currentUserId ? `<span class="home-ver-pill neutral">Ты</span>` : ""}
              </div>
              <div class="player-card-sub" style="color:${fac.color};">${esc(roleTxt)}${p.callsign ? ` · ${esc(p.callsign)}` : ""}</div>
            </div>
          </div>
          ${statusTxt ? `<div class="player-card-status">${esc(statusTxt.slice(0, 96))}${statusTxt.length > 96 ? "…" : ""}</div>` : ""}
          <div class="player-card-foot">
            <span>+rep ${Number(p.kudos_count || 0)}</span>
            <span>Стена ${Number(p.comments_count || 0)}</span>
            <span>Тест ${p.quiz_avg ? `${p.quiz_avg}%` : "—"}</span>
          </div>
        </button>`;
      })
      .join("");
  }

  async function openProfile(profileId) {
    activeProfileId = profileId;
    profileEditMode = false;
    showView("profile");
    const host = $("profileContent");
    if (host) host.innerHTML = `<div class="panel" style="color:var(--text-muted);">Загрузка профиля...</div>`;
    if (!publicProfiles.length) await loadPublicProfiles();
    await loadProfileComments(profileId);
    await renderProfileView(profileId);
  }

  async function loadProfileComments(profileId) {
    if (!sb) {
      activeProfileComments = [];
      return;
    }
    try {
      const { data, error } = await sb.rpc("get_public_profile_comments", { target_uuid: profileId });
      if (error) throw error;
      activeProfileComments = Array.isArray(data) ? data : [];
    } catch (err) {
      console.error("get_public_profile_comments:", err);
      activeProfileComments = [];
    }
  }

  async function toggleProfileKudos() {
    if (!sb) return;
    if (!currentUserId) {
      toast("Войди в аккаунт, чтобы поставить +rep");
      openAuthModal("login");
      return;
    }
    if (!activeProfileId || activeProfileId === currentUserId) return;
    const has = profileKudosGiven.has(activeProfileId);
    try {
      if (has) {
        const { error } = await sb
          .from("profile_kudos")
          .delete()
          .eq("target_id", activeProfileId)
          .eq("author_id", currentUserId);
        if (error) throw error;
        profileKudosGiven.delete(activeProfileId);
        const p = publicProfiles.find((x) => x.id === activeProfileId);
        if (p) p.kudos_count = Math.max(0, Number(p.kudos_count || 0) - 1);
      } else {
        const { error } = await sb
          .from("profile_kudos")
          .insert({ target_id: activeProfileId, author_id: currentUserId });
        if (error) throw error;
        profileKudosGiven.add(activeProfileId);
        const p = publicProfiles.find((x) => x.id === activeProfileId);
        if (p) p.kudos_count = Number(p.kudos_count || 0) + 1;
      }
      renderProfileView(activeProfileId);
    } catch (err) {
      toast("Ошибка при изменении +rep");
      console.error(err);
    }
  }

  function renderProfileView(profileId) {
    const host = $("profileContent");
    if (!host) return;
    const p = publicProfiles.find((x) => x.id === profileId);
    const editBtn = $("profileEditToggleBtn");
    const kudosBtn = $("profileKudosBtn");
    if (!p) {
      if (editBtn) editBtn.style.display = "none";
      if (kudosBtn) kudosBtn.style.display = "none";
      host.innerHTML = `<div class="panel" style="color:var(--text-muted);">Профиль не найден.</div>`;
      return;
    }

    const isOwn = Boolean(currentUserId && currentUserId === p.id);
    const canEdit = isOwn || isAdmin;
    const fac = getFaction(p.faction);
    const regDate = p.created_at ? new Date(p.created_at).toLocaleDateString("ru-RU") : "—";
    const kudosCnt = Number(p.kudos_count || 0);
    const given = profileKudosGiven.has(p.id);

    if (editBtn) {
      editBtn.style.display = canEdit ? "inline-flex" : "none";
      editBtn.textContent = profileEditMode ? "Закрыть правку" : "Редактировать";
    }
    if (kudosBtn) {
      if (isOwn) {
        kudosBtn.style.display = "none";
      } else {
        kudosBtn.style.display = "inline-flex";
        kudosBtn.textContent = given ? `✓ +rep (${kudosCnt})` : `+rep (${kudosCnt})`;
        kudosBtn.className = given ? "btn btn-sm btn-ghost" : "btn btn-sm btn-accent";
      }
    }

    const contacts = [];
    if (p.unturned_nick) contacts.push(`<span class="chip">Unturned: <strong>${esc(p.unturned_nick)}</strong></span>`);
    if (p.callsign) contacts.push(`<span class="chip">Позывной: <strong>${esc(p.callsign)}</strong></span>`);
    if (p.discord_tag) contacts.push(`<button class="chip chip-btn" type="button" data-prof-copy="${esc(p.discord_tag)}" title="Скопировать Discord">Discord: <strong>${esc(p.discord_tag)}</strong></button>`);
    if (p.steam_url && /^https?:\/\/(www\.)?steamcommunity\.com\//i.test(p.steam_url)) {
      contacts.push(`<a class="chip chip-btn" href="${esc(p.steam_url)}" target="_blank" rel="noopener" style="text-decoration:none;">Steam ↗</a>`);
    }

    const editFormHtml = canEdit && profileEditMode
      ? `<div class="panel" style="margin-top:14px;">
          <div class="panel-title"><span>Редактирование профиля</span></div>
          <form id="profileEditForm">
            <div class="form-grid" style="margin-bottom:10px;">
              <div class="field">
                <label for="pfStatus">Короткий статус</label>
                <input class="text-ctrl" id="pfStatus" maxlength="80" value="${esc(p.status_text || "")}" placeholder="Например: На патруле PPD" />
              </div>
              <div class="field">
                <label for="pfCallsign">Позывной</label>
                <input class="text-ctrl" id="pfCallsign" maxlength="32" value="${esc(p.callsign || "")}" placeholder="Например: АЛЬФА-1" />
              </div>
              <div class="field">
                <label for="pfUnturned">Ник в Unturned</label>
                <input class="text-ctrl" id="pfUnturned" maxlength="40" value="${esc(p.unturned_nick || "")}" placeholder="Точный игровой ник" />
              </div>
              <div class="field">
                <label for="pfDiscord">Discord</label>
                <input class="text-ctrl" id="pfDiscord" maxlength="40" value="${esc(p.discord_tag || "")}" placeholder="username" />
              </div>
            </div>
            <div class="field" style="margin-bottom:10px;">
              <label for="pfSteam">Ссылка на Steam (необязательно)</label>
              <input class="text-ctrl" id="pfSteam" maxlength="200" value="${esc(p.steam_url || "")}" placeholder="https://steamcommunity.com/id/..." />
            </div>
            <div class="field" style="margin-bottom:12px;">
              <label for="pfBio">О себе</label>
              <textarea class="text-ctrl-area" id="pfBio" maxlength="500" placeholder="Пара слов о себе, опыте во фракциях или роли на сервере...">${esc(p.bio || "")}</textarea>
            </div>
            <div style="display:flex; justify-content:flex-end; gap:8px;">
              <button class="btn btn-sm btn-ghost" type="button" id="pfCancelBtn">Отмена</button>
              <button class="btn btn-accent" type="submit">Сохранить профиль</button>
            </div>
          </form>
        </div>`
      : "";

    const commentsHtml = activeProfileComments.length
      ? activeProfileComments
          .map((c) => {
            const cDate = new Date(c.created_at).toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
            const canDel = currentUserId && (c.author_id === currentUserId || p.id === currentUserId || isAdmin);
            const cFac = getFaction(c.author_faction);
            return `<div class="wall-comment">
              <div class="wall-comment-head">
                <div>
                  <button class="wall-author-btn" type="button" data-open-profile="${esc(c.author_id)}" style="color:${cFac.color};">${esc(c.author_nick)}</button>
                  ${c.author_is_admin ? `<span class="home-ver-pill" style="margin-left:4px;">Админ</span>` : ""}
                  <span style="color:var(--text-dim); margin-left:6px; font-size:11px;">${esc(cDate)}</span>
                </div>
                ${canDel ? `<button class="btn btn-sm btn-ghost" type="button" data-del-pcomment="${esc(c.id)}" style="padding:2px 7px; font-size:11px;">Удалить</button>` : ""}
              </div>
              <div class="wall-comment-body">${esc(c.body)}</div>
            </div>`;
          })
          .join("")
      : `<div style="color:var(--text-dim); font-size:13px; margin-top:8px;">На стене пока пусто — оставь первую запись.</div>`;

    const wallComposer = currentUserId
      ? `<form id="profileCommentForm" style="display:flex; gap:8px; margin-top:6px;">
          <input class="text-ctrl" id="profileCommentInput" maxlength="400" placeholder="Написать на стене игрока..." required style="flex:1;" />
          <button class="btn btn-sm btn-accent" type="submit">Отправить</button>
        </form>`
      : `<div style="font-size:12.5px; color:var(--text-muted); margin-top:6px;"><a href="#" id="profileSignInToComment">Войди в аккаунт</a>, чтобы писать на стене и ставить +rep.</div>`;

    const adminActions = isAdmin && !isOwn
      ? `<button class="btn btn-sm btn-ghost" type="button" id="profileOpenAdminBtn">Управлять в админке →</button>`
      : "";

    host.innerHTML = `
      <div class="panel">
        <div class="profile-hero">
          <div class="profile-hero-left">
            <div class="player-avatar lg">${esc(nickInitials(p.nick))}</div>
            <div style="min-width:0; flex:1;">
              <h1 class="profile-nick">
                <span>${esc(p.nick)}</span>
                ${p.is_admin ? `<span class="home-ver-pill">Админ</span>` : ""}
                ${p.banned ? `<span class="app-status-badge app-status-rejected">Заблокирован</span>` : ""}
              </h1>
              <div class="profile-role-line" style="color:${fac.color};">${esc(fac.name)}${p.rank ? ` · ${esc(p.rank)}` : ""}</div>
              ${p.status_text ? `<div class="profile-status-line">${esc(p.status_text)}</div>` : ""}
              ${contacts.length ? `<div class="profile-contacts-row">${contacts.join("")}</div>` : ""}
            </div>
          </div>
          ${adminActions}
        </div>
        <div class="profile-metrics">
          <span>+rep: <strong>${kudosCnt}</strong></span>
          <span>·</span>
          <span>Тесты: <strong>${p.quiz_avg ? `${p.quiz_avg}% (${p.quiz_topics_count})` : "—"}</strong></span>
          <span>·</span>
          <span>Избранное: <strong>${Number(p.favorites_count || 0)}</strong></span>
          <span>·</span>
          <span>На портале с <strong>${esc(regDate)}</strong></span>
        </div>
      </div>

      ${editFormHtml}

      <div class="profile-grid-2">
        <div class="panel">
          <div class="panel-title"><span>Стена</span><span style="font-size:12px; color:var(--text-dim);">${activeProfileComments.length}</span></div>
          ${wallComposer}
          ${commentsHtml}
        </div>
        <div class="panel">
          <div class="panel-title"><span>О себе</span></div>
          <div style="font-size:13.5px; color:${p.bio ? "var(--text-muted)" : "var(--text-dim)"}; white-space:pre-wrap; line-height:1.55;">
            ${p.bio ? esc(p.bio) : (canEdit ? "Пока пусто. Нажми «Редактировать», чтобы рассказать о себе и указать контакты." : "Пользователь пока ничего не указал о себе.")}
          </div>
        </div>
      </div>
    `;

    host.querySelectorAll("[data-prof-copy]").forEach((b) => {
      b.addEventListener("click", async () => {
        const val = b.dataset.profCopy || "";
        try { await navigator.clipboard.writeText(val); } catch (_) {}
        toast(`Скопировано: ${val}`);
      });
    });
    $("profileSignInToComment")?.addEventListener("click", (e) => {
      e.preventDefault();
      openAuthModal("login");
    });
    $("profileOpenAdminBtn")?.addEventListener("click", () => {
      showView("admin");
      document.querySelector('[data-adm-tab="accounts"]')?.click();
    });
    $("pfCancelBtn")?.addEventListener("click", () => {
      profileEditMode = false;
      renderProfileView(profileId);
    });
    $("profileEditForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const steamVal = ($("pfSteam")?.value || "").trim();
      if (steamVal && !/^https?:\/\/(www\.)?steamcommunity\.com\//i.test(steamVal)) {
        toast("Ссылка Steam должна начинаться с https://steamcommunity.com/");
        return;
      }
      const patch = {
        status_text: ($("pfStatus")?.value || "").trim().slice(0, 80),
        callsign: ($("pfCallsign")?.value || "").trim().slice(0, 32),
        unturned_nick: ($("pfUnturned")?.value || "").trim().slice(0, 40),
        discord_tag: ($("pfDiscord")?.value || "").trim().slice(0, 40),
        steam_url: steamVal.slice(0, 200),
        bio: ($("pfBio")?.value || "").trim().slice(0, 500),
      };
      try {
        const { error } = await sb.from("profiles").update(patch).eq("id", p.id);
        if (error) throw error;
        Object.assign(p, patch);
        profileEditMode = false;
        toast("Профиль обновлён");
        renderProfileView(p.id);
      } catch (err) {
        console.error("profile update:", err);
        toast("Не удалось сохранить профиль");
      }
    });
    $("profileCommentForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const inp = $("profileCommentInput");
      const body = (inp?.value || "").trim();
      if (!body || !currentUserId) return;
      try {
        const { error } = await sb
          .from("profile_comments")
          .insert({ target_id: p.id, author_id: currentUserId, body: body.slice(0, 400) });
        if (error) throw error;
        p.comments_count = Number(p.comments_count || 0) + 1;
        await loadProfileComments(p.id);
        renderProfileView(p.id);
        toast("Запись добавлена");
      } catch (err) {
        console.error("comment insert:", err);
        toast("Не удалось отправить комментарий");
      }
    });
    host.querySelectorAll("[data-del-pcomment]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const cid = btn.dataset.delPcomment;
        try {
          const { error } = await sb.from("profile_comments").delete().eq("id", cid);
          if (error) throw error;
          p.comments_count = Math.max(0, Number(p.comments_count || 0) - 1);
          await loadProfileComments(p.id);
          renderProfileView(p.id);
          toast("Комментарий удалён");
        } catch (err) {
          console.error("comment delete:", err);
          toast("Не удалось удалить комментарий");
        }
      });
    });
  }

  // Bind UI Events
  function bindEvents() {
    $("menuToggleBtn").addEventListener("click", () => {
      document.body.classList.toggle("sidebar-open");
    });
    $("sidebarBackdrop").addEventListener("click", closeMobileSidebar);
    $("brandHomeBtn").addEventListener("click", () => showView("home"));
    $("userProfileBtn").addEventListener("click", () => {
      if (currentUserId) openProfile(currentUserId);
      else showView("settings");
    });
    $("playersRefreshBtn")?.addEventListener("click", () => loadAndRenderPlayers(true));
    $("playersSearchInput")?.addEventListener("input", renderPlayersGrid);
    $("playersFactionFilter")?.addEventListener("change", renderPlayersGrid);
    $("profileBackBtn")?.addEventListener("click", () => showView("players"));
    $("profileCopyLinkBtn")?.addEventListener("click", async () => {
      if (!activeProfileId) return;
      const shareUrl = `${window.location.origin}${window.location.pathname}?profile=${encodeURIComponent(activeProfileId)}`;
      try {
        await navigator.clipboard.writeText(shareUrl);
      } catch (_) {
        const ta = document.createElement("textarea");
        ta.value = shareUrl;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      toast("Ссылка на профиль скопирована");
    });
    $("profileEditToggleBtn")?.addEventListener("click", () => {
      profileEditMode = !profileEditMode;
      if (activeProfileId) renderProfileView(activeProfileId);
    });
    $("profileKudosBtn")?.addEventListener("click", toggleProfileKudos);
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-profile]");
      if (btn && btn.dataset.openProfile) {
        openProfile(btn.dataset.openProfile);
      }
    });
    $("headerAuthBtn").addEventListener("click", () => {
      if (currentUserId && accounts[currentUserId]) logoutAccount();
      else openAuthModal("login");
    });
    $("settingsLoginBtn").addEventListener("click", () => openAuthModal("register"));
    $("settingsLogoutBtn").addEventListener("click", logoutAccount);
    $("authCloseBtn").addEventListener("click", closeAuthModal);
    $("authGuestBtn").addEventListener("click", () => {
      closeAuthModal();
      if (currentUserId) logoutAccount();
    });
    $("authModal").addEventListener("click", (e) => {
      if (e.target === $("authModal")) closeAuthModal();
    });
    $("lbCloseBtn").addEventListener("click", closeLightbox);
    $("lbPrevBtn").addEventListener("click", () => {
      if (lbItems.length < 2) return;
      lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length;
      updateLightbox();
    });
    $("lbNextBtn").addEventListener("click", () => {
      if (lbItems.length < 2) return;
      lbIndex = (lbIndex + 1) % lbItems.length;
      updateLightbox();
    });
    $("imgLightbox").addEventListener("click", (e) => {
      if (e.target === $("imgLightbox")) closeLightbox();
    });
    document.querySelectorAll("[data-auth-tab]").forEach((b) => {
      b.addEventListener("click", () => switchAuthTab(b.dataset.authTab));
    });

    // Login submit
    $("authLoginForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const nick = $("loginNick").value.trim();
      const pass = $("loginPass").value;
      if (sb) {
        try {
          const email = await nickToAuthEmail(nick);
          const { error } = await sb.auth.signInWithPassword({ email, password: pass });
          if (error) {
            showAuthError(error.message.includes("Invalid login") ? "Неверный ник или пароль." : error.message);
            return;
          }
          await sbSyncSession();
          if (!currentUserId) return;
          $("loginPass").value = "";
          closeAuthModal();
          buildSidebar();
          syncSettingsUI();
          renderHome();
          if (currentView === "favorites") renderFavorites();
          toast(`С возвращением, ${state.userName}!`);
        } catch (err) {
          showAuthError(err.message || "Ошибка входа.");
        }
        return;
      }
      const key = nick.toLowerCase();
      const acc = accounts[key];
      if (!acc) {
        showAuthError("Аккаунт с таким ником не найден. Перейди на вкладку «Регистрация».");
        return;
      }
      if (acc.banned) {
        showAuthError("Этот аккаунт заблокирован администратором.");
        return;
      }
      const hashed = await hashPassword(pass, acc.salt);
      if (hashed !== acc.passHash) {
        showAuthError("Неверный пароль.");
        return;
      }
      $("loginPass").value = "";
      closeAuthModal();
      activateAccount(key);
      toast(`С возвращением, ${acc.nick}!`);
    });

    // Register submit — always Civilian; faction and rank are granted by Admin via application
    $("authRegForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const nick = $("regNick").value.trim();
      const pass = $("regPass").value;
      if (nick.length < 2) {
        showAuthError("Ник должен быть минимум 2 символа.");
        return;
      }
      if (pass.length < 6) {
        showAuthError("Пароль должен быть минимум 6 символов.");
        return;
      }
      if (sb) {
        try {
          const resp = await fetch(`${SB_CFG.url}/functions/v1/auth-register`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              apikey: SB_CFG.anonKey,
            },
            body: JSON.stringify({ nick, password: pass }),
          });
          const payload = await resp.json().catch(() => ({}));
          if (!resp.ok) {
            showAuthError(payload.error || "Ошибка регистрации.");
            return;
          }
          const email = payload.email || (await nickToAuthEmail(nick));
          const { error: loginErr } = await sb.auth.signInWithPassword({ email, password: pass });
          if (loginErr) {
            showAuthError(loginErr.message || "Аккаунт создан, но не удалось войти автоматически.");
            return;
          }
          await sbSyncSession();
          $("regPass").value = "";
          closeAuthModal();
          buildSidebar();
          syncSettingsUI();
          renderHome();
          toast(`Аккаунт «${nick}» создан со статусом Гражданский! Подать заявку можно в Настройках.`);
        } catch (err) {
          showAuthError(err.message || "Ошибка регистрации.");
        }
        return;
      }
      const key = nick.toLowerCase();
      if (accounts[key]) {
        showAuthError("Такой ник уже зарегистрирован — войди во вкладке «Вход».");
        return;
      }
      const salt = randomSalt();
      const passHash = await hashPassword(pass, salt);
      accounts[key] = {
        nick,
        salt,
        passHash,
        faction: "civilian",
        rank: "",
        createdAt: new Date().toISOString(),
        data: {
          theme: state.theme,
          favorites: [],
          quizBest: {},
          quizSeenIds: [],
          searchLayout: state.searchLayout || "classic",
          searchHistory: [],
        },
      };
      saveAccounts();
      $("regPass").value = "";
      closeAuthModal();
      activateAccount(key);
      toast(`Аккаунт «${nick}» создан со статусом Гражданский! Подать заявку можно в Настройках.`);
    });

    $("setUserFaction").addEventListener("change", (e) => {
      const fid = e.target.value;
      populateRankSelect($("setUserRank"), fid, "");
      $("setRankField").style.display = fid === "civilian" ? "none" : "flex";
    });

    // Сохранение профиля (фракцию и звание обычный игрок сам не меняет!)
    $("saveAccountBtn").addEventListener("click", () => {
      const newNick = $("setUserName").value.trim() || "Гость";
      if (newNick.length < 2) {
        toast("Ник должен быть минимум 2 символа");
        return;
      }
      state.userName = newNick;
      if (isAdmin) {
        const newFac = $("setUserFaction").value || "civilian";
        state.faction = newFac;
        state.rank = newFac === "civilian" ? "" : $("setUserRank").value;
      }
      saveState();
      buildSidebar();
      renderSettingsAccounts();
      renderHome();
      toast(`Профиль сохранён: ${newNick} • ${getRoleDisplay()} ✓`);
    });

    // Заявка на фракцию со скриншотом из Unturned
    $("applySignInLink")?.addEventListener("click", (e) => {
      e.preventDefault();
      openAuthModal("register");
    });
    $("applyFaction").addEventListener("change", (e) => {
      populateRankSelect($("applyRank"), e.target.value, "");
    });
    $("applyScreenshot").addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      const wrap = $("applyShotPreviewWrap");
      if (!file) {
        pendingScreenshotDataUrl = "";
        wrap.classList.remove("show");
        return;
      }
      try {
        const dataUrl = await compressImageToDataUrl(file);
        pendingScreenshotDataUrl = dataUrl;
        $("applyShotPreviewImg").src = dataUrl;
        const kb = Math.round((dataUrl.length * 0.75) / 1024);
        $("applyShotInfo").textContent = `${file.name} • сжато, ${kb} КБ`;
        wrap.classList.add("show");
      } catch (err) {
        pendingScreenshotDataUrl = "";
        wrap.classList.remove("show");
        toast(err.message || "Ошибка загрузки скриншота");
      }
    });
    $("applyShotPreviewImg").addEventListener("click", () => {
      if (pendingScreenshotDataUrl) {
        openLightbox([{ src: pendingScreenshotDataUrl, caption: "Предпросмотр скриншота ника в Unturned" }], 0);
      }
    });
    $("factionApplyForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!currentUserId || !accounts[currentUserId]) {
        openAuthModal("register");
        return;
      }
      const faction = $("applyFaction").value;
      const rank = $("applyRank").value;
      const unturnedNick = $("applyUnturnedNick").value.trim();
      const comment = $("applyComment").value.trim();
      if (!faction || faction === "civilian" || !rank) {
        toast("Выбери фракцию и звание");
        return;
      }
      if (unturnedNick.length < 2) {
        toast("Укажи свой ник в Unturned");
        return;
      }
      if (!pendingScreenshotDataUrl) {
        toast("Прикрепи скриншот ника в игре Unturned");
        return;
      }
      if (sb) {
        try {
          const blob = dataUrlToBlob(pendingScreenshotDataUrl);
          const path = `${currentUserId}/${Date.now()}_${Math.random().toString(16).slice(2, 8)}.jpg`;
          const { error: upErr } = await sb.storage.from(SB_BUCKET).upload(path, blob, {
            contentType: "image/jpeg",
            upsert: false,
          });
          if (upErr) {
            toast(`Ошибка загрузки скриншота: ${upErr.message}`);
            return;
          }
          const { error: insErr } = await sb.from("applications").insert({
            user_id: currentUserId,
            account_nick: accounts[currentUserId].nick,
            unturned_nick: unturnedNick,
            faction,
            rank,
            comment,
            screenshot_path: path,
            status: "pending",
          });
          if (insErr) {
            await sb.storage.from(SB_BUCKET).remove([path]).catch(() => {});
            toast(`Ошибка отправки заявки: ${insErr.message}`);
            return;
          }
          if (isAdmin) await sbLoadAdminData();
          else await sbLoadOwnApplications();
        } catch (err) {
          toast(`Ошибка отправки: ${err.message || err}`);
          return;
        }
      } else {
        applications.push({
          id: `app_${Date.now()}_${Math.random().toString(16).slice(2, 6)}`,
          accountId: currentUserId,
          accountNick: accounts[currentUserId].nick,
          unturnedNick,
          faction,
          rank,
          comment,
          screenshot: pendingScreenshotDataUrl,
          status: "pending",
          adminNote: "",
          createdAt: Date.now(),
        });
        if (!saveApplications()) {
          applications.pop();
          return;
        }
      }
      $("applyUnturnedNick").value = "";
      $("applyComment").value = "";
      $("applyScreenshot").value = "";
      pendingScreenshotDataUrl = "";
      $("applyShotPreviewWrap").classList.remove("show");
      buildSidebar();
      renderApplyPanel();
      toast("Заявка отправлена на рассмотрение администратору ✓");
    });

    // Админ-панель (вход только через отдельный аккаунт администратора)
    $("adminLogoutBtn").addEventListener("click", () => {
      logoutAccount();
    });
    $("adminSetupCloseBtn")?.addEventListener("click", () => {
      $("adminSetupModal").classList.remove("open");
      $("adminSetupModal").setAttribute("aria-hidden", "true");
    });
    $("adminSetupForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const nick = $("admNewNick").value.trim();
      const pass = $("admNewPass").value;
      const errEl = $("adminSetupError");
      errEl.classList.remove("show");
      if (nick.length < 2 || pass.length < 6) {
        errEl.textContent = "Укажи ник от 2 символов и пароль от 6 символов.";
        errEl.classList.add("show");
        return;
      }
      const key = nick.toLowerCase();
      const salt = randomSalt();
      const passHash = await hashPassword(pass, salt);
      accounts[key] = {
        nick,
        salt,
        passHash,
        isAdmin: true,
        faction: "civilian",
        rank: "",
        createdAt: new Date().toISOString(),
        data: {
          theme: state.theme,
          favorites: [],
          quizBest: {},
          quizSeenIds: [],
          searchLayout: state.searchLayout || "classic",
          searchHistory: [],
        },
      };
      saveAccounts();
      $("adminSetupModal").classList.remove("open");
      $("adminSetupModal").setAttribute("aria-hidden", "true");
      $("admNewPass").value = "";
      activateAccount(key);
      showView("admin");
      toast(`Аккаунт администратора «${nick}» создан ✓`);
    });
    $("bugScreenshot")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      const wrap = $("bugShotPreviewWrap");
      if (!file) { pendingBugScreenshotDataUrl = ""; wrap?.classList.remove("show"); return; }
      try {
        const dataUrl = await compressImageToDataUrl(file);
        pendingBugScreenshotDataUrl = dataUrl;
        $("bugShotPreviewImg").src = dataUrl;
        $("bugShotInfo").textContent = `${file.name} • сжато, ${Math.round((dataUrl.length * 0.75) / 1024)} КБ`;
        wrap?.classList.add("show");
      } catch (err) {
        pendingBugScreenshotDataUrl = "";
        wrap?.classList.remove("show");
        toast(err.message || "Ошибка загрузки скриншота");
      }
    });
    $("bugReportForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!sb) { toast("Отправка баг-репортов работает через облако"); return; }
      const category = $("bugCategory").value || "Баг";
      const title = $("bugTitle").value.trim();
      const description = $("bugDesc").value.trim();
      if (title.length < 2 || description.length < 3) { toast("Заполни заголовок и описание"); return; }
      let shotPath = "";
      if (pendingBugScreenshotDataUrl && currentUserId) {
        const blob = dataUrlToBlob(pendingBugScreenshotDataUrl);
        shotPath = `${currentUserId}/bug_${Date.now()}_${Math.random().toString(16).slice(2, 7)}.jpg`;
        const { error: upErr } = await sb.storage.from(SB_BUCKET).upload(shotPath, blob, { contentType: "image/jpeg", upsert: false });
        if (upErr) { toast(`Скриншот не загружен: ${upErr.message}`); shotPath = ""; }
      }
      const { error } = await sb.from("bug_reports").insert({
        user_id: currentUserId || null,
        author_nick: currentUserId && accounts[currentUserId] ? accounts[currentUserId].nick : (state.userName || "Гость"),
        source: "web",
        category,
        title,
        description,
        screenshot_path: shotPath,
        status: "open",
      });
      if (error) { toast(`Ошибка отправки: ${error.message}`); return; }
      $("bugReportForm").reset();
      pendingBugScreenshotDataUrl = "";
      $("bugShotPreviewWrap")?.classList.remove("show");
      if (isAdmin) await sbLoadAdminData();
      else if (currentUserId) await sbLoadOwnApplications();
      buildSidebar();
      renderMyBugReports();
      toast("Сообщение отправлено администратору ✓");
    });
    document.querySelectorAll("[data-bug-flt]").forEach((btn) => {
      btn.addEventListener("click", () => { adminBugFilter = btn.dataset.bugFlt; renderAdminBugsTab(); });
    });
    $("adminBugSearch")?.addEventListener("input", renderAdminBugsTab);
    $("adminBugSourceFilter")?.addEventListener("change", renderAdminBugsTab);
    $("adminClearClosedBugsBtn")?.addEventListener("click", async () => {
      const closed = cloudBugReports.filter((b) => b.status === "resolved" || b.status === "closed");
      if (!closed.length) { toast("Решённых или закрытых обращений нет"); return; }
      if (!sb || !confirm(`Удалить закрытые и решённые обращения: ${closed.length}?`)) return;
      const paths = closed.map((b) => b.screenshot_path).filter(Boolean);
      if (paths.length) await sb.storage.from(SB_BUCKET).remove(paths).catch(() => {});
      const { error } = await sb.from("bug_reports").delete().in("status", ["resolved", "closed"]);
      if (error) { toast(`Ошибка: ${error.message}`); return; }
      await sbLogAudit("Очистка багов", `Удалено: ${closed.length}`);
      await sbLoadAdminData();
      buildSidebar();
      renderAdminPanel();
      toast("Закрытые обращения удалены ✓");
    });
    document.querySelectorAll("[data-adm-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchAdminTab(btn.dataset.admTab));
    });
    $("adminRefreshBtn")?.addEventListener("click", async () => {
      if (sb) {
        await sbLoadAdminData();
        applyRuleOverridesToData();
        buildIndex();
        buildSidebar();
        renderHome();
        renderChangelog();
      }
      renderAdminPanel();
      toast("Данные обновлены ✓");
    });
    $("adminAppSearch")?.addEventListener("input", () => { if (currentView === "admin") renderAdminPanel(); });
    $("adminAppFacFilter")?.addEventListener("change", () => { if (currentView === "admin") renderAdminPanel(); });
    $("adminClearProcessedAppsBtn")?.addEventListener("click", async () => {
      const processed = applications.filter((a) => a.status !== "pending");
      if (!processed.length) { toast("Обработанных заявок нет"); return; }
      if (!confirm(`Удалить все обработанные заявки: ${processed.length}?`)) return;
      if (sb) {
        const paths = processed.map((a) => a.screenshotPath).filter(Boolean);
        if (paths.length) await sb.storage.from(SB_BUCKET).remove(paths).catch(() => {});
        const { error } = await sb.from("applications").delete().in("status", ["approved", "rejected"]);
        if (error) { toast(`Ошибка: ${error.message}`); return; }
        await sbLogAudit("Очистка заявок", `Удалено: ${processed.length}`);
        await sbLoadAdminData();
      } else {
        applications = applications.filter((a) => a.status === "pending");
        saveApplications();
      }
      buildSidebar();
      renderAdminPanel();
      toast("Обработанные заявки удалены ✓");
    });
    $("admCreateFac")?.addEventListener("change", (e) => populateRankSelect($("admCreateRank"), e.target.value, ""));
    $("adminCreateAccForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const nick = $("admCreateNick").value.trim();
      const pass = $("admCreatePass").value;
      const fac = $("admCreateFac").value || "civilian";
      const rank = fac === "civilian" ? "" : $("admCreateRank").value;
      const makeAdm = Boolean($("admCreateIsAdmin").checked);
      if (!sb) { toast("Создание через панель доступно в облачном режиме"); return; }
      try {
        const resp = await fetch(`${SB_CFG.url}/functions/v1/auth-register`, {
          method: "POST",
          headers: { "Content-Type": "application/json", apikey: SB_CFG.anonKey },
          body: JSON.stringify({ nick, password: pass }),
        });
        const payload = await resp.json().catch(() => ({}));
        if (!resp.ok) { toast(`Ошибка: ${payload.error || resp.status}`); return; }
        if (payload.id) {
          await sb.from("profiles").update({ faction: fac, rank, is_admin: makeAdm }).eq("id", payload.id);
        }
        await sbLogAudit("Создание аккаунта", nick, `${getFaction(fac).short} ${rank}${makeAdm ? " • Админ" : ""}`);
        $("adminCreateAccForm").reset();
        populateRankSelect($("admCreateRank"), $("admCreateFac").value, "");
        await sbLoadAdminData();
        renderAdminPanel();
        toast(`Аккаунт «${nick}» создан ✓`);
      } catch (err) {
        toast(`Ошибка: ${err.message || err}`);
      }
    });
    document.querySelectorAll("[data-admin-flt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        adminFilter = btn.dataset.adminFlt;
        renderAdminPanel();
      });
    });
    $("adminAccSearch")?.addEventListener("input", () => { if (currentView === "admin") renderAdminPanel(); });
    $("adminAccFacFilter")?.addEventListener("change", () => { if (currentView === "admin") renderAdminPanel(); });
    $("adminAccStatusFilter")?.addEventListener("change", () => { if (currentView === "admin") renderAdminPanel(); });

    // Admin announcements form
    $("admNewsCancelEditBtn")?.addEventListener("click", () => {
      $("adminNewsForm").reset();
      $("admNewsEditId").value = "";
      $("admNewsFormTitle").textContent = "📢 Опубликовать объявление или обновление";
      $("admNewsCancelEditBtn").style.display = "none";
    });
    $("adminNewsForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!sb) return;
      const editId = $("admNewsEditId").value;
      const payload = {
        title: $("admNewsTitle").value.trim(),
        tag: $("admNewsTag").value || "Новость",
        version: $("admNewsVersion").value.trim(),
        body: $("admNewsBody").value.trim(),
        pinned: Boolean($("admNewsPinned").checked),
        author_nick: state.userName,
        updated_at: new Date().toISOString(),
      };
      const res = editId
        ? await sb.from("announcements").update(payload).eq("id", editId)
        : await sb.from("announcements").insert(payload);
      if (res.error) { toast(`Ошибка: ${res.error.message}`); return; }
      await sbLogAudit(editId ? "Редактирование новости" : "Публикация новости", payload.title);
      $("adminNewsForm").reset();
      $("admNewsEditId").value = "";
      $("admNewsFormTitle").textContent = "📢 Опубликовать объявление или обновление";
      $("admNewsCancelEditBtn").style.display = "none";
      await sbLoadAdminData();
      renderHome();
      renderChangelog();
      renderAdminPanel();
      toast(editId ? "Запись обновлена ✓" : "Объявление опубликовано для всех ✓");
    });

    // Admin rule editor
    $("admRuleSearchInput")?.addEventListener("input", renderAdminRuleSearch);
    $("admRuleResetFormBtn")?.addEventListener("click", () => {
      $("adminRuleForm").reset();
      $("admRuleUid").value = "";
    });
    $("adminRuleForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!sb) return;
      const existingUid = $("admRuleUid").value.trim();
      const pageTitle = $("admRulePage").value;
      const pg = PAGES_BY_TITLE.get(pageTitle);
      const isEdit = Boolean(existingUid && BASE_RULES.some((r) => r.u === existingUid));
      const uid = existingUid || `custom_${Date.now()}_${Math.random().toString(16).slice(2, 6)}`;
      const payload = {
        rule_uid: uid,
        action: existingUid ? (isEdit ? "edit" : "add") : "add",
        page_title: pageTitle,
        category: pg?.category || "Правила сервера",
        code: $("admRuleCode").value.trim(),
        title: $("admRuleTitle").value.trim(),
        body: $("admRuleBody").value.trim(),
        sanction: $("admRuleSanction").value.trim(),
        updated_by: state.userName,
        updated_at: new Date().toISOString(),
      };
      const { error } = await sb.from("rule_overrides").upsert(payload);
      if (error) { toast(`Ошибка: ${error.message}`); return; }
      await sbLogAudit(payload.action === "add" ? "Добавление правила" : "Правка правила", `${pageTitle} ${payload.code}`);
      $("adminRuleForm").reset();
      $("admRuleUid").value = "";
      await sbLoadAdminData();
      applyRuleOverridesToData();
      buildIndex();
      renderHome();
      renderAdminPanel();
      toast("Правило сохранено для всех игроков ✓");
    });

    // Admin portal settings & audit log
    $("adminSiteSettingsForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!sb) return;
      const rows = [
        { key: "applications_open", value: Boolean($("admSetAppsOpen").checked), updated_at: new Date().toISOString() },
        { key: "banner_enabled", value: Boolean($("admSetBannerEnabled").checked), updated_at: new Date().toISOString() },
        { key: "banner_text", value: $("admSetBannerText").value.trim(), updated_at: new Date().toISOString() },
        { key: "banner_style", value: $("admSetBannerStyle").value || "info", updated_at: new Date().toISOString() },
        { key: "welcome_note", value: $("admSetWelcomeNote").value.trim(), updated_at: new Date().toISOString() },
      ];
      const { error } = await sb.from("site_settings").upsert(rows);
      if (error) { toast(`Ошибка: ${error.message}`); return; }
      await sbLogAudit("Настройки портала", "Обновлены глобальные параметры сайта");
      await sbLoadAdminData();
      applySiteBanner();
      renderHome();
      renderApplyPanel();
      renderAdminPortalTab();
      toast("Настройки портала сохранены для всех ✓");
    });
    $("adminClearAuditBtn")?.addEventListener("click", async () => {
      if (!sb || !cloudAuditLog.length || !confirm("Очистить весь журнал действий?")) return;
      const ids = cloudAuditLog.map((x) => x.id);
      const { error } = await sb.from("admin_audit_log").delete().in("id", ids);
      if (error) { toast(`Ошибка: ${error.message}`); return; }
      await sbLoadAdminData();
      renderAdminPortalTab();
      toast("Журнал очищен");
    });
    $("adminExportBtn")?.addEventListener("click", () => {
      const payload = JSON.stringify(
        {
          exportedAt: new Date().toISOString(),
          accounts,
          applications,
          announcements: cloudAnnouncements,
          bugReports: cloudBugReports,
          ruleOverrides: cloudRuleOverrides,
          siteSettings: cloudSiteSettings,
          auditLog: cloudAuditLog,
        },
        null,
        2
      );
      const blob = new Blob([payload], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `gsrp-codex-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast("Полный бэкап портала экспортирован ✓");
    });
    $("adminImportInput")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      if (sb) {
        toast("В облачном режиме импорт выполняется через Supabase Dashboard → Database", 4200);
        e.target.value = "";
        return;
      }
      try {
        const data = JSON.parse(await file.text());
        if (data.accounts && typeof data.accounts === "object") {
          accounts = data.accounts;
          saveAccounts();
        }
        if (Array.isArray(data.applications)) {
          applications = data.applications;
          saveApplications();
        }
        buildSidebar();
        syncSettingsUI();
        renderAdminPanel();
        toast("База успешно импортирована ✓");
      } catch (err) {
        toast(`Ошибка импорта: ${err.message || err}`);
      }
      e.target.value = "";
    });

    document.querySelectorAll("[data-go]").forEach((b) => {
      b.addEventListener("click", () => showView(b.dataset.go));
    });

    // Global header search
    let topTimer = null;
    $("topSearchInput").addEventListener("input", (e) => {
      if (state.searchLayout === "dialog") return;
      const val = e.target.value;
      clearTimeout(topTimer);
      topTimer = setTimeout(() => {
        $("searchInput").value = val;
        if (currentView !== "search") showView("search");
        runSearchUI(val);
      }, 120);
    });
    $("topSearchInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const val = e.target.value.trim();
        showView("search");
        if (state.searchLayout === "dialog") {
          submitDialogSearch(val);
        } else {
          $("searchInput").value = e.target.value;
          runSearchUI(e.target.value);
        }
      }
    });

    // Ctrl+K shortcut
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        $("topSearchInput").focus();
        $("topSearchInput").select();
      } else if (e.key === "Escape") {
        closeLightbox();
        closeAuthModal();
        closeMobileSidebar();
      } else if ($("imgLightbox").classList.contains("open")) {
        if (e.key === "ArrowLeft" && lbItems.length > 1) {
          lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length;
          updateLightbox();
        } else if (e.key === "ArrowRight" && lbItems.length > 1) {
          lbIndex = (lbIndex + 1) % lbItems.length;
          updateLightbox();
        }
      }
    });

    // Quick theme cycle
    $("quickThemeBtn").addEventListener("click", () => {
      const next = THEME_ORDER[(THEME_ORDER.indexOf(uiPrefs.theme) + 1) % THEME_ORDER.length];
      applyTheme(next);
      toast(`Тема: ${THEME_LABELS[next] || next}`);
    });

    // Search layout toggle (Classic / Dialog with history)
    $("layoutClassicBtn").addEventListener("click", () => applySearchLayout("classic"));
    $("layoutDialogBtn").addEventListener("click", () => applySearchLayout("dialog"));

    // Dialog search controls
    $("dlgSendBtn").addEventListener("click", () => submitDialogSearch($("dlgInput").value));
    $("dlgInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        submitDialogSearch($("dlgInput").value);
      }
    });
    $("dlgClearHistoryBtn").addEventListener("click", () => {
      state.searchHistory = [];
      saveState();
      renderDialogHistory();
      toast("История поиска очищена");
    });
    document.querySelectorAll("[data-dlg-sample]").forEach((btn) => {
      btn.addEventListener("click", () => submitDialogSearch(btn.dataset.dlgSample));
    });
    $("dlgVoiceBtn").addEventListener("click", (e) => {
      startVoice((t) => submitDialogSearch(t), e.currentTarget);
    });
    $("dlgCatSelect").addEventListener("change", (e) => {
      $("searchCatSelect").value = e.target.value;
    });

    // Search view controls
    let sTimer = null;
    $("searchInput").addEventListener("input", (e) => {
      $("topSearchInput").value = e.target.value;
      clearTimeout(sTimer);
      sTimer = setTimeout(() => runSearchUI(e.target.value), 90);
    });
    $("searchClearBtn").addEventListener("click", () => {
      $("searchInput").value = "";
      $("topSearchInput").value = "";
      runSearchUI("");
      $("searchInput").focus();
    });
    $("searchCatSelect").addEventListener("change", (e) => {
      $("dlgCatSelect").value = e.target.value;
      runSearchUI($("searchInput").value);
    });
    document.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        searchMode = btn.dataset.mode;
        document.querySelectorAll("[data-mode]").forEach((b) => b.classList.toggle("active", b.dataset.mode === searchMode));
        runSearchUI($("searchInput").value);
      });
    });
    document.querySelectorAll("[data-sample]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const q = btn.dataset.sample;
        $("searchInput").value = q;
        $("topSearchInput").value = q;
        runSearchUI(q);
      });
    });

    // Voice buttons
    $("topVoiceBtn").addEventListener("click", (e) => {
      startVoice((t) => {
        $("topSearchInput").value = t;
        showView("search");
        if (state.searchLayout === "dialog") {
          submitDialogSearch(t);
        } else {
          $("searchInput").value = t;
          runSearchUI(t);
        }
      }, e.currentTarget);
    });
    $("searchVoiceBtn").addEventListener("click", (e) => {
      startVoice((t) => {
        $("searchInput").value = t;
        $("topSearchInput").value = t;
        runSearchUI(t);
      }, e.currentTarget);
    });

    // Doc reader
    $("docFilterInput").addEventListener("input", (e) => renderDocRules(currentDocTitle, e.target.value));
    $("docCopyAllBtn").addEventListener("click", () => {
      const rules = DATA.rules.filter((r) => r.p === currentDocTitle);
      const txt = rules.map((r) => `${r.k ? `[${r.k}] ` : ""}${r.t ? r.t + " — " : ""}${r.b}${r.n ? ` — Наказание: ${r.n}` : ""}`).join("\n\n");
      navigator.clipboard?.writeText(txt).then(() => toast("Документ скопирован"));
    });

    // Quiz
    $("quizCatSelect").addEventListener("change", updateQuizBestLabel);
    $("quizStartBtn").addEventListener("click", startQuiz);
    $("quizNextBtn").addEventListener("click", () => {
      quizState.idx++;
      if (quizState.idx >= quizState.questions.length) finishQuiz();
      else renderQuizQuestion();
    });
    $("quizAbortBtn").addEventListener("click", () => {
      $("quizRunPanel").style.display = "none";
      $("quizSetupPanel").style.display = "block";
    });
    $("quizRetryBtn").addEventListener("click", startQuiz);
    $("quizHomeBtn").addEventListener("click", () => {
      $("quizResultPanel").style.display = "none";
      $("quizSetupPanel").style.display = "block";
    });

    // Favorites
    $("favClearBtn").addEventListener("click", () => {
      if (!state.favorites.length) return;
      state.favorites = [];
      saveState();
      buildSidebar();
      renderFavorites();
      toast("Избранное очищено");
    });

    // Changelog
    $("changelogRefreshBtn").addEventListener("click", async () => {
      await fetchChangelog();
      renderChangelog();
      toast("Список обновлений обновлён");
    });

    // Appearance customizer
    document.querySelectorAll("[data-theme-pick]").forEach((b) => {
      b.addEventListener("click", () => { applyAppearance({ theme: b.dataset.themePick, customAccent: "" }); saveState(); });
    });
    document.querySelectorAll("[data-accent-pick]").forEach((b) => {
      b.addEventListener("click", () => { applyAppearance({ customAccent: b.dataset.accentPick }); });
    });
    $("customAccentInput")?.addEventListener("input", (e) => {
      applyAppearance({ customAccent: e.target.value });
    });
    $("clearCustomAccentBtn")?.addEventListener("click", () => {
      applyAppearance({ customAccent: "" });
      toast("Акцент сброшен к цвету темы");
    });
    document.querySelectorAll("[data-btn-style-pick]").forEach((b) => {
      b.addEventListener("click", () => applyAppearance({ btnStyle: b.dataset.btnStylePick }));
    });
    document.querySelectorAll("[data-radius-pick]").forEach((b) => {
      b.addEventListener("click", () => applyAppearance({ radius: b.dataset.radiusPick }));
    });
    $("fontPicker")?.addEventListener("change", (e) => applyAppearance({ font: e.target.value }));
    document.querySelectorAll("[data-fs-pick]").forEach((b) => {
      b.addEventListener("click", () => applyAppearance({ fontSize: b.dataset.fsPick }));
    });
    document.querySelectorAll("[data-density-pick]").forEach((b) => {
      b.addEventListener("click", () => applyAppearance({ density: b.dataset.densityPick }));
    });
    document.querySelectorAll("[data-surface-pick]").forEach((b) => {
      b.addEventListener("click", () => applyAppearance({ surface: b.dataset.surfacePick }));
    });
    $("resetAppearanceBtn")?.addEventListener("click", () => {
      applyAppearance({ ...DEFAULT_UI_PREFS });
      saveState();
      toast("Оформление сброшено к стандарту");
    });
    $("resetLocalDataBtn").addEventListener("click", () => {
      const msg = sb
        ? "Сбросить настройки интерфейса?\nБудут очищены тема, избранное и история поиска для текущего вида."
        : "Сбросить настройки и данные сайта?\nБудут очищены избранное, история, заявки и сохранённые аккаунты.";
      if (!confirm(msg)) {
        return;
      }
      if (sb) {
        localStorage.removeItem(STORAGE_KEY);
        state.theme = DEFAULT_STATE.theme;
        state.favorites = [];
        state.quizBest = {};
        state.quizSeenIds = [];
        state.searchLayout = "classic";
        state.searchHistory = [];
        saveState();
      } else {
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem(ACCOUNTS_KEY);
        localStorage.removeItem(SESSION_KEY);
        localStorage.removeItem(APPLICATIONS_KEY);
        localStorage.removeItem(ADMIN_KEY);
        localStorage.removeItem(ADMIN_SESSION_KEY);
        accounts = {};
        applications = [];
        isAdmin = false;
        currentUserId = "";
        state = { ...DEFAULT_STATE };
      }
      syncSettingsUI();
      buildSidebar();
      renderHome();
      toast("Настройки сброшены");
    });
  }

  // Boot
  async function boot() {
    applyAppearance();
    try {
      const dataCacheBust = Math.floor(Date.now() / 60000);
      const [rulesResp, cfgResp, imgResp] = await Promise.all([
        fetch(`data/rules.json?t=${dataCacheBust}`, { cache: "no-cache" }),
        fetch(`data/search_config.json?v=20261231_13`),
        fetch(`data/images.json?v=20261231_13`).catch(() => null),
      ]);
      DATA = await rulesResp.json();
      CFG = await cfgResp.json();
      if (imgResp && imgResp.ok) {
        IMAGES = await imgResp.json();
        if (IMAGES.logo) {
          const badge = document.querySelector(".brand-badge");
          if (badge) badge.innerHTML = `<img src="${esc(IMAGES.logo)}" alt="GSRP" />`;
        }
      }
      if (sb) {
        await Promise.all([sbLoadPublicPortalData(), sbSyncSession()]);
        applyRuleOverridesToData();
      }
      buildIndex();
      applySiteBanner();
      populateSearchCats();
      populateFactionUI();
      initQuizOptions();
      buildSidebar();
      syncSettingsUI();
      bindEvents();
      await fetchChangelog();
      renderHome();
      applySearchLayout(state.searchLayout || "classic");
      runSearchUI("");
      // Скрытый вход для первичной настройки личного аккаунта администратора
      const params = new URLSearchParams(window.location.search);
      const profileParam = params.get("profile");
      if (profileParam && /^[0-9a-f-]{36}$/i.test(profileParam)) {
        openProfile(profileParam);
      }
      if (params.get("admin") === "setup") {
        if (sb) {
          toast("Для Supabase выдай себе права администратора SQL-командой из supabase_schema.sql", 5000);
        } else {
          $("adminSetupModal").classList.add("open");
          $("adminSetupModal").setAttribute("aria-hidden", "false");
        }
        try {
          window.history.replaceState({}, document.title, window.location.pathname);
        } catch (_) {}
      }
    } catch (err) {
      $("loader").innerHTML = `<div style="color:#fca5a5; text-align:center; padding:24px;">
        Ошибка загрузки базы правил: ${esc(err.message)}<br><small>Открой сайт через веб-сервер или GitHub Pages.</small>
      </div>`;
      return;
    }
    $("loader").style.display = "none";
  }

  boot();
})();
