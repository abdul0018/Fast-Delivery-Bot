/**
 * Olim Nonvoy — tandir noni va bulochkalar (Toshkent). NEXT_PUBLIC_BRAND=olim.
 * Ranglar — non qobig'idan iliq jigarrang (oq matn bilan kontrast ≥ 4.5:1).
 */
import type { BrandConfig } from '../brandTypes';

const img = (path: string) => `/brands/olim/${path}`;

export const olim: BrandConfig = {
  id: 'olim',
  // Hamma narsa o'zbekcha; mijoz xohlasa rus tiliga o'tadi (ilovada yoki botda)
  defaultLang: 'uz',
  name: 'Olim Nonvoy',
  tagline: { ru: 'Хлеб из тандыра', uz: 'Tandir noni' },
  description: 'Olim Nonvoy — свежий хлеб из тандыра с доставкой по Ташкенту',
  logo: img('logo.png'),
  colors: {
    brand: '#9C4A1A',
    onBrand: '#FFFFFF',
    brandSoft: '#FBEEDF',
    brandInk: '#7A3810',
  },
  chrome: '#F6F3EE',
  botUsername: 'olim_nonvoy_bot',
  contacts: { phone: '', telegram: '', instagram: '' },
  promises: [
    { icon: 'flame', text: { ru: 'Свежий хлеб из тандыра каждый день', uz: 'Har kuni tandirdan yangi non' } },
    { icon: 'truck', text: { ru: 'Доставка по Ташкенту', uz: "Toshkent bo'ylab yetkazib beramiz" } },
  ],
  delivery: { ru: 'Уточним при подтверждении', uz: 'Tasdiqlashda aniqlaymiz' },
  categories: [{ id: 'bread', image: img('products/patir.jpg') }],
  addOnCategory: '',
  heroImage: img('promo/hero.jpg'),
  heroCategory: 'bread',
  onboardingImages: [img('promo/patir-tall.jpg'), img('promo/bulochka-tall.jpg'), img('promo/logo-story.jpg')],
  stories: [
    { id: 'olim-patir', image: img('promo/patir-tall.jpg'), title: 'stories.s1Title', text: 'stories.s1Text' },
    { id: 'olim-bulochka', image: img('promo/bulochka-tall.jpg'), title: 'stories.s2Title', text: 'stories.s2Text' },
    { id: 'olim-brand', image: img('promo/logo-story.jpg'), title: 'stories.s3Title', text: 'stories.s3Text' },
  ],
  locales: {
    ru: {
      onboarding: {
        slide1Title: 'Свежий хлеб из тандыра',
        slide1Text: 'Патир и булочки с кунжутом — горячие, каждый день.',
        slide3Text: 'Привезём заказ по Ташкенту. Время доставки уточним после подтверждения.',
      },
      home: { heroTitle: 'Горячий хлеб с доставкой по Ташкенту', searchPlaceholder: 'Поиск хлеба' },
      stories: {
        s1Title: 'Патир',
        s1Text: 'Пышный узорчатый патир с кунжутом — прямо из тандыра.',
        s2Title: 'Булочки',
        s2Text: 'Мягкие булочки с кунжутом — к завтраку и чаю.',
        s3Title: 'Olim Nonvoy',
        s3Text: 'Закажите в каталоге — привезём горячим.',
      },
      catalog: { subtitle: 'Хлеб из тандыра', searchPlaceholder: 'Поиск хлеба', categories: { bread: 'Хлеб' } },
      product: { addOneHint: 'Добавьте к заказу' },
      cart: { emptyText: 'Выберите хлеб в каталоге', commentPlaceholder: 'Например: позвонить за 10 минут' },
    },
    uz: {
      onboarding: {
        slide1Title: 'Tandirdan yangi non',
        slide1Text: 'Patir va kunjutli bulochkalar — har kuni issiq.',
        slide3Text: "Buyurtmani Toshkent bo'ylab yetkazamiz. Vaqtini tasdiqlashda aniqlaymiz.",
      },
      home: { heroTitle: "Issiq non — Toshkent bo'ylab yetkazib berish", searchPlaceholder: 'Non qidirish' },
      stories: {
        s1Title: 'Patir',
        s1Text: 'Kunjutli, naqshinkor patir — to‘g‘ri tandirdan.',
        s2Title: 'Bulochkalar',
        s2Text: 'Yumshoq kunjutli bulochkalar — nonushta va choy uchun.',
        s3Title: 'Olim Nonvoy',
        s3Text: 'Katalogdan buyurtma bering — issiq holda yetkazamiz.',
      },
      catalog: { subtitle: 'Tandir noni', searchPlaceholder: 'Non qidirish', categories: { bread: 'Non' } },
      product: { addOneHint: "Buyurtmaga qo'shing" },
      cart: { emptyText: 'Katalogdan non tanlang', commentPlaceholder: "Masalan: 10 daqiqa oldin qo'ng'iroq qiling" },
    },
  },
};
