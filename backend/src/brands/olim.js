/**
 * Olim Nonvoy — tandir noni va bulochkalar (Toshkent). BRAND=olim.
 * Narxlar — admin panelda o'zgartiriladi (Товары → mahsulot → Цена).
 */
const img = (name) => `/brands/olim/products/${name}.jpg`;

const products = [
  {
    slug: 'patir-non',
    category: 'bread',
    nameUz: 'Patir non',
    nameRu: 'Патир',
    descriptionUz: "Tandirda yopilgan, kunjutli, naqshinkor patir. Issiq holda yetkazamiz.",
    descriptionRu: 'Пышный узорчатый патир с кунжутом из тандыра. Привезём горячим.',
    ingredientsUz: ['Tandir noni', 'Kunjut', 'Har kuni yangi'],
    ingredientsRu: ['Из тандыра', 'Кунжут', 'Свежий каждый день'],
    price: 8000,
    unitUz: '1 dona',
    unitRu: '1 шт',
    sortOrder: 1,
    image: img('patir'),
  },
  {
    slug: 'kunjutli-bulochka',
    category: 'bread',
    nameUz: 'Kunjutli bulochka',
    nameRu: 'Булочка с кунжутом',
    descriptionUz: "Yumshoq, tilla rang qobiqli bulochka — nonushta va choy uchun.",
    descriptionRu: 'Мягкая булочка с золотистой корочкой и кунжутом — к завтраку и чаю.',
    ingredientsUz: ['Yumshoq xamir', 'Kunjut', 'Har kuni yangi'],
    ingredientsRu: ['Мягкое тесто', 'Кунжут', 'Свежая каждый день'],
    price: 4000,
    unitUz: '1 dona',
    unitRu: '1 шт',
    sortOrder: 2,
    image: img('bulochka'),
  },
];

module.exports = {
  id: 'olim',
  shopName: 'Olim Nonvoy',
  // Hamma narsa o'zbekcha; til so'ralmaydi — xohlagan mijoz "🌐 Tilni o'zgartirish" yoki /lang bilan rus tiliga o'tadi
  defaultLanguage: 'uz',
  askLanguageOnStart: false,
  // Egasi Telegram ID bilan belgilanmaydi: botda /admin → parol (ADMIN_PASSWORD, Vercel'da maxfiy) —
  // to'g'ri kiritgan har bir kishi admin bo'ladi (buyurtmalar va cheklar unga keladi)
  ownerTelegramId: null,
  // Aloqa ma'lumotlari berilganda shu yerga yoziladi (bo'sh bo'lsa — tugma va qator ko'rsatilmaydi)
  contacts: { phone: '', telegramUrl: '', instagramUrl: '' },
  categories: ['bread'],
  descriptions: {
    ru: {
      short: 'Свежий хлеб из тандыра с доставкой по Ташкенту.',
      full: 'Olim Nonvoy — горячий патир и булочки из тандыра каждый день. Закажите в каталоге — привезём по Ташкенту.',
    },
    uz: {
      short: "Tandirdan yangi non — Toshkent bo'ylab yetkazib beramiz.",
      full: "Olim Nonvoy — har kuni tandirdan issiq patir va bulochkalar. Katalogdan buyurtma bering — Toshkent bo'ylab yetkazamiz.",
    },
  },
  // Asosiy matnlardan farq qiladiganlari (locales/*.json ustiga yoziladi)
  locales: {
    ru: {
      start: {
        welcome:
          'Здравствуйте, <b>{name}</b>! 👋\n\n🍞 <b>Olim Nonvoy</b> — свежий хлеб из тандыра каждый день.\nПатир и булочки с кунжутом — горячими, с доставкой по Ташкенту.\n\nНажмите кнопку ниже, чтобы открыть каталог 👇',
      },
      buttons: { menu: '🍞 Каталог', openApp: '🍞 Открыть каталог' },
      contact: { info: '🍞 <b>Olim Nonvoy</b> — свежий хлеб из тандыра каждый день.\n🚚 Доставка по Ташкенту.{phoneLine}' },
      orders: { empty: 'У вас пока нет заказов. Загляните в каталог! 🍞' },
      order: {
        created:
          '✅ Ваш заказ <b>#{id}</b> принят!\n\n💰 Итого: <b>{total} сум</b>\n💳 Оплата: {payment}\n📍 Адрес: {address}\n\nМы скоро свяжемся с вами, чтобы уточнить время доставки.',
      },
      invoice: { description: 'Olim Nonvoy: товаров — {count}' },
      admin: {
        items: '🍞 Заказ',
        panelText: '⚙️ Админ-панель Olim Nonvoy: товары, цены, фото, заказы и статистика.\nНажмите кнопку — откроется прямо в Telegram, без пароля.',
      },
      unknown: 'Чтобы сделать заказ, нажмите кнопку «🍞 Каталог» 👇',
    },
    uz: {
      start: {
        welcome:
          "Assalomu alaykum, <b>{name}</b>! 👋\n\n🍞 <b>Olim Nonvoy</b> — har kuni tandirdan yangi non.\nPatir va kunjutli bulochkalar — issiq holda, Toshkent bo'ylab yetkazib beramiz.\n\nKatalogni ochish uchun quyidagi tugmani bosing 👇",
      },
      buttons: { menu: '🍞 Katalog', openApp: '🍞 Katalogni ochish' },
      contact: { info: "🍞 <b>Olim Nonvoy</b> — har kuni tandirdan yangi non.\n🚚 Toshkent bo'ylab yetkazib beramiz.{phoneLine}" },
      orders: { empty: "Sizda hali buyurtmalar yo'q. Katalogga kiring! 🍞" },
      order: {
        created:
          "✅ Buyurtmangiz <b>#{id}</b> qabul qilindi!\n\n💰 Jami: <b>{total} so'm</b>\n💳 To'lov: {payment}\n📍 Manzil: {address}\n\nYetkazib berish vaqtini aniqlash uchun tez orada bog'lanamiz.",
      },
      invoice: { description: 'Olim Nonvoy: {count} ta mahsulot' },
      admin: {
        items: '🍞 Buyurtma',
        panelText: "⚙️ Olim Nonvoy admin paneli: mahsulotlar, narxlar, rasmlar, buyurtmalar va statistika.\nTugmani bosing — Telegram ichida parolsiz ochiladi.",
      },
      unknown: 'Buyurtma berish uchun «🍞 Katalog» tugmasini bosing 👇',
    },
  },
  products,
};
