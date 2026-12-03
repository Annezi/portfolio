/*
  ПРОЕКТЫ ПОРТФОЛИО
  Чтобы добавить проект: скопируйте любой блок { ... } ниже, вставьте его в список (через запятую)
  и поменяйте поля. Порядок в списке = порядок на сайте.

  id           короткое имя латиницей, без пробелов (нужно для ссылки #case-<id>)
  title        заголовок кейса { ru, en }
  meta         теги над заголовком, через «·»: направление · год · формат { ru, en }
  description  одно-два предложения: какую задачу решила и что делала { ru, en }
  done         (необязательно) список «что сделано» для работы в студии: [{ ru, en }, ...]
  shape        "p" — в основном вертикальные кадры, "l" — горизонтальные, "c" — концепты на всю страницу
  images       список { src, w, h, ref }: w и h — размеры файла в пикселях (чтобы страница не прыгала),
               ref: true — референс (показывается меньше, с подписью «Референс»)
               положите файлы в папку images/cases/<id>/. Пока images пустой, показываются пустые слоты
  slots        сколько пустых слотов показывать, пока нет изображений
*/
window.PROJECTS = [
  {
    id: "yam",
    title: { ru: "YAM: лайфстайл-визуалы для товаров", en: "YAM: lifestyle visuals for products" },
    meta: { ru: "AI-визуалы · 2026 · Заказ", en: "AI visuals · 2026 · Commission" },
    description: {
      ru: "Нужно было показать разные товары бренда в живых кадрах, и для каждого я подбирала свою, но узнаваемую эстетику: от кадра на природе до тёмного японского комбини.",
      en: "The brief was to show the brand’s different products in lifestyle shots, so I found a distinct but recognisable look for each one: from an outdoor frame to a dark Japanese convenience store."
    },
    shape: "p",
    images: [
      { src: "images/cases/yam/01.webp", w: 512, h: 512, ref: true },
      { src: "images/cases/yam/02.webp", w: 821, h: 1100 },
      { src: "images/cases/yam/03.webp", w: 762, h: 1100, ref: true },
      { src: "images/cases/yam/04.webp", w: 821, h: 1100 },
      { src: "images/cases/yam/05.webp", w: 512, h: 512, ref: true },
      { src: "images/cases/yam/06.webp", w: 821, h: 1100 }
    ]
  },
  {
    id: "eyewear",
    title: { ru: "Eyewear — Y2K Attitude", en: "Eyewear — Y2K Attitude" },
    meta: { ru: "AI-визуалы · Рекламная кампания", en: "AI visuals · Ad campaign" },
    description: {
      ru: "Вдохновением стала эстетика Y2K и смелые fashion-редакционные съёмки начала 2000-х. Мы объединили выразительный стайлинг, скульптурные аксессуары и жёсткий естественный свет, чтобы создать яркую кампанию с характером, в которой очки становятся не просто аксессуаром, а частью индивидуальности.",
      en: "The inspiration was Y2K aesthetics and bold fashion editorials of the early 2000s. We combined expressive styling, sculptural accessories and hard natural light to create a bright campaign with character, where the glasses become more than an accessory and part of a personality."
    },
    shape: "p",
    images: [
      { src: "images/cases/eyewear/01.webp", w: 490, h: 1100, ref: true },
      { src: "images/cases/eyewear/02.webp", w: 821, h: 1100 },
      { src: "images/cases/eyewear/03.webp", w: 821, h: 1100 }
    ]
  },
  {
    id: "red-hoodie",
    title: { ru: "Red Hoodie — Streetwear Identity", en: "Red Hoodie — Streetwear Identity" },
    meta: { ru: "AI-визуалы · Рекламная кампания", en: "AI visuals · Ad campaign" },
    description: {
      ru: "Идея кампании — показать характер вещи через её силуэт, цвет и детали. Вдохновляясь минималистичной streetwear-рекламой и съёмками с прямой вспышкой, мы сделали акцент на форме одежды, графике и выразительной подаче без отвлекающего окружения.",
      en: "The idea was to show a garment’s character through its silhouette, colour and details. Inspired by minimalist streetwear advertising and direct-flash shoots, we focused on the shape of the clothing, the graphics and an expressive presentation with no distracting surroundings."
    },
    shape: "p",
    images: [
      { src: "images/cases/red-hoodie/01.webp", w: 825, h: 1100, ref: true },
      { src: "images/cases/red-hoodie/02.webp", w: 821, h: 1100 },
      { src: "images/cases/red-hoodie/03.webp", w: 825, h: 1100, ref: true },
      { src: "images/cases/red-hoodie/04.webp", w: 821, h: 1100 }
    ]
  },
  {
    id: "sweatshirts",
    title: { ru: "Sweatshirts — Urban Duo", en: "Sweatshirts — Urban Duo" },
    meta: { ru: "AI-визуалы · Рекламная кампания", en: "AI visuals · Ad campaign" },
    description: {
      ru: "За основу взяли эстетику городской молодёжной культуры и аналоговой street-фотографии. Экспериментальные ракурсы, динамичная перспектива и взаимодействие двух моделей помогают передать энергию улицы и показать одежду в живом, непринуждённом контексте.",
      en: "We built on the aesthetics of urban youth culture and analogue street photography. Experimental angles, dynamic perspective and the interaction of two models convey the energy of the street and show the clothes in a lively, relaxed context."
    },
    shape: "p",
    images: [
      { src: "images/cases/sweatshirts/01.webp", w: 825, h: 1100, ref: true },
      { src: "images/cases/sweatshirts/02.webp", w: 762, h: 1100, ref: true },
      { src: "images/cases/sweatshirts/03.webp", w: 821, h: 1100 },
      { src: "images/cases/sweatshirts/04.webp", w: 821, h: 1100 }
    ]
  },
  {
    id: "headphones",
    title: { ru: "Headphones — After Hours / Youth Club", en: "Headphones — After Hours / Youth Club" },
    meta: { ru: "AI-визуалы · Рекламная кампания", en: "AI visuals · Ad campaign" },
    description: {
      ru: "Кампанию построили на контрасте двух музыкальных настроений: атмосферной ночной эстетики AFTER HOURS и дерзкой энергии YOUTH CLUB. Вдохновением стали андеграундная культура, плёночная street-фотография и визуальный язык музыкальных журналов. Два разных подхода объединяет идея музыки как способа самовыражения.",
      en: "The campaign is built on the contrast of two musical moods: the atmospheric night aesthetic of AFTER HOURS and the bold energy of YOUTH CLUB. The inspiration came from underground culture, film street photography and the visual language of music magazines. Two different approaches are united by the idea of music as a way of self-expression."
    },
    shape: "p",
    images: [
      { src: "images/cases/headphones/01.webp", w: 826, h: 1100, ref: true },
      { src: "images/cases/headphones/02.webp", w: 1467, h: 1100 },
      { src: "images/cases/headphones/03.webp", w: 825, h: 1100 },
      { src: "images/cases/headphones/04.webp", w: 825, h: 1100 }
    ]
  },
  {
    id: "sprite",
    title: { ru: "Sprite — Youth Club", en: "Sprite — Youth Club" },
    meta: { ru: "AI-визуалы · Рекламная кампания", en: "AI visuals · Ad campaign" },
    description: {
      ru: "Вдохновением стала культура скейтбординга, Y2K-эстетика и экспериментальная рекламная фотография. Мы отказались от привычной предметной съёмки в пользу экстремальной перспективы, fisheye-оптики и яркой цветовой среды, превратив продукт в центральный элемент энергичной молодёжной кампании.",
      en: "The inspiration was skateboarding culture, Y2K aesthetics and experimental advertising photography. We gave up the usual product shot in favour of extreme perspective, fisheye optics and a bright colour environment, turning the product into the central element of an energetic youth campaign."
    },
    shape: "p",
    images: [
      { src: "images/cases/sprite/01.webp", w: 553, h: 1018, ref: true },
      { src: "images/cases/sprite/02.webp", w: 1467, h: 1100 },
      { src: "images/cases/sprite/03.webp", w: 825, h: 1100 }
    ]
  },
  {
    id: "sunscreen",
    title: { ru: "Sunscreen — Sun, Skin & Summer", en: "Sunscreen — Sun, Skin & Summer" },
    meta: { ru: "AI-визуалы · Рекламная кампания", en: "AI visuals · Ad campaign" },
    description: {
      ru: "Концепция выросла из эстетики летних beauty-кампаний и отпускной фотографии. Тёплый солнечный свет, естественная текстура кожи, морская палитра и непринуждённые композиции создают ощущение настоящего летнего момента, сохраняя при этом акцент на продукте.",
      en: "The concept grew out of summer beauty campaigns and holiday photography. Warm sunlight, natural skin texture, a marine palette and relaxed compositions create the feeling of a real summer moment while keeping the focus on the product."
    },
    shape: "p",
    images: [
      { src: "images/cases/sunscreen/01.webp", w: 1100, h: 1100, ref: true },
      { src: "images/cases/sunscreen/02.webp", w: 825, h: 1100 },
      { src: "images/cases/sunscreen/03.webp", w: 825, h: 1100 }
    ]
  },
  {
    id: "tights",
    title: { ru: "Tights", en: "Tights" },
    meta: { ru: "AI-визуалы · Рекламная кампания", en: "AI visuals · Ad campaign" },
    description: {
      ru: "Студийная съёмка колготок: мягкий свет и светлый фон, на которых фактура и цвет изделия остаются в центре кадра.",
      en: "A studio shoot for tights: soft light and a pale backdrop that keep the texture and colour of the product at the centre of the frame."
    },
    shape: "p",
    images: [
      { src: "images/cases/tights/01.webp", w: 825, h: 1100 },
      { src: "images/cases/tights/02.webp", w: 825, h: 1100 },
      { src: "images/cases/tights/03.webp", w: 825, h: 1100 }
    ]
  },
  {
    id: "twinkle",
    title: { ru: "Twinkle: интернет-магазин украшений", en: "Twinkle: jewellery online store" },
    meta: { ru: "Веб-сайт · Брендинг", en: "Website · Branding" },
    description: {
      ru: "Для бренда украшений Twinkle я разработала фирменный стиль и интернет-магазин, чтобы бренд выглядел цельно на любом носителе: от упаковки до карточки товара.",
      en: "For the jewellery brand Twinkle I developed the visual identity and an online store, so the brand looks consistent everywhere, from packaging to the product page."
    },
    shape: "l",
    images: [
      { src: "images/cases/twinkle/01.webp", w: 1700, h: 957 },
      { src: "images/cases/twinkle/02.webp", w: 1700, h: 957 },
      { src: "images/cases/twinkle/03.webp", w: 1700, h: 959 },
      { src: "images/cases/twinkle/04.webp", w: 1700, h: 959 }
    ]
  },
  {
    id: "moti",
    title: { ru: "Моти «Ниппон»: брендинг и упаковка", en: "Moti “Nippon”: branding and packaging" },
    meta: { ru: "Брендинг · Упаковка · Иллюстрации", en: "Branding · Packaging · Illustration" },
    description: {
      ru: "Для рисовых пирожных Моти бренда «Ниппон» я создала упаковку с фирменным персонажем: цвет моти подсказывает вкус, а чистая белая коробка оставляет всё внимание иллюстрации.",
      en: "For Moti rice cakes by the brand “Nippon” I created packaging with a signature character: the colour of the mochi hints at the flavour, and the clean white box leaves all the attention to the illustration."
    },
    shape: "l",
    images: [
      { src: "images/cases/moti/01.webp", w: 1700, h: 957 },
      { src: "images/cases/moti/02.webp", w: 1700, h: 957 }
    ]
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
    shape: "p",
    images: [
      { src: "images/cases/morizo/01.webp", w: 821, h: 1100 },
      { src: "images/cases/morizo/02.webp", w: 821, h: 1100 },
      { src: "images/cases/morizo/03.webp", w: 821, h: 1100 }
    ]
  }
];
