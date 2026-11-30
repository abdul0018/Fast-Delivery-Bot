/**
 * Brend tanlash: BRAND=morefish (standart) | olim
 * Bitta kod — bir nechta do'kon: har biri o'z boti, serveri va bazasi bilan ishlaydi.
 */
// BRAND .env dan ham o'qilishi uchun (config'dan oldin talab qilinishi mumkin)
require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });

const BRANDS = {
  morefish: () => require('./morefish'),
  olim: () => require('./olim'),
};

const id = (process.env.BRAND || 'morefish').trim().toLowerCase();
if (!BRANDS[id]) {
  throw new Error(`Noma'lum BRAND="${id}". Mavjudlari: ${Object.keys(BRANDS).join(', ')}`);
}

module.exports = { brand: BRANDS[id](), BRAND_IDS: Object.keys(BRANDS) };
