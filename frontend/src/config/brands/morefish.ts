/**
 * MoreFish — ikra, baliq va go'sht delikateslari (Toshkent). NEXT_PUBLIC_BRAND=morefish (standart).
 *
 *  colors.brand     — asosiy rang (tugmalar, savatcha paneli, tanlangan kategoriya) — logotipdagi ko'k
 *  colors.onBrand   — brand ustidagi matn va ikonkalar (kontrast kamida 4.5:1)
 *  colors.brandSoft — brendning juda och varianti (taklif kartasi, belgilar foni)
 *  colors.brandInk  — brandSoft ustidagi matn uchun to'q variant
 *  promises         — do'kon haqiqatda bajaradigan va'dalar (bosh sahifa banneri va mahsulot oynasida)
 */
import type { BrandConfig } from '../brandTypes';

export const morefish: BrandConfig = {
  id: 'morefish',
  defaultLang: 'ru',
  name: 'MoreFish',
  tagline: { ru: 'Икра · Рыба · Мясные деликатесы', uz: "Ikra · Baliq · Go'sht delikateslari" },
  /** Logotip (public/images ichida) */
  logo: '/images/logo.png',
  colors: {
    brand: '#1E56A0',
    onBrand: '#FFFFFF',
    brandSoft: '#E8F0FA',
    brandInk: '#174A8C',
  },
  /** Telegram sarlavha va fon rangi (ilova foni bilan bir xil) */
  chrome: '#F4F4F2',
  /** Telegram bot (admin panelga "Открыть в Telegram" havolasi uchun) */
  botUsername: 'morefish_uz_bot',
  contacts: {
    phone: '+998903497071',
    telegram: 'morefish_uz',
    instagram: 'morefish.uz',
  },
  /** Do'konning postlaridan olingan haqiqiy va'dalar */
  promises: [
    { icon: 'truck', text: { ru: 'Доставка по Ташкенту через Yandex', uz: "Toshkent bo'ylab Yandex orqali yetkazamiz" } },
    { icon: 'snowflake', text: { ru: 'Лосось из Норвегии — не замороженный', uz: 'Norvegiya lososi — muzlatilmagan' } },
    { icon: 'scissors', text: { ru: 'Нарежем любое количество', uz: 'Istalgan miqdorda kesib beramiz' } },
  ],
  /** Savatchadagi yetkazib berish qatori: narx yo'q — Yandex tarifi bo'yicha alohida to'lanadi */
  delivery: { ru: 'Yandex, оплачивается отдельно', uz: "Yandex, alohida to'lanadi" },
  /** Katalog bo'limlari (backend'dagi products.category bilan bir xil) va ularning rasmlari */
  categories: [
    { id: 'smoked', image: '/images/products/tolstolobik-hot-smoked.jpg' },
    { id: 'salmon', image: '/images/products/salmon-yukola.jpg' },
    { id: 'delicacy', image: '/images/products/chess-roll.jpg' },
    { id: 'caviar', image: '/images/products/trout-caviar.jpg' },
  ],
  /** Mahsulot oynasida "Qo'shib oling" qatori uchun kategoriya */
  addOnCategory: 'caviar',
  description: 'MoreFish — икра, рыба и мясные деликатесы с доставкой по Ташкенту',
  heroImage: '/images/promo/yukola.jpg',
  heroCategory: 'smoked',
  onboardingImages: ['/images/promo/yukola.jpg', '/images/promo/chess-roll.jpg', '/images/promo/caviar-jars.jpg'],
  // MoreFish Telegram kanalidagi haqiqiy postlar asosida
  stories: [
    { id: 'tolstolobik-promo', image: '/images/promo/tolstolobik.jpg', title: 'stories.s1Title', text: 'stories.s1Text' },
    { id: 'chess-roll', image: '/images/promo/chess-roll.jpg', title: 'stories.s2Title', text: 'stories.s2Text' },
    { id: 'yukola', image: '/images/promo/yukola.jpg', title: 'stories.s3Title', text: 'stories.s3Text' },
    { id: 'sazan', image: '/images/promo/sazan.jpg', title: 'stories.s4Title', text: 'stories.s4Text' },
    { id: 'caviar', image: '/images/promo/caviar-jars.jpg', title: 'stories.s5Title', text: 'stories.s5Text' },
  ],
  // Matnlar asosiy locales/*.json dagi kabi (ular MoreFish uchun yozilgan)
  locales: { ru: {}, uz: {} },
};
