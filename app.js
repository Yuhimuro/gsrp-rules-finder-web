/* GSRP Rules Finder — Static Web Portal (GitHub Pages ready) */
(() => {
  "use strict";

  const MANIFEST_URL =
    "https://raw.githubusercontent.com/Yuhimuro/gsrp-rules-finder-updates/main/update_manifest.json";
  const RELEASE_URL =
    "https://github.com/Yuhimuro/gsrp-rules-finder-updates/releases/latest";

  const STORAGE_KEY = "gsrp_web_state_v1";
  const ACCOUNTS_KEY = "gsrp_web_accounts_v1";
  const SESSION_KEY = "gsrp_web_session_v1";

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
        { ic: "🤖", title: "ИИ-помощник (Бесплатно)", desc: "Задай ситуацию — ИИ найдёт статьи и даст вердикт.", view: "chat" },
        { ic: "📝", title: "Тесты", desc: "Проверь знание уставов, УК и RP-терминов.", view: "quiz" },
        { ic: "🔍", title: "Умный поиск", desc: "Аббревиатуры (ук, ак, пк), сленг (дм, рдм) и голос.", view: "search" },
        { ic: "🛡", title: "Привязать фракцию", desc: "Войди или зарегистрируйся, чтобы открыть раздел своей фракции.", action: "auth" },
      ],
    },
    {
      id: "police",
      name: "Полиция (PPD)",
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
        { ic: "🤖", title: "ИИ-помощник", desc: "Быстрый разбор RP-ситуации по законам.", view: "chat" },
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
        { ic: "🤖", title: "ИИ-помощник", desc: "Разбор сложных ситуаций за секунду.", view: "chat" },
      ],
    },
    {
      id: "guard",
      name: "Гвардия (PNG)",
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
        { ic: "🤖", title: "ИИ-помощник", desc: "Быстрый разбор спорной ситуации.", view: "chat" },
      ],
    },
    {
      id: "medic",
      name: "Медики (EMS)",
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
        { ic: "🤖", title: "ИИ-помощник", desc: "Разбор ситуации по базе правил.", view: "chat" },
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
        { ic: "🤖", title: "ИИ-помощник", desc: "Юридический разбор ситуации по базе.", view: "chat" },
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
        { ic: "🤖", title: "ИИ-помощник", desc: "Проверь ситуацию на нарушение правил.", view: "chat" },
      ],
    },
  ];
  const FACTION_MAP = new Map(FACTIONS.map((f) => [f.id, f]));

  const DEFAULT_STATE = {
    userName: "Гость",
    faction: "civilian",
    rank: "",
    theme: "gold",
    favorites: [],
    chatProvider: "puter",
    chatModel: "gpt-4o-mini",
    byokProvider: "gemini",
    byokModel: "gemini-3.5-flash-lite",
    byokKey: "",
    byokUrl: "http://127.0.0.1:11435",
    providerConfigs: {},
    quizBest: {},
    quizSeenIds: [],
  };

  let PUTER_MODELS = [
    ["gpt-4o-mini", "GPT-4o mini (быстрый)"],
    ["gpt-5.5", "GPT-5.5 (OpenAI)"],
    ["gpt-4o", "GPT-4o"],
    ["gemini-3.5-flash-lite", "Gemini 3.5 Flash-Lite"],
    ["gemini-3.8-flash", "Gemini 3.8 Flash"],
    ["gemini-2.0-flash", "Gemini 2.0 Flash"],
    ["claude-sonnet-4-5", "Claude Sonnet 4.5"],
    ["claude-opus-4-8", "Claude Opus 4.8"],
    ["deepseek-chat", "DeepSeek Chat"],
    ["deepseek-reasoner", "DeepSeek Reasoner"],
    ["grok-3-mini", "Grok 3 Mini"],
  ];
  let puterLiveLoaded = false;

  const OLLAMA_MODELS = [
    "qwen2.5:1.5b", "qwen2.5:3b", "qwen2.5:7b",
    "qwen3:1.7b", "qwen3:4b", "qwen3:8b",
    "gemma3:1b", "gemma3:4b", "llama3.2:1b", "llama3.2:3b",
    "deepseek-r1:1.5b", "deepseek-r1:7b", "mistral:7b", "phi4-mini",
  ];

  const BYOK_ENDPOINTS = {
    gemini: {
      label: "Google Gemini",
      defaultModel: "gemini-3.5-flash-lite",
      models: [
        "gemini-3.5-flash-lite", "gemini-3.5-flash", "gemini-3.6-flash", "gemini-3.8-flash",
        "gemini-2.5-flash-lite", "gemini-2.5-flash", "gemini-2.5-pro", "gemini-2.0-flash",
        "gemini-3.1-pro-preview", "gemini-4-hydrogen", "gemini-4-argon", "gemini-4-carbon",
      ],
    },
    openrouter: {
      label: "OpenRouter",
      url: "https://openrouter.ai/api/v1/chat/completions",
      defaultModel: "openrouter/free",
      models: [
        "openrouter/free",
        "google/gemini-2.0-flash-exp:free",
        "meta-llama/llama-3.3-70b-instruct:free",
        "deepseek/deepseek-chat-v3-0324:free",
        "anthropic/claude-sonnet-5-5",
        "x-ai/grok-4.7",
        "openai/gpt-4o-mini",
      ],
    },
    groq: {
      label: "Groq",
      url: "https://api.groq.com/openai/v1/chat/completions",
      defaultModel: "llama-3.3-70b-versatile",
      models: [
        "llama-3.3-70b-versatile", "llama-3.1-8b-instant",
        "gpt-oss-20b", "gpt-oss-120b",
        "qwen/qwen3-32b", "qwen/qwen3.8-27b", "mixtral-8x7b-32768",
      ],
    },
    grok: {
      label: "xAI Grok",
      url: "https://api.x.ai/v1/chat/completions",
      defaultModel: "grok-4.7",
      models: [
        "grok-4.7", "grok-4.6", "grok-4.5", "grok-4.3", "grok-4.20",
        "grok-3", "grok-3-mini", "grok-3-fast", "grok-2-latest",
      ],
    },
    claude: {
      label: "Anthropic Claude",
      url: "https://api.anthropic.com/v1/messages",
      defaultModel: "claude-sonnet-5-5",
      models: [
        "claude-sonnet-5-5", "claude-opus-5-5", "claude-haiku-5-5",
        "claude-sonnet-4-5", "claude-haiku-4-5", "claude-opus-4-5",
        "claude-3-7-sonnet-latest", "claude-3-5-sonnet-latest", "claude-3-5-haiku-latest",
      ],
    },
    openai: {
      label: "OpenAI / ChatGPT",
      url: "https://api.openai.com/v1/chat/completions",
      defaultModel: "gpt-4o-mini",
      models: [
        "gpt-4o-mini", "gpt-4o", "gpt-4.1-nano", "gpt-4.1-mini", "gpt-4.1",
        "o4-mini", "o3-mini", "gpt-6-luna", "gpt-6.1-terra", "gpt-6.1-sol",
        "gpt-6.2-sol", "gpt-6.3-astra",
      ],
    },
    deepseek: {
      label: "DeepSeek",
      url: "https://api.deepseek.com/chat/completions",
      defaultModel: "deepseek-chat",
      models: ["deepseek-chat", "deepseek-reasoner", "deepseek-flash", "deepseek-v4-pro"],
    },
    mistral: {
      label: "Mistral AI",
      url: "https://api.mistral.ai/v1/chat/completions",
      defaultModel: "mistral-small-latest",
      models: ["mistral-small-latest", "mistral-medium-latest", "mistral-large-latest", "codestral-latest"],
    },
    custom: {
      label: "Свой API",
      url: "",
      defaultModel: "gpt-4o-mini",
      models: ["gpt-4o-mini"],
    },
  };

  const WEB_AI_CATALOG = [
    { id: "puter", mode: "puter", name: "Puter.js (500+ моделей)", badge: "Без ключа", badgeCls: "ai-badge-free", desc: "GPT, Claude, Gemini, DeepSeek, Grok прямо из браузера (бесплатный вход Puter).", sample: "puter.ai.listModels() — обновляется вживую" },
    { id: "local_smart", mode: "local_smart", name: "Встроенный разбор", badge: "Без входа", badgeCls: "ai-badge-free", desc: "Мгновенный RAG-поиск и анализ по базе 1 969 правил без интернета и лимитов.", sample: "Всегда доступен" },
    { id: "openrouter", mode: "byok", prov: "openrouter", name: "OpenRouter", badge: "Есть :free", badgeCls: "ai-badge-key", desc: "Роутер openrouter/free + Llama 3.3, DeepSeek, Gemini, Claude, Grok.", sample: `${BYOK_ENDPOINTS.openrouter.models.length} моделей в списке` },
    { id: "gemini", mode: "byok", prov: "gemini", name: "Google Gemini", badge: "Свой ключ", badgeCls: "ai-badge-key", desc: "Быстрые Flash-модели с бесплатным лимитом Google AI Studio.", sample: `${BYOK_ENDPOINTS.gemini.models.length} моделей` },
    { id: "groq", mode: "byok", prov: "groq", name: "Groq", badge: "Свой ключ", badgeCls: "ai-badge-key", desc: "Сверхбыстрые Llama, Qwen 3 и GPT-OSS (есть free tier).", sample: `${BYOK_ENDPOINTS.groq.models.length} моделей` },
    { id: "grok", mode: "byok", prov: "grok", name: "xAI Grok", badge: "Свой ключ", badgeCls: "ai-badge-key", desc: "Линейка Grok 4.x и Grok 3 напрямую через api.x.ai.", sample: `${BYOK_ENDPOINTS.grok.models.length} моделей` },
    { id: "claude", mode: "byok", prov: "claude", name: "Anthropic Claude", badge: "Свой ключ", badgeCls: "ai-badge-key", desc: "Claude Sonnet / Opus / Haiku (прямой браузерный заголовок CORS).", sample: `${BYOK_ENDPOINTS.claude.models.length} моделей` },
    { id: "openai", mode: "byok", prov: "openai", name: "OpenAI / ChatGPT", badge: "Свой ключ", badgeCls: "ai-badge-key", desc: "GPT-4o, GPT-4.1, o4-mini и актуальная серия GPT-6.", sample: `${BYOK_ENDPOINTS.openai.models.length} моделей` },
    { id: "deepseek", mode: "byok", prov: "deepseek", name: "DeepSeek", badge: "Свой ключ", badgeCls: "ai-badge-key", desc: "DeepSeek Chat, Reasoner, Flash и V4 Pro.", sample: `${BYOK_ENDPOINTS.deepseek.models.length} моделей` },
    { id: "mistral", mode: "byok", prov: "mistral", name: "Mistral AI", badge: "Свой ключ", badgeCls: "ai-badge-key", desc: "Mistral Small / Medium / Large и Codestral.", sample: `${BYOK_ENDPOINTS.mistral.models.length} моделей` },
    { id: "ollama", mode: "ollama", name: "Локальная Ollama (ПК)", badge: "Локально", badgeCls: "ai-badge-local", desc: "Твои модели на ПК (127.0.0.1:11435, нужен OLLAMA_ORIGINS=*).", sample: `${OLLAMA_MODELS.length} популярных моделей` },
  ];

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

  // Global app state
  let accounts = loadAccounts();
  let currentUserId = loadSessionId();
  let state = loadState();
  let regSelectedFaction = "civilian";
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
  let chatHistory = [];
  let chatBusy = false;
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
    try {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
    } catch (_) {}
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
          chatProvider: state.chatProvider,
          chatModel: state.chatModel,
          byokProvider: state.byokProvider,
          byokModel: state.byokModel,
          byokKey: state.byokKey,
          byokUrl: state.byokUrl,
          providerConfigs: state.providerConfigs || {},
          quizBest: state.quizBest,
          quizSeenIds: state.quizSeenIds || [],
        };
        saveAccounts();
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

  // Build Sidebar
  function buildSidebar() {
    const sb = $("sidebar");
    const favCount = state.favorites.length;
    const mainItems = [
      { id: "home", ic: "🏠", lbl: "Главная" },
      { id: "search", ic: "🔍", lbl: "Умный поиск" },
      { id: "chat", ic: "🤖", lbl: "ИИ-чат", badge: "FREE" },
      { id: "quiz", ic: "📝", lbl: "Тесты" },
      { id: "favorites", ic: "⭐", lbl: "Избранное", badge: favCount ? String(favCount) : "" },
      { id: "changelog", ic: "📢", lbl: "Изменения" },
      { id: "settings", ic: "⚙", lbl: "Настройки" },
    ];

    let html = `<div class="nav-group"><div class="nav-group-hdr"><span>Главное</span><span class="chev">▾</span></div><div class="nav-items">`;
    for (const it of mainItems) {
      html += `<button class="nav-item" data-view="${it.id}">
        <span class="nav-ic">${it.ic}</span>
        <span class="nav-lbl">${esc(it.lbl)}</span>
        ${it.badge ? `<span class="nav-badge">${esc(it.badge)}</span>` : ""}
      </button>`;
    }
    html += `</div></div>`;

    // Выделенный блок "Моя фракция", если аккаунт привязан к фракции (как на референсе)
    const fac = getFaction(state.faction);
    if (fac.id !== "civilian" && fac.docs.length) {
      html += `<div class="nav-group faction-nav" style="--fac-color:${fac.color};">
        <button class="nav-group-hdr" type="button"><span>${fac.icon} Фракция • ${esc(fac.short)}</span><span class="chev">▾</span></button>
        <div class="nav-items">`;
      for (const title of fac.docs) {
        if (!PAGES_BY_TITLE.has(title)) continue;
        const imgCnt = (IMAGES.pages[title] || []).length;
        html += `<button class="nav-item" data-doc="${esc(title)}" title="${esc(title)}">
          <span class="nav-ic">📌</span>
          <span class="nav-lbl">${esc(title)}</span>
          ${imgCnt ? `<span class="nav-badge" title="Картинки/карты">🖼 ${imgCnt}</span>` : ""}
        </button>`;
      }
      html += `</div></div>`;
    }

    const grouped = new Map();
    for (const p of DATA.pages) {
      if (p.category === "Главная") continue;
      if (!grouped.has(p.category)) grouped.set(p.category, []);
      grouped.get(p.category).push(p);
    }

    for (const cat of CAT_ORDER) {
      const list = grouped.get(cat);
      if (!list || !list.length) continue;
      const collapsed = cat === "Лор сервера" ? "collapsed" : "";
      html += `<div class="nav-group ${collapsed}">
        <button class="nav-group-hdr" type="button"><span>${CAT_ICONS[cat] || "📁"} ${esc(cat)}</span><span class="chev">▾</span></button>
        <div class="nav-items">`;
      for (const p of list) {
        const imgCnt = (IMAGES.pages[p.title] || []).length;
        html += `<button class="nav-item" data-doc="${esc(p.title)}" title="${esc(p.title)}">
          <span class="nav-ic">📄</span>
          <span class="nav-lbl">${esc(p.title)}</span>
          ${imgCnt ? `<span class="nav-badge" title="Картинки/карты">🖼 ${imgCnt}</span>` : ""}
        </button>`;
      }
      html += `</div></div>`;
    }

    sb.innerHTML = html;

    sb.querySelectorAll(".nav-group-hdr").forEach((hdr) => {
      hdr.addEventListener("click", () => {
        const grp = hdr.closest(".nav-group");
        if (grp) grp.classList.toggle("collapsed");
      });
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
    $("sidebar").querySelectorAll(".nav-item").forEach((el) => {
      const isActive =
        (currentView === "doc" && el.dataset.doc === currentDocTitle) ||
        (currentView !== "doc" && el.dataset.view === currentView);
      el.classList.toggle("active", isActive);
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
    if (name === "chat" && !chatHistory.length) renderChatWelcome();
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
      : `(<a href="#" id="homeSignInLink">Войти или привязать фракцию</a>)`;
    $("homeSignInLink")?.addEventListener("click", (e) => {
      e.preventDefault();
      openAuthModal("register");
    });

    $("headerUserName").textContent = state.userName;
    $("headerUserRole").textContent = fac.short;
    $("headerUserRole").style.color = fac.color;
    const authBtn = $("headerAuthBtn");
    if (isLogged) {
      authBtn.textContent = "Выйти";
      authBtn.className = "btn btn-sm btn-ghost";
    } else {
      authBtn.textContent = "Войти";
      authBtn.className = "btn btn-sm btn-accent";
    }

    const cards = fac.homeCards.map((c) => ({
      ic: c.ic,
      title: c.title,
      desc: c.desc,
      action: () => {
        if (c.doc) openDoc(c.doc);
        else if (c.view) showView(c.view);
        else if (c.action === "auth") openAuthModal("register");
      },
    }));

    const grid = $("homeQuickCards");
    grid.innerHTML = cards
      .map(
        (c, i) => `<button class="quick-card" data-qcard="${i}">
          <div class="quick-card-head"><span>${c.ic}</span><span>${esc(c.title)}</span></div>
          <div class="quick-card-desc">${esc(c.desc)}</div>
        </button>`
      )
      .join("");
    grid.querySelectorAll("[data-qcard]").forEach((btn) => {
      btn.addEventListener("click", () => cards[Number(btn.dataset.qcard)].action());
    });

    $("homeStats").innerHTML = `
      <div class="stat-chip"><span class="stat-val">${DATA.pages.length}</span><span class="stat-lbl">документов в базе</span></div>
      <div class="stat-chip"><span class="stat-val">${DATA.rules.length}</span><span class="stat-lbl">правил и статей</span></div>
      <div class="stat-chip"><span class="stat-val">${state.favorites.length}</span><span class="stat-lbl">в избранном</span></div>
      <div class="stat-chip"><span class="stat-val">v${esc(DATA.app_version || "1.0.0")}</span><span class="stat-lbl">актуальный релиз</span></div>
    `;

    const latest = latestManifest?.posts?.[0];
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
      $("searchCountLbl").textContent = "Введи запрос, код пункта (1.05, ук 6.2, t1) или опиши ситуацию";
      list.innerHTML = `<div class="empty-state">Начни вводить запрос выше — результаты появятся мгновенно ⚡</div>`;
      return;
    }

    $("searchCountLbl").textContent = res.hits.length
      ? `Найдено: ${res.hits.length} (${searchMode === "context" ? "Контекстный" : "Строгий"} режим)`
      : "Ничего не найдено — попробуй переформулировать или спросить ИИ";

    if (!res.hits.length) {
      list.innerHTML = `<div class="empty-state">По запросу <strong>«${esc(q)}»</strong> совпадений нет.<br><br>
        <button class="btn btn-accent" id="emptyAskAi">🤖 Разобрать через ИИ</button></div>`;
      $("emptyAskAi")?.addEventListener("click", () => sendQueryToChat(q));
      return;
    }

    list.innerHTML = res.hits
      .map((h) => renderRuleCard(h.rule, { hlTerms: h.hlTerms, reason: h.reason }))
      .join("");
    bindRuleCardActions(list);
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
    const posts = latestManifest?.posts || [];
    if (!posts.length) {
      host.innerHTML = `<div class="panel">Пока нет публикаций.</div>`;
      return;
    }
    host.innerHTML = posts
      .map(
        (p) => `<div class="panel">
          <div class="panel-title">
            <span>${esc(p.title)}</span>
            ${p.version ? `<span class="chip chip-accent">v${esc(p.version)}</span>` : ""}
          </div>
          <div style="font-size:12px; color:var(--text-dim); margin-bottom:8px;">${esc(p.date || "")}</div>
          <div style="white-space:pre-wrap; line-height:1.6;">${esc(p.text || "")}</div>
        </div>`
      )
      .join("");
  }

  // Per-provider isolated config helpers
  function ensureProviderConfigs() {
    if (!state.providerConfigs || typeof state.providerConfigs !== "object") {
      state.providerConfigs = {};
    }
    return state.providerConfigs;
  }

  function getProviderCfg(key) {
    const cfgs = ensureProviderConfigs();
    if (!cfgs[key]) {
      if (key === "puter") {
        cfgs[key] = { model: state.chatModel || PUTER_MODELS[0][0], key: "", url: "" };
      } else if (key === "ollama") {
        cfgs[key] = { model: OLLAMA_MODELS[0], key: "", url: "http://127.0.0.1:11435" };
      } else if (key === "local_smart") {
        cfgs[key] = { model: "", key: "", url: "" };
      } else {
        const bp = BYOK_ENDPOINTS[key] || BYOK_ENDPOINTS.gemini;
        const legacyKey = state.byokProvider === key ? (state.byokKey || "") : "";
        const legacyUrl = state.byokProvider === key && key === "custom" ? (state.byokUrl || "") : "";
        cfgs[key] = { model: bp.defaultModel, key: legacyKey, url: legacyUrl };
      }
    }
    return cfgs[key];
  }

  function getActiveConfigKey() {
    if (state.chatProvider === "byok") return state.byokProvider || "gemini";
    return state.chatProvider || "puter";
  }

  function setFieldState(fieldId, inputId, disabled, hintId, hintText) {
    const f = $(fieldId);
    const inp = $(inputId);
    const h = hintId ? $(hintId) : null;
    if (f) f.classList.toggle("is-disabled", disabled);
    if (inp) inp.disabled = disabled;
    if (h) h.textContent = hintText || "";
  }

  // AI Chat
  function syncChatModelOptions() {
    const prov = $("chatProviderSelect").value;
    const ms = $("chatModelSelect");
    const refreshBtn = $("chatRefreshModelsBtn");
    if (prov === "puter") {
      const pc = getProviderCfg("puter");
      ms.style.display = "";
      refreshBtn.style.display = "";
      ms.innerHTML = PUTER_MODELS.map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join("");
      ms.value = PUTER_MODELS.some(([v]) => v === pc.model) ? pc.model : PUTER_MODELS[0][0];
      $("chatHint").textContent = puterLiveLoaded
        ? `🆓 Puter.js: загружено ${PUTER_MODELS.length} живых моделей (GPT, Claude, Gemini, DeepSeek). Вход в Puter только при отправке.`
        : "🆓 Puter.js (без API-ключа на сайте). Нажми 🔄, чтобы подгрузить полный живой список из 500+ моделей!";
    } else if (prov === "local_smart") {
      ms.style.display = "none";
      refreshBtn.style.display = "none";
      $("chatHint").textContent = "⚡ Мгновенный разбор прямо в браузере по базе 1 969 правил (без интернета, без входа и без лимитов).";
    } else if (prov === "byok") {
      const pid = state.byokProvider || "gemini";
      const bp = BYOK_ENDPOINTS[pid] || BYOK_ENDPOINTS.gemini;
      const pc = getProviderCfg(pid);
      ms.style.display = "";
      refreshBtn.style.display = "none";
      const cur = pc.model || bp.defaultModel;
      const opts = bp.models.includes(cur) ? bp.models : [cur, ...bp.models];
      ms.innerHTML = opts.map((m) => `<option value="${esc(m)}">${esc(m)}</option>`).join("");
      ms.value = cur;
      $("chatHint").textContent = `🔑 ${bp.label || pid} / ${cur} (ключ хранится только в твоём браузере).`;
    } else {
      const pc = getProviderCfg("ollama");
      ms.style.display = "";
      refreshBtn.style.display = "none";
      const cur = pc.model || OLLAMA_MODELS[0];
      const opts = OLLAMA_MODELS.includes(cur) ? OLLAMA_MODELS : [cur, ...OLLAMA_MODELS];
      ms.innerHTML = opts.map((m) => `<option value="${esc(m)}">${esc(m)}</option>`).join("");
      ms.value = cur;
      $("chatHint").textContent = `🖥 Локальная Ollama: ${pc.url || "http://127.0.0.1:11435"} (нужен OLLAMA_ORIGINS=*).`;
    }
  }

  async function refreshPuterModelsLive() {
    if (!window.puter?.ai?.listModels) {
      toast("Puter.js не загрузился (проверь блокировщик рекламы)");
      return;
    }
    toast("Загружаю актуальный список моделей Puter...");
    try {
      const list = await window.puter.ai.listModels();
      if (!Array.isArray(list) || !list.length) {
        toast("Puter вернул пустой список моделей");
        return;
      }
      const next = [];
      const seen = new Set();
      for (const m of list) {
        const id = typeof m === "string" ? m : (m.id || m.puterId || "");
        if (!id || seen.has(id)) continue;
        seen.add(id);
        const vendor = typeof m === "object" && m.provider ? `${m.provider} • ` : "";
        next.push([id, `${vendor}${id}`]);
      }
      next.sort((a, b) => a[1].localeCompare(b[1]));
      PUTER_MODELS = next;
      puterLiveLoaded = true;
      state.chatProvider = "puter";
      $("chatProviderSelect").value = "puter";
      syncChatModelOptions();
      syncAiSettingsForm();
      renderAiCatalog();
      toast(`Загружено моделей Puter: ${next.length} ✓`);
    } catch (err) {
      toast(`Ошибка загрузки моделей: ${err.message || err}`);
    }
  }

  function syncAiSettingsForm() {
    const mode = state.chatProvider || "puter";
    const provSel = $("setByokProvider");
    const ms = $("setByokModelSelect");
    const mInp = $("setByokModel");
    const keyInp = $("setByokKey");
    const urlInp = $("setByokUrl");
    if (!provSel || !ms || !mInp || !keyInp || !urlInp) return;

    if (mode === "local_smart") {
      provSel.value = "gemini";
      ms.innerHTML = `<option value="">Модель не требуется</option>`;
      mInp.value = "";
      keyInp.value = "";
      urlInp.value = "";
      setFieldState("fieldAiProvider", "setByokProvider", true, "hintAiProvider", "Недоступно: встроенный разбор без провайдера");
      setFieldState("fieldAiModelSelect", "setByokModelSelect", true, "hintAiModel", "Работает локально по базе 1 969 правил");
      setFieldState("fieldAiModel", "setByokModel", true);
      setFieldState("fieldAiKey", "setByokKey", true, "hintAiKey", "Не требуется");
      setFieldState("fieldAiUrl", "setByokUrl", true, "hintAiUrl", "Не требуется");
      return;
    }

    if (mode === "puter") {
      const pc = getProviderCfg("puter");
      const target = pc.model || PUTER_MODELS[0][0];
      provSel.value = "openai";
      ms.innerHTML = PUTER_MODELS.map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join("");
      ms.value = PUTER_MODELS.some(([v]) => v === target) ? target : PUTER_MODELS[0][0];
      mInp.value = ms.value;
      keyInp.value = "";
      urlInp.value = "";
      setFieldState("fieldAiProvider", "setByokProvider", true, "hintAiProvider", "Недоступно: провайдер Puter.js фиксирован");
      setFieldState("fieldAiModelSelect", "setByokModelSelect", false, "hintAiModel", puterLiveLoaded ? `Список Puter: ${PUTER_MODELS.length} моделей` : "Нажми «Загрузить модели Puter» для всех 500+");
      setFieldState("fieldAiModel", "setByokModel", false);
      setFieldState("fieldAiKey", "setByokKey", true, "hintAiKey", "Не требуется (бесплатный вход Puter)");
      setFieldState("fieldAiUrl", "setByokUrl", true, "hintAiUrl", "Не требуется");
      return;
    }

    if (mode === "ollama") {
      const pc = getProviderCfg("ollama");
      const target = pc.model || OLLAMA_MODELS[0];
      const opts = OLLAMA_MODELS.includes(target) ? OLLAMA_MODELS : [target, ...OLLAMA_MODELS];
      provSel.value = "custom";
      ms.innerHTML = opts.map((m) => `<option value="${esc(m)}">${esc(m)}</option>`).join("");
      ms.value = target;
      mInp.value = target;
      keyInp.value = "";
      urlInp.value = pc.url || "http://127.0.0.1:11435";
      setFieldState("fieldAiProvider", "setByokProvider", true, "hintAiProvider", "Недоступно: выбрана локальная Ollama");
      setFieldState("fieldAiModelSelect", "setByokModelSelect", false, "hintAiModel", "Только локальные модели Ollama (не смешиваются с облаком)");
      setFieldState("fieldAiModel", "setByokModel", false);
      setFieldState("fieldAiKey", "setByokKey", true, "hintAiKey", "Не требуется для локальной модели");
      setFieldState("fieldAiUrl", "setByokUrl", false, "hintAiUrl", "Адрес Ollama (нужен OLLAMA_ORIGINS=*)");
      return;
    }

    // BYOK API mode: each provider has its own isolated model list & saved key
    const pid = state.byokProvider || "gemini";
    const bp = BYOK_ENDPOINTS[pid] || BYOK_ENDPOINTS.gemini;
    const pc = getProviderCfg(pid);
    const target = pc.model || bp.defaultModel;
    const opts = bp.models.includes(target) ? bp.models : [target, ...bp.models];
    provSel.value = pid;
    ms.innerHTML = opts.map((m) => `<option value="${esc(m)}">${esc(m)}</option>`).join("");
    ms.value = target;
    mInp.value = target;
    keyInp.value = pc.key || "";
    urlInp.value = pid === "custom" ? (pc.url || "") : (bp.url || "Встроенный endpoint");
    setFieldState("fieldAiProvider", "setByokProvider", false, "hintAiProvider", `Выбран API: ${bp.label}`);
    setFieldState("fieldAiModelSelect", "setByokModelSelect", false, "hintAiModel", `Только модели ${bp.label} (${bp.models.length} шт.)`);
    setFieldState("fieldAiModel", "setByokModel", false);
    setFieldState("fieldAiKey", "setByokKey", false, "hintAiKey", `Сохраняется отдельно для ${bp.label}`);
    setFieldState("fieldAiUrl", "setByokUrl", pid !== "custom", "hintAiUrl", pid === "custom" ? "Укажи свой OpenAI-совместимый URL" : "Задаётся автоматически провайдером");
  }

  function syncByokModelDropdown(providerId, wantedModel) {
    state.byokProvider = providerId;
    const pc = getProviderCfg(providerId);
    if (wantedModel) pc.model = wantedModel;
    syncAiSettingsForm();
  }

  function renderAiCatalog() {
    const host = $("aiCatalogGrid");
    if (!host) return;
    host.innerHTML = WEB_AI_CATALOG.map((item) => {
      const active =
        (item.mode === "puter" && state.chatProvider === "puter") ||
        (item.mode === "local_smart" && state.chatProvider === "local_smart") ||
        (item.mode === "ollama" && state.chatProvider === "ollama") ||
        (item.mode === "byok" && state.chatProvider === "byok" && state.byokProvider === item.prov);
      const sample = item.id === "puter" && puterLiveLoaded
        ? `${PUTER_MODELS.length} моделей загружено вживую`
        : item.sample;
      return `<button type="button" class="ai-cat-card ${active ? "active" : ""}" data-ai-card="${item.id}">
        <div class="ai-cat-top">
          <span class="ai-cat-name">${esc(item.name)}</span>
          <span class="ai-badge ${item.badgeCls}">${esc(item.badge)}</span>
        </div>
        <div class="ai-cat-desc">${esc(item.desc)}</div>
        <div class="ai-cat-models">${esc(sample)}</div>
      </button>`;
    }).join("");
    host.querySelectorAll("[data-ai-card]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = WEB_AI_CATALOG.find((x) => x.id === btn.dataset.aiCard);
        if (!item) return;
        state.chatProvider = item.mode;
        $("chatProviderSelect").value = item.mode;
        if (item.mode === "byok" && item.prov) {
          state.byokProvider = item.prov;
        }
        saveState();
        syncChatModelOptions();
        syncAiSettingsForm();
        renderAiCatalog();
        toast(`Выбран ИИ: ${item.name}`);
      });
    });
  }

  function renderChatWelcome() {
    const box = $("chatMessages");
    box.innerHTML = `<div class="msg msg-ai">
      <div class="msg-hdr">🤖 GSRP Codex ИИ</div>
Привет! Я подключён ко всей базе правил Genius Sculptor RolePlay (<strong>${DATA.rules.length}</strong> пунктов и статей).
Опиши любую RP-ситуацию или спроси про статью — я подберу подходящие пункты и объясню наказание.

• <strong>Бесплатный ИИ (Puter.js)</strong> — полноценная нейросеть прямо на сайте, без API-ключей.
• <strong>Встроенный разбор</strong> — мгновенно и вообще без регистрации.</div>`;
  }

  function formatAiTextWithCites(text, hits) {
    let html = esc(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    // Highlight rule codes from matched hits
    return html;
  }

  function appendChatMsg(role, text, hits = [], isThinking = false) {
    const box = $("chatMessages");
    const div = document.createElement("div");
    div.className = `msg ${role === "user" ? "msg-user" : "msg-ai"}`;
    const hdr = role === "user" ? `👤 ${esc(state.userName)}` : `🤖 GSRP ИИ`;
    let citesHtml = "";
    if (hits && hits.length) {
      citesHtml = `<div class="msg-cites">${hits
        .slice(0, 6)
        .map(
          (h) =>
            `<button class="code-badge" data-jump-doc="${esc(h.rule.p)}" data-jump-uid="${esc(h.rule.u)}" title="${esc(h.rule.p)}">${esc(h.rule.k || h.rule.t || h.rule.p)}</button>`
        )
        .join("")}</div>`;
    }
    div.innerHTML = `<div class="msg-hdr">${hdr}</div><div>${isThinking ? "⏳ Анализирую базу правил..." : formatAiTextWithCites(text, hits)}</div>${citesHtml}`;
    box.appendChild(div);
    div.querySelectorAll("[data-jump-doc]").forEach((el) => {
      el.addEventListener("click", () => openDoc(el.dataset.jumpDoc, el.dataset.jumpUid));
    });
    box.scrollTop = box.scrollHeight;
    return div;
  }

  function buildRagContext(hits) {
    if (!hits.length) return "В базе не найдено точных совпадений.";
    return hits
      .slice(0, 7)
      .map((h, i) => {
        const r = h.rule;
        return `${i + 1}) [${r.k || "пункт"}] ${r.t ? r.t + " — " : ""}(${r.p}${r.s ? " / " + r.s : ""})\n${r.b.slice(0, 420)}${r.n ? "\nНаказание: " + r.n : ""}`;
      })
      .join("\n\n");
  }

  function runLocalSmartAnalysis(query, res) {
    if (!res.hits.length) {
      return `По запросу «${query}» в базе не нашлось явных нарушений.\n\nПопробуй уточнить детали: кто участвовал (гражданский / коп / мафия), где произошло (город / ЗЗ / база), было ли оружие или причина.`;
    }
    const lines = [];
    if (res.contextLabels.length) {
      lines.push(`**Распознанная ситуация:** ${res.contextLabels.join(" • ")}`);
    } else if (res.activatedConcepts.length) {
      lines.push(`**Определённые темы:** ${res.activatedConcepts.join(", ")}`);
    }
    if (res.matchedSlang.length) {
      lines.push(`**Термины / сленг:** ${res.matchedSlang.join(", ")}`);
    }
    lines.push("");
    lines.push("**Наиболее подходящие пункты и статьи:**");
    res.hits.slice(0, 5).forEach((h, i) => {
      const r = h.rule;
      const snippet = r.b.length > 220 ? r.b.slice(0, 220) + "…" : r.b;
      lines.push(
        `${i + 1}. **[${r.k || "п."}]** ${r.p}${r.s ? " — " + r.s : ""}\n   ${snippet}${r.n ? `\n   ⚖ Наказание: ${r.n}` : ""}`
      );
    });
    lines.push("");
    lines.push("Нажми на синий код пункта ниже, чтобы открыть его полностью в документе.");
    return lines.join("\n");
  }

  async function callByokAI(messages) {
    const prov = state.byokProvider;
    const pc = getProviderCfg(prov);
    const key = (pc.key || "").trim();
    if (!key && prov !== "custom") {
      throw new Error("Не указан API-ключ в разделе «Настройки».");
    }
    const model = (pc.model || "").trim() || BYOK_ENDPOINTS[prov]?.defaultModel || "gemini-3.5-flash-lite";
    if (prov === "gemini") {
      const sysMsg = messages.find((m) => m.role === "system")?.content || "";
      const contents = messages
        .filter((m) => m.role !== "system")
        .map((m) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content }],
        }));
      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: sysMsg }] },
            contents,
          }),
        }
      );
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error?.message || `HTTP ${resp.status}`);
      return data.candidates?.[0]?.content?.parts?.[0]?.text || "Пустой ответ от Gemini.";
    }

    if (prov === "claude") {
      const sysMsg = messages.find((m) => m.role === "system")?.content || "";
      const msgs = messages.filter((m) => m.role !== "system");
      const resp = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": key,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({ model, max_tokens: 1024, system: sysMsg, messages: msgs }),
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error?.message || `HTTP ${resp.status}`);
      return data.content?.map((c) => c.text || "").join("") || "Пустой ответ от Claude.";
    }

    const url =
      prov === "custom"
        ? `${(pc.url || "").replace(/\/+$/, "")}/v1/chat/completions`
        : BYOK_ENDPOINTS[prov].url;
    const headers = { "Content-Type": "application/json" };
    if (key) headers.Authorization = `Bearer ${key}`;
    const resp = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify({ model, messages, temperature: 0.3 }),
    });
    const data = await resp.json();
    if (!resp.ok) throw new Error(data.error?.message || `HTTP ${resp.status}`);
    return data.choices?.[0]?.message?.content || "Пустой ответ от модели.";
  }

  async function callOllamaAI(messages) {
    const pc = getProviderCfg("ollama");
    const base = (pc.url || "http://127.0.0.1:11435").replace(/\/+$/, "");
    const model = (pc.model || "").trim() || "qwen2.5:1.5b";
    const resp = await fetch(`${base}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model, messages, stream: false }),
    });
    const data = await resp.json();
    if (!resp.ok) throw new Error(data.error || `HTTP ${resp.status}`);
    return data.message?.content || "Пустой ответ от Ollama.";
  }

  async function sendChatMessage(rawText) {
    const text = String(rawText || "").trim();
    if (!text || chatBusy) return;
    chatBusy = true;
    $("chatSendBtn").disabled = true;
    $("chatInput").value = "";

    const searchRes = searchRules(text, { mode: "context", limit: 7 });
    appendChatMsg("user", text);
    const thinking = appendChatMsg("assistant", "", [], true);

    const sysPrompt =
      "Ты — опытный помощник по правилам и законам RP-сервера Genius Sculptor RolePlay (Unturned). " +
      "Отвечай кратко, по делу, на русском языке. Всегда ссылайся ТОЛЬКО на реальные пункты и наказания из переданного контекста базы правил. " +
      "Формат: Суть / Вердикт → Подходящие пункты/статьи → Наказание.";
    const userRagPrompt =
      `Вопрос / ситуация игрока:\n${text}\n\n` +
      `Найденные пункты из базы GSRP:\n${buildRagContext(searchRes.hits)}`;

    const historyMsgs = [
      { role: "system", content: sysPrompt },
      ...chatHistory.slice(-6),
      { role: "user", content: userRagPrompt },
    ];

    const prov = $("chatProviderSelect").value;
    let reply = "";
    try {
      if (prov === "local_smart") {
        reply = runLocalSmartAnalysis(text, searchRes);
      } else if (prov === "puter") {
        if (!window.puter?.ai?.chat) {
          throw new Error("Puter.js не загрузился (возможно блокировщик рекламы). Переключи на «Встроенный разбор» или отключи блокировку.");
        }
        const model = $("chatModelSelect").value || "gpt-4o-mini";
        const resp = await window.puter.ai.chat(historyMsgs, { model });
        reply =
          typeof resp === "string"
            ? resp
            : resp?.message?.content || resp?.text || String(resp);
      } else if (prov === "byok") {
        reply = await callByokAI(historyMsgs);
      } else {
        reply = await callOllamaAI(historyMsgs);
      }
      chatHistory.push({ role: "user", content: text });
      chatHistory.push({ role: "assistant", content: reply });
    } catch (err) {
      const fallback = runLocalSmartAnalysis(text, searchRes);
      reply = `⚠ Не удалось получить ответ от облачного ИИ: ${err.message || err}\n\n--- Показываю встроенный разбор по базе ---\n\n${fallback}`;
    } finally {
      thinking.remove();
      appendChatMsg("assistant", reply, searchRes.hits);
      chatBusy = false;
      $("chatSendBtn").disabled = false;
    }
  }

  function sendQueryToChat(q) {
    showView("chat");
    sendChatMessage(q);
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
      answer: "DM (Death Match)",
      wrong: ["FD (Free Damage)", "DB (Drive By)", "PG (Power Gaming)"],
      explain: "Убийство без РП-причины — DM (Death Match). Наказание: от 1 варна, бан от 1 дня.",
      doc: "Общая терминология",
    },
    {
      id: "sc_fd",
      topic: "Общая терминология",
      meta: "RP-ситуация • Терминология",
      question: "Игрок просто так нанёс несколько ударов прохожему и оставил его живым с половиной здоровья. Что он нарушил?",
      answer: "FD (Free Damage)",
      wrong: ["DM (Death Match)", "TK (Team Kill)", "SK (Spawn Kill)"],
      explain: "Нанесение урона без РП-причины (без убийства) — FD (Free Damage). Наказание: от 1 варна.",
      doc: "Общая терминология",
    },
    {
      id: "sc_db",
      topic: "Общая терминология",
      meta: "RP-ситуация • Терминология",
      question: "Водитель специально разогнался и переехал пешехода на тротуаре автомобилем. Какой это термин?",
      answer: "DB (Drive By)",
      wrong: ["BH (Bunny Hop)", "RK (Revenge Killing)", "MG (Meta Gaming)"],
      explain: "Намеренный наезд транспортом на игрока — DB (Drive By). Наказание: от 1 варна.",
      doc: "Общая терминология",
    },
    {
      id: "sc_mg",
      topic: "Общая терминология",
      meta: "RP-ситуация • Терминология",
      question: "Друг в Discord подсказал игроку, где прячется его цель, и игрок сразу приехал туда в игре. Что это за нарушение?",
      answer: "MG (Meta Gaming)",
      wrong: ["PG (Power Gaming)", "NLR (New Life Rule)", "NRP (Non Role Play)"],
      explain: "Использование внеигровой (NRP) информации в РП-процессе — MG (Meta Gaming).",
      doc: "Общая терминология",
    },
    {
      id: "sc_pg",
      topic: "Общая терминология",
      meta: "RP-ситуация • Терминология",
      question: "Безоружный гражданский бросился с кулаками сразу на троих вооружённых бойцов. Какой это термин?",
      answer: "PG (Power Gaming)",
      wrong: ["DM (Death Match)", "SK (Spawn Kill)", "BH (Bunny Hop)"],
      explain: "Изображение героя / нереалистичное поведение (например, драка 1 vs 3) — PG (Power Gaming). Бан от 1 дня.",
      doc: "Общая терминология",
    },
    {
      id: "sc_nlr",
      topic: "Общая терминология",
      meta: "RP-ситуация • Терминология",
      question: "Сколько минут событий обязан забыть персонаж после смерти согласно правилу новой жизни?",
      answer: "30 минут",
      wrong: ["5 минут", "10 минут", "60 минут"],
      explain: "По NLR (New Life Rule) после смерти вы забываете всё, что произошло в течение последних 30 минут.",
      doc: "Общая терминология",
    },
    {
      id: "sc_rk",
      topic: "Общая терминология",
      meta: "RP-ситуация • Терминология",
      question: "Игрок умер в перестрелке и сразу после возрождения побежал обратно на место гибели, чтобы помочь союзникам и забрать вещи. Что это?",
      answer: "RK (Revenge Killing)",
      wrong: ["SK (Spawn Kill)", "RPK (Role Play Kill)", "FD (Free Damage)"],
      explain: "Возвращение на место смерти ради помощи союзникам или возврата вещей — RK (Revenge Killing).",
      doc: "Общая терминология",
    },
    {
      id: "sc_bh",
      topic: "Общая терминология",
      meta: "RP-ситуация • Терминология",
      question: "Игрок передвигается по городу постоянными прыжками и стрейфами для ускорения бега. Какое это нарушение?",
      answer: "BH (Bunny Hop)",
      wrong: ["PG (Power Gaming)", "DB (Drive By)", "MG (Meta Gaming)"],
      explain: "NRP-бег с постоянными прыжками и стрейфами — BH (Bunny Hop). Наказание: от 1 варна.",
      doc: "Общая терминология",
    },
    {
      id: "sc_tk",
      topic: "Общая терминология",
      meta: "RP-ситуация • Терминология",
      question: "Боец намеренно застрелил напарника из своей же фракции/группы. Как называется это нарушение?",
      answer: "TK (Team Kill)",
      wrong: ["DM (Death Match)", "SK (Spawn Kill)", "FD (Free Damage)"],
      explain: "Намеренное убийство союзника из одной фракции/группы — TK (Team Kill). Бан от 1 дня.",
      doc: "Общая терминология",
    },
    {
      id: "sc_sk",
      topic: "Общая терминология",
      meta: "RP-ситуация • Терминология",
      question: "Игрок стоит на точке появления и убивает людей сразу в момент их возрождения. Что это и какое наказание?",
      answer: "SK (Spawn Kill) — бан от 7 суток",
      wrong: ["DM (Death Match) — бан от 1 дня", "DB (Drive By) — от 1 варна", "RK (Revenge Killing) — от 1 варна"],
      explain: "Убийство игрока при его возрождении — SK (Spawn Kill), наказание: бан от 7 суток.",
      doc: "Общая терминология",
    },
    {
      id: "sc_rpk",
      topic: "Общая терминология",
      meta: "RP-ситуация • Терминология",
      question: "Как называется убийство с целью полной ликвидации личности персонажа в РП?",
      answer: "RPK (Role Play Kill)",
      wrong: ["TK (Team Kill)", "NLR (New Life Rule)", "FD (Free Damage)"],
      explain: "RPK (Role Play Kill) — убийство с целью полной ликвидации личности персонажа.",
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
      explain: "П. 1.05 Общих правил требует, чтобы ник состоял из имени и фамилии (с большой буквы, читаемый).",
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
      explain: "П. 1.12 Общих правил прямо запрещает обманывать новичков (например, на квестах с монетами).",
      doc: "Общие правила",
    },
    {
      id: "sc_provoke",
      topic: "Общие правила",
      meta: "RP-ситуация • Поведение",
      question: "Игрок специально подъезжает к участку, сигналит, мешает работе сотрудников и нарывается на конфликт. Какой пункт нарушен?",
      answer: "Пункт 1.06 — провокация фракций",
      wrong: ["Пункт 1.02 — флуд в чат", "Пункт 1.08 — самооборона от ОПГ", "Пункт 1.11 — микрофон"],
      explain: "П. 1.06 запрещает провоцировать фракции (нарываться на конфликт и мешать работе).",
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
  ];

  const QUIZ_TOPICS = [
    "Все",
    "RP-ситуации (кейсы)",
    "Общие правила",
    "Общая терминология",
    "Уголовный Кодекс",
    "Административный Кодекс",
    "Процессуальный Кодекс",
    "Дорожный Кодекс",
    "Устав Полиции/SWAT",
    "Правила Полиции",
    "Правила SWAT",
    "Правила Гвардии",
    "Правила Медиков",
    "Устав Охраны",
    "Правила Мафии",
    "Банки/Капты/Аирдропы/PVP",
    "Рейды/обыски",
    'Закон "О закрытых и охраняемых территориях"',
  ];

  function initQuizOptions() {
    const sel = $("quizCatSelect");
    sel.innerHTML = QUIZ_TOPICS
      .filter((p) => p === "Все" || p === "RP-ситуации (кейсы)" || PAGES_BY_TITLE.has(p))
      .map((p) => `<option value="${esc(p)}">${esc(p)}</option>`)
      .join("");
    updateQuizBestLabel();
  }

  function updateQuizBestLabel() {
    const cat = $("quizCatSelect").value || "Все";
    const best = state.quizBest[cat];
    $("quizBestLbl").textContent = best
      ? `Лучший результат по теме «${cat}»: ${best}%`
      : "Эта тема ещё не проходилась";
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

  function buildDynamicQuestion(target, sameDocPool, allPool) {
    const cleanBody = scrubRulePrompt(target, { hideCode: true, hidePun: true, hideTermName: true });
    if (!cleanBody || cleanBody.length < 22) return null;

    const types = [];
    if (target.p === "Общая терминология" && /^[A-Z]{2,5}$/.test(target.k || "")) {
      types.push("term", "term");
    }
    if (target.n && target.n.length >= 6) types.push("punishment");
    if (target.k && target.k.length >= 2 && sameDocPool.length >= 5) types.push("code", "reverse");
    if (/\b(?:запрещено|запрещается|разрешено|разрешается)\b/i.test(cleanBody)) types.push("allow_deny");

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
        const ansPun = target.n.trim();
        if (hasOptionCollision(cleanBody, ansPun)) continue;
        const punPool = allPool.filter((r) => r.n && r.n.length >= 5 && normalizeText(r.n) !== normalizeText(ansPun));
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
      .filter((s) => cat === "Все" || cat === "RP-ситуации (кейсы)" || s.topic === cat)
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
    if (cat !== "RP-ситуации (кейсы)") {
      const allRulesPool = DATA.rules.filter((r) => r.k && r.b && r.b.length >= 28 && r.b.length <= 360);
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

      for (const r of ordered) {
        if (dynamicPool.length >= count * 2) break;
        const q = buildDynamicQuestion(r, byDoc.get(r.p) || filteredRules, allRulesPool);
        if (q) dynamicPool.push(q);
      }
    }

    // Mix scenarios (~40%) and dynamic questions (~60%) evenly, prioritizing unseen IDs!
    let combined;
    if (cat === "RP-ситуации (кейсы)") {
      combined = [...shuffle(scenarioMatches.filter((q) => !seenSet.has(q.qid))), ...shuffle(scenarioMatches.filter((q) => seenSet.has(q.qid)))];
    } else if (scenarioMatches.length && dynamicPool.length) {
      const freshSc = shuffle(scenarioMatches.filter((q) => !seenSet.has(q.qid)));
      const oldSc = shuffle(scenarioMatches.filter((q) => seenSet.has(q.qid)));
      const freshDyn = shuffle(dynamicPool.filter((q) => !seenSet.has(q.qid)));
      const oldDyn = shuffle(dynamicPool.filter((q) => seenSet.has(q.qid)));
      const scTarget = Math.max(1, Math.round(count * 0.4));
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

    // Save seen IDs (keep last 80 so future attempts always pick new ones)
    const nextSeen = [...new Set([...finalQs.map((q) => q.qid), ...finalQs.map((q) => q.rule?.u).filter(Boolean), ...seenArr])].slice(0, 80);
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
    $("quizResScore").textContent = `${quizState.score} из ${total} (${pct}%)`;
    $("quizResRank").textContent = rank;

    const mw = $("quizMistakesWrap");
    if (mw) {
      if (!quizState.mistakes.length) {
        mw.innerHTML = `<div style="text-align:center; color:var(--green); font-weight:700;">Ни одной ошибки — блестяще! 🎉</div>`;
      } else {
        mw.innerHTML = `<div style="font-size:14px; font-weight:700; color:var(--accent); margin-bottom:10px;">Разбор ошибок (${quizState.mistakes.length}):</div>` +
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
    state.theme = themeId || "gold";
    document.body.setAttribute("data-theme", state.theme);
    document.querySelectorAll("[data-theme-pick]").forEach((b) => {
      b.classList.toggle("active", b.dataset.themePick === state.theme);
    });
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
    populateRankSelect($("regRank"), regSelectedFaction, "");
    const grid = $("regFactionGrid");
    if (grid) {
      grid.innerHTML = FACTIONS.map(
        (f) => `<button type="button" class="faction-pick ${f.id === regSelectedFaction ? "active" : ""}" data-fac-pick="${f.id}" style="--fac-color:${f.color}">
          <span class="fac-dot"></span><span>${f.icon} ${esc(f.name)}</span>
        </button>`
      ).join("");
      grid.querySelectorAll("[data-fac-pick]").forEach((btn) => {
        btn.addEventListener("click", () => {
          regSelectedFaction = btn.dataset.facPick;
          grid.querySelectorAll("[data-fac-pick]").forEach((b) => b.classList.toggle("active", b === btn));
          populateRankSelect($("regRank"), regSelectedFaction, "");
          $("regRankWrap").style.display = regSelectedFaction === "civilian" ? "none" : "flex";
        });
      });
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
    state = loadState();
    chatHistory = [];
    buildSidebar();
    syncSettingsUI();
    renderHome();
    if (currentView === "favorites") renderFavorites();
  }

  function logoutAccount() {
    saveSessionId("");
    state = loadState();
    chatHistory = [];
    buildSidebar();
    syncSettingsUI();
    renderHome();
    toast("Ты вышел из аккаунта (режим Гражданский / Гость)");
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
      : `<div style="color:var(--text-muted); font-size:13px;">Сейчас активен гостевой режим (<strong>Гражданский</strong>). Войди или зарегистрируйся, чтобы закрепить аккаунт за фракцией и сохранять избранное отдельно.</div>`;

    const ids = Object.keys(accounts);
    const wrap = $("savedAccountsWrap");
    if (!ids.length) {
      wrap.innerHTML = "";
      return;
    }
    wrap.innerHTML = `<div style="font-size:12px; font-weight:700; color:var(--text-dim); text-transform:uppercase; letter-spacing:0.06em; margin-top:6px;">Аккаунты на этом устройстве (${ids.length})</div>` +
      ids.map((id) => {
        const a = accounts[id];
        const af = getFaction(a.faction);
        const cur = id === currentUserId;
        return `<div class="account-row ${cur ? "current" : ""}">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <strong>${esc(a.nick)}</strong>
            <span class="fac-badge" style="color:${af.color}; border-color:${af.color}55;">${af.icon} ${esc(af.short)}${a.rank ? " • " + esc(a.rank) : ""}</span>
          </div>
          <div style="display:flex; gap:6px;">
            ${cur ? `<span class="chip chip-accent">Активен</span>` : `<button class="btn btn-sm btn-ghost" data-acc-switch="${esc(id)}">Переключиться</button>`}
            <button class="btn btn-sm btn-danger" data-acc-del="${esc(id)}" title="Удалить аккаунт">🗑</button>
          </div>
        </div>`;
      }).join("");

    wrap.querySelectorAll("[data-acc-switch]").forEach((b) => {
      b.addEventListener("click", () => {
        activateAccount(b.dataset.accSwitch);
        toast(`Вход выполнен: ${state.userName}`);
      });
    });
    wrap.querySelectorAll("[data-acc-del]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.dataset.accDel;
        delete accounts[id];
        saveAccounts();
        if (id === currentUserId) {
          saveSessionId("");
          state = loadState();
        }
        buildSidebar();
        syncSettingsUI();
        renderHome();
        toast("Аккаунт удалён");
      });
    });
  }

  function syncSettingsUI() {
    const facId = getFaction(state.faction).id;
    $("setUserName").value = state.userName;
    $("setUserFaction").value = facId;
    populateRankSelect($("setUserRank"), facId, state.rank || "");
    $("chatProviderSelect").value = state.chatProvider;
    applyTheme(state.theme);
    syncChatModelOptions();
    syncAiSettingsForm();
    renderAiCatalog();
    renderSettingsAccounts();
  }

  // Populate Category Select
  function populateSearchCats() {
    const sel = $("searchCatSelect");
    sel.innerHTML = `<option value="Все">Все разделы</option>` +
      CAT_ORDER.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
  }

  // Bind UI Events
  function bindEvents() {
    $("menuToggleBtn").addEventListener("click", () => {
      document.body.classList.toggle("sidebar-open");
    });
    $("sidebarBackdrop").addEventListener("click", closeMobileSidebar);
    $("brandHomeBtn").addEventListener("click", () => showView("home"));
    $("userProfileBtn").addEventListener("click", () => showView("settings"));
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
      const key = nick.toLowerCase();
      const acc = accounts[key];
      if (!acc) {
        showAuthError("Аккаунт с таким ником не найден. Перейди на вкладку «Регистрация».");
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

    // Register submit
    $("authRegForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const nick = $("regNick").value.trim();
      const pass = $("regPass").value;
      const rank = regSelectedFaction === "civilian" ? "" : $("regRank").value.trim();
      if (nick.length < 2) {
        showAuthError("Ник должен быть минимум 2 символа.");
        return;
      }
      if (pass.length < 4) {
        showAuthError("Пароль должен быть минимум 4 символа.");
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
        faction: regSelectedFaction,
        rank,
        createdAt: new Date().toISOString(),
        data: {
          theme: state.theme,
          favorites: [],
          chatProvider: state.chatProvider,
          chatModel: state.chatModel,
          byokProvider: state.byokProvider,
          byokModel: state.byokModel,
          byokKey: state.byokKey,
          byokUrl: state.byokUrl,
          quizBest: {},
        },
      };
      saveAccounts();
      $("regPass").value = "";
      closeAuthModal();
      activateAccount(key);
      toast(`Аккаунт «${nick}» создан (${getFaction(regSelectedFaction).name})!`);
    });

    $("setUserFaction").addEventListener("change", (e) => {
      const fid = e.target.value;
      populateRankSelect($("setUserRank"), fid, "");
      $("setRankField").style.display = fid === "civilian" ? "none" : "flex";
    });

    // Отдельная кнопка сохранения аккаунта, фракции и звания
    $("saveAccountBtn").addEventListener("click", () => {
      const newNick = $("setUserName").value.trim() || "Гость";
      const newFac = $("setUserFaction").value || "civilian";
      const newRank = newFac === "civilian" ? "" : $("setUserRank").value;
      if (newNick.length < 2) {
        toast("Ник должен быть минимум 2 символа");
        return;
      }
      state.userName = newNick;
      state.faction = newFac;
      state.rank = newRank;
      saveState();
      buildSidebar();
      renderSettingsAccounts();
      renderHome();
      toast(`Аккаунт сохранён: ${newNick} (${getRoleDisplay()}) ✓`);
    });

    document.querySelectorAll("[data-go]").forEach((b) => {
      b.addEventListener("click", () => showView(b.dataset.go));
    });

    // Global header search
    let topTimer = null;
    $("topSearchInput").addEventListener("input", (e) => {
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
        $("searchInput").value = e.target.value;
        showView("search");
        runSearchUI(e.target.value);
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
      const order = ["gold", "cyan", "emerald", "light"];
      const next = order[(order.indexOf(state.theme) + 1) % order.length];
      applyTheme(next);
      toast(`Тема: ${next === "gold" ? "GSRP Navy Gold" : next}`);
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
    $("searchCatSelect").addEventListener("change", () => runSearchUI($("searchInput").value));
    document.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        searchMode = btn.dataset.mode;
        document.querySelectorAll("[data-mode]").forEach((b) => b.classList.toggle("active", b === btn));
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
    $("askAiFromSearchBtn").addEventListener("click", () => {
      const q = $("searchInput").value.trim();
      if (q) sendQueryToChat(q);
      else showView("chat");
    });

    // Voice buttons
    $("topVoiceBtn").addEventListener("click", (e) => {
      startVoice((t) => {
        $("topSearchInput").value = t;
        $("searchInput").value = t;
        showView("search");
        runSearchUI(t);
      }, e.currentTarget);
    });
    $("searchVoiceBtn").addEventListener("click", (e) => {
      startVoice((t) => {
        $("searchInput").value = t;
        $("topSearchInput").value = t;
        runSearchUI(t);
      }, e.currentTarget);
    });
    $("chatVoiceBtn").addEventListener("click", (e) => {
      startVoice((t) => {
        $("chatInput").value = t;
        sendChatMessage(t);
      }, e.currentTarget);
    });

    // Doc reader
    $("docFilterInput").addEventListener("input", (e) => renderDocRules(currentDocTitle, e.target.value));
    $("docCopyAllBtn").addEventListener("click", () => {
      const rules = DATA.rules.filter((r) => r.p === currentDocTitle);
      const txt = rules.map((r) => `${r.k ? `[${r.k}] ` : ""}${r.t ? r.t + " — " : ""}${r.b}${r.n ? ` (Наказание: ${r.n})` : ""}`).join("\n\n");
      navigator.clipboard?.writeText(txt).then(() => toast("Документ скопирован"));
    });

    // AI Chat
    $("chatProviderSelect").addEventListener("change", (e) => {
      state.chatProvider = e.target.value;
      saveState();
      syncChatModelOptions();
      syncAiSettingsForm();
      renderAiCatalog();
    });
    $("chatModelSelect").addEventListener("change", (e) => {
      const key = getActiveConfigKey();
      const pc = getProviderCfg(key);
      pc.model = e.target.value;
      if (key === "puter") state.chatModel = e.target.value;
      saveState();
      syncChatModelOptions();
      syncAiSettingsForm();
    });
    $("chatRefreshModelsBtn").addEventListener("click", refreshPuterModelsLive);
    $("settingsRefreshPuterBtn").addEventListener("click", refreshPuterModelsLive);
    $("chatSendBtn").addEventListener("click", () => sendChatMessage($("chatInput").value));
    $("chatInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendChatMessage($("chatInput").value);
      }
    });
    $("chatClearBtn").addEventListener("click", () => {
      chatHistory = [];
      renderChatWelcome();
      toast("Чат очищен");
    });
    document.querySelectorAll("[data-chat-q]").forEach((btn) => {
      btn.addEventListener("click", () => sendChatMessage(btn.dataset.chatQ));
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

    // Settings
    document.querySelectorAll("[data-theme-pick]").forEach((b) => {
      b.addEventListener("click", () => applyTheme(b.dataset.themePick));
    });
    $("setByokProvider").addEventListener("change", (e) => {
      state.chatProvider = "byok";
      state.byokProvider = e.target.value;
      $("chatProviderSelect").value = "byok";
      saveState();
      syncAiSettingsForm();
      syncChatModelOptions();
      renderAiCatalog();
    });
    $("setByokModelSelect").addEventListener("change", (e) => {
      $("setByokModel").value = e.target.value;
    });
    $("saveSettingsBtn").addEventListener("click", () => {
      const key = getActiveConfigKey();
      const pc = getProviderCfg(key);
      if (key !== "local_smart") {
        pc.model = $("setByokModel").value.trim() || $("setByokModelSelect").value;
        if (key === "puter") state.chatModel = pc.model;
      }
      if (state.chatProvider === "byok") {
        pc.key = $("setByokKey").value.trim();
        if (key === "custom") pc.url = $("setByokUrl").value.trim();
      } else if (state.chatProvider === "ollama") {
        pc.url = $("setByokUrl").value.trim() || "http://127.0.0.1:11435";
      }
      saveState();
      syncChatModelOptions();
      syncAiSettingsForm();
      renderAiCatalog();
      toast(`Настройки ИИ сохранены (${key}) ✓`);
    });
    $("resetLocalDataBtn").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(ACCOUNTS_KEY);
      localStorage.removeItem(SESSION_KEY);
      accounts = {};
      currentUserId = "";
      state = { ...DEFAULT_STATE };
      syncSettingsUI();
      buildSidebar();
      renderHome();
      toast("Локальные данные и аккаунты сброшены");
    });
  }

  // Boot
  async function boot() {
    try {
      const [rulesResp, cfgResp, imgResp] = await Promise.all([
        fetch("data/rules.json"),
        fetch("data/search_config.json"),
        fetch("data/images.json").catch(() => null),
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
      buildIndex();
      populateSearchCats();
      populateFactionUI();
      initQuizOptions();
      buildSidebar();
      syncSettingsUI();
      bindEvents();
      await fetchChangelog();
      renderHome();
      runSearchUI("");
    } catch (err) {
      $("loader").innerHTML = `<div style="color:#fca5a5; text-align:center; padding:24px;">
        Ошибка загрузки базы правил: ${esc(err.message)}<br><small>Открой сайт через локальный сервер или GitHub Pages (не через file://).</small>
      </div>`;
      return;
    }
    $("loader").style.display = "none";
  }

  boot();
})();
