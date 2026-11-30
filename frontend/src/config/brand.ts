/**
 * Do'kon brendi. Bitta kod — bir nechta do'kon: build paytida NEXT_PUBLIC_BRAND tanlanadi.
 *   morefish (standart) — src/config/brands/morefish.ts
 *   olim               — src/config/brands/olim.ts
 * Yangi do'kon: brands/ ga fayl qo'shing va shu ro'yxatga yozing.
 */
import type { BrandConfig } from './brandTypes';
import { morefish } from './brands/morefish';
import { olim } from './brands/olim';

export type { PromiseIcon } from './brandTypes';

const BRANDS: Record<string, BrandConfig> = { morefish, olim };

export const brand: BrandConfig = BRANDS[process.env.NEXT_PUBLIC_BRAND || 'morefish'] ?? morefish;

/**
 * Brauzer xotirasi kaliti. Barcha brendlar bitta saytda (abdul0018.github.io) — savatcha va sozlamalar
 * aralashmasligi uchun har brendning o'z kaliti. MoreFish eski nomlarni saqlaydi (mijozlarning savatchasi yo'qolmasin).
 */
export const storageKey = (name: string) => (brand.id === 'morefish' ? `fd-${name}` : `${brand.id}-${name}`);

/** <html> ga qo'yiladigan CSS o'zgaruvchilari */
export const brandCssVars = {
  '--brand': brand.colors.brand,
  '--on-brand': brand.colors.onBrand,
  '--brand-soft': brand.colors.brandSoft,
  '--brand-ink': brand.colors.brandInk,
} as Record<string, string>;
