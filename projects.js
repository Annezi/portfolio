/*
  ПРОЕКТЫ ПОРТФОЛИО
  Чтобы добавить проект: скопируйте любой блок { ... } ниже, вставьте его в список (через запятую)
  и поменяйте поля. Порядок в списке = порядок на сайте.

  id           короткое имя латиницей, без пробелов (нужно для ссылки #case-<id>)
  title        заголовок кейса { ru, en }
  meta         строка над заголовком: направление · год · формат { ru, en }
  description  одно-два предложения: какую задачу решила и что делала { ru, en }
  done         (необязательно) список «что сделано» для работы в студии: [{ ru, en }, ...]
  images       пути к изображениям, например ["images/yam/1.jpg", "images/yam/2.jpg"]
               положите файлы в папку images/<id>/. Пока images пустой, показываются пустые слоты
  slots        сколько пустых слотов показывать, пока нет изображений
*/
window.PROJECTS = [
  {
    id: "yam",
    title: { ru: "YAM: пять предметных визуалов", en: "YAM: five product visuals" },
    meta: { ru: "AI-визуалы · 2026 · Тестовое задание", en: "AI visuals · 2026 · Test assignment" },
    description: {
      ru: "Тестовое задание на роль AI-креатора: серия из пяти предметных визуалов для YAM.",
      en: "A test assignment for an AI creator role: a series of five product visuals for YAM."
    },
    images: [],
    slots: 5
  },
  {
    id: "ai-visuals",
    title: { ru: "AI-визуалы: предметка и фотосессии", en: "AI visuals: products and photoshoots" },
    meta: { ru: "AI-визуалы · с 2025 · Частные заказы", en: "AI visuals · since 2025 · Private commissions" },
    description: {
      ru: "Коммерческие изображения без традиционной фотосъёмки: AI-фотосессии товаров и рекламные визуалы, которые довожу до финального качества в Photoshop.",
      en: "Commercial imagery without a traditional shoot: AI photoshoots for products and advertising visuals, finished to final quality in Photoshop."
    },
    images: [],
    slots: 6
  },
  {
    id: "tashir",
    title: { ru: "Ташир Пицца: мобильные приложения", en: "Tashir Pizza: mobile apps" },
    meta: { ru: "Продуктовый дизайн · 2024–2025", en: "Product design · 2024–2025" },
    description: {
      ru: "Роль: продуктовый дизайнер, май 2024 — февраль 2025.",
      en: "Role: product designer, May 2024 — February 2025."
    },
    done: [
      { ru: "Приложения «Ташир Пицца» и «Ташир.Курьеры»", en: "Apps “Tashir Pizza” and “Tashir Couriers”" },
      { ru: "UX-исследования и анализ целевой аудитории", en: "UX research and target audience analysis" },
      { ru: "Оптимизация user stories и пользовательских сценариев", en: "Optimized user stories and user flows" },
      { ru: "UX-аудит и улучшение интерфейсов", en: "UX audit and interface improvements" },
      { ru: "Ребрендинг приложений, UI-kit и гайдлайны", en: "App rebranding, UI kit and guidelines" }
    ],
    images: [],
    slots: 5
  },
  {
    id: "morizo",
    title: { ru: "Morizo: веб-платформы и визуальная коммуникация", en: "Morizo: web platforms and visual communication" },
    meta: { ru: "UX/UI и веб · 2025–2026", en: "UX/UI and web · 2025–2026" },
    description: {
      ru: "Роль: UX/UI и веб-дизайнер, создатель визуального контента, май 2025 — август 2026.",
      en: "Role: UX/UI and web designer, visual content creator, May 2025 — August 2026."
    },
    done: [
      { ru: "Доработка интерфейсов и сценариев веб-платформ на Tilda", en: "Refined interfaces and user flows of Tilda web platforms" },
      { ru: "Бренд-гайдлайны и визуальные стандарты", en: "Brand guidelines and visual standards" },
      { ru: "Макеты печатной и сувенирной продукции", en: "Layouts for print and souvenir products" },
      { ru: "Визуальный контент для соцсетей, AI-генерация изображений и концепций", en: "Social media visuals, AI-generated images and concepts" }
    ],
    images: [],
    slots: 5
  }
];
