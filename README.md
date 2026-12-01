# 🐟 MoreFish — Telegram Bot + Mini App (RU / UZ)

**MoreFish** (Ikra · Baliq · Go'sht delikateslari, Toshkent) uchun ikki tilli Telegram bot va Telegram Mini App.
Standart til — rus tili; bot birinchi kirishda tilni so'raydi (🇷🇺 Русский / 🇺🇿 O'zbekcha).
Shablon har qanday do'konga moslashadi: brend — `frontend/src/config/brand.ts`, katalog — `backend/src/database/seed.js`.

**Katalog (10 mahsulot, narxlar do'kon yorliqlari va postlaridan):** Толстолобик г/к (акция 4 шт — 100 000),
Сазан крупный (65 000/шт), Дорадо х/к (350 000/кг), Масляная рыба х/к (275 000), Сом копчёный (560 000),
Лосось юкола (350 000/кг), Лосось с/с (65 000/100 г), Шахматный рулет (750 000/кг), Тунец х/к (360 000/кг),
Икра форели (190 000/200 г). Скумбрия х/к — narxi berilmagan, katalogda yashirin (`isActive: false`).

| Qism | Texnologiyalar | Papka |
|---|---|---|
| Bot + REST API | Node.js, Telegraf, Express, Sequelize, PostgreSQL (Neon) | [`backend/`](backend) |
| Mini App | Next.js (App Router), TypeScript, Tailwind CSS v4, Zustand, Lucide, Onest | [`frontend/`](frontend) |

## Imkoniyatlar

**Bot**
- `/start` da til tanlash (🇺🇿 O'zbekcha / 🇷🇺 Русский), barcha matnlar `backend/src/locales/*.json` da
- Chat "Menyu" tugmasi (Menu Button) va inline tugma orqali Mini App ochiladi
- Buyurtmalarim, aloqa, telefon raqamni yuborish, tilni o'zgartirish
- Har bir yangi buyurtma admin/guruhga yuboriladi: mijoz ismi, telefon, manzil, mahsulotlar, jami summa
- Admin tugmalari: ✅ Qabul qilish → 🚴 Yo'lga chiqdi → 🏁 Yetkazildi / ❌ Bekor qilish (mijozga uning tilida xabar boradi)
- To'lovlar: hozircha faqat naqd pul; Payme/Click provider token qo'shilganda yoqiladi

**Admin panel** — `https://abdul0018.github.io/Fast-Delivery-Bot/admin/` (telefon uchun moslashgan; **parolsiz** — botda `/admin` → panel Telegram ichida ochiladi)
- **Statistika:** tushum (o'tgan davr bilan taqqoslash), kunlik grafik, buyurtmalar, o'rtacha chek, mijozlar, ommabop mahsulotlar, holatlar
- **Mahsulotlar:** qo'shish, tahrirlash (narx, eski narx — chegirma, birlik, kategoriya, RU/UZ nom va tavsif), telefondan rasm yuklash,
  katalogda ko'rsatish/yashirish bir bosishda, savatcha taklifi, tartib, o'chirish
- **Buyurtmalar:** holat bo'yicha filtr, mijoz, telefon, manzil + xarita, "Принять → Отправить → Доставлен / Отменить" (mijozga xabar boradi)
- Botda `/admin` — panelni Telegram ichida parolsiz ochadi (faqat do'kon egasi / adminlar). Rasmlar bazada saqlanadi (Render diski vaqtinchalik), yuklashdan oldin siqiladi.

**Mini App**
1. **Onboarding** — 3 ta swipe slayd, faqat birinchi kirishda
2. **Bosh sahifa** — ism bilan salomlashish, stories, hero vidjet, ommabop mahsulotlar
3. **Katalog** — gorizontal kategoriyalar (Копчёная рыба, Лосось, Деликатесы, Икра), narx va birlik ("/ 1 кг"), tezkor "+" tugmasi
4. **Mahsulot** — Bottom Sheet: katta rasm, tarkibi, ishonch bloki, sticky "Savatchaga qo'shish — narx"
5. **Savatcha** — Order Stack, Order Bump (Switch), manzil, to'lov usullari, jami summa, bitta bosishda tasdiqlash

### Dizayn

UI [Impeccable](https://impeccable.style) (`.claude/skills/impeccable`) yordamida: yetkazib berish ilovalarining standarti
(Yandex Eda / Uzum Tezkor darajasida), premium va xotirjam. Iliq-neytral kulrang fon, oq kartochkalar, taom suratlari va narxlar
oldinda, bitta za'faron rangli brend (#FFC21A, ustida to'q matn), chegirmadagi narx qizil, Lucide ikonkalar, Onest shrifti
(lotin va kirill). "+" tugmasi o'sha joyda "− 1 +" boshqaruviga aylanadi, pastki menyu ustida suzuvchi savatcha paneli
(soni va jami summa), oq "Rahmat!" ekrani. Ilova doim yorug' mavzuda (Telegram tungi rejimida ham).
Mahsulot konteksti: [`PRODUCT.md`](PRODUCT.md), yo'nalish shartnomasi: `.impeccable/surfaces/`, dizayn tizimi: [`DESIGN.md`](DESIGN.md).

**Boshqa restoranga moslashtirish:** faqat [`frontend/src/config/brand.ts`](frontend/src/config/brand.ts) ni o'zgartiring —
`name`, `brand` (asosiy rang), `onBrand` (uning ustidagi matn, kontrast ≥ 4.5:1), `brandSoft` / `brandInk` (och fon va undagi matn),
`chrome` (Telegram sarlavha/fon rangi) hamda `promises` (30 daqiqa, halol, bepul yetkazish — bajarilmaydiganini o'chiring).
Butun interfeys shu tokenlardan olinadi.

**Rasmlar:** `frontend/public/images/products/*.jpg` — Pollinations.ai (bepul) orqali yaratilgan **namuna** rasmlar
(har bir faylga prompt va manba JPEG izohi sifatida yozilgan). Restoranning haqiqiy fotosuratlari bilan shu nomlarda almashtiring.
Onboarding'dagi "10,000+" va "4.9" raqamlari ham namuna — haqiqiy ko'rsatkichlar bilan almashtiring.

Xavfsizlik: Mini App so'rovlari Telegram `initData` imzosi (HMAC-SHA256) bilan tekshiriladi, narxlar faqat serverda hisoblanadi.

## O'rnatish

### 1. Backend

```bash
cd backend
cp .env.example .env      # BOT_TOKEN, DATABASE_URL, WEBAPP_URL ni to'ldiring
npm install
npm run db:seed           # jadvallarni yaratadi va 12 ta mahsulot qo'shadi
npm run dev               # API: http://localhost:4000/api + bot (long polling)
```

Jadvallarni SQL orqali qo'lda yaratish ham mumkin: `psql "$DATABASE_URL" -f src/database/schema.sql`.

### 2. Frontend

```bash
cd frontend
cp .env.example .env.local   # NEXT_PUBLIC_API_URL=https://<backend-domeni>/api
npm install
npm run dev                  # http://localhost:3000
```

Brauzerda (Telegramsiz) buyurtma berishni sinash uchun: backend `.env` da `ALLOW_DEV_AUTH=true`,
frontend `.env.local` da `NEXT_PUBLIC_DEV_AUTH=true` qiling (faqat lokal; production'da o'chiq bo'lishi shart).

### 3. Production'ga chiqarish (hozircha faqat naqd pul)

Tavsiya etilgan sxema: **Neon** (baza, allaqachon bor) + **Render** (bot + API, `render.yaml`) + **Vercel** (Mini App).

**0. Xavfsizlik.** Bot tokeni va baza paroli ochiq yozilgan bo'lsa, avval almashtiring:
BotFather → `/mybots` → bot → *API Token* → *Revoke*; Neon → *Roles* → parolni yangilang.

**1. Mini App — GitHub Pages (tayyor).** `https://abdul0018.github.io/Fast-Delivery-Bot/` —
`.github/workflows/pages.yml` har bir push'da yangilaydi. Backend manzili standart:
`https://fast-del-bot-abdul0018.onrender.com/api` (Render boshqa manzil bersa: *Settings → Secrets and variables →
Actions → Variables* → `API_URL`, so'ng *Actions → Run workflow*).

**2. Bot + API — Render (bir bosish).** Shu havolani oching va GitHub bilan kiring:
https://render.com/deploy?repo=https://github.com/abdul0018/Fast-Delivery-Bot — faqat ikki qiymat so'raladi:
`BOT_TOKEN` va `DATABASE_URL` (Neon: `...neon.tech/neondb?sslmode=verify-full`). `WEBAPP_URL`, `CORS_ORIGINS`
`render.yaml` da yozilgan, webhook manzili Render'ning `RENDER_EXTERNAL_URL` idan avtomatik olinadi.
Ishga tushgach bot "Menyu" tugmasini Mini App'ga o'zi bog'laydi; jadvallar va menyu bazada bo'lmasa o'zi yaratiladi.

**3. Do'kon egasi (buyurtmalar va admin panel).** Egasi — Telegram ID `5100225298` (`backend/src/config/default.js` →
`OWNER_TELEGRAM_ID`). U botga `/start` yuborishi kerak — shundan so'ng har bir buyurtma uning shaxsiy chatiga keladi.
Admin panel: botda `/admin` → "⚙️ Открыть админ-панель" — Telegram ichida parolsiz ochiladi (Telegram foydalanuvchini o'zi
tasdiqlaydi; boshqa odamlarga "Нет доступа"). Qo'shimcha adminlar — `ADMIN_IDS`; buyurtmalarni guruhga yuborish — `ADMIN_CHAT_ID`
(guruhda `/id`), shunda guruh a'zolari ham panelga kira oladi. Brauzerdan parol bilan kirish ixtiyoriy — `ADMIN_PASSWORD`.

**4. Tekshirish.** Botga `/start` → til → "🐟 Каталог" → mahsulot → savatcha → manzil va telefon → *Tasdiqlash*.
Guruhga buyurtma tushadi; "✅ Qabul qilish → 🚴 Yo'lga chiqdi → 🏁 Yetkazildi" tugmalari mijozga xabar yuboradi.
`https://<render-manzil>/api/health` → `{"ok":true}` (baza bilan aloqa ham tekshiriladi).

**Muhim:**
- Render bepul tarifida servis 15 daqiqa ishlatilmasa "uxlaydi"; webhook uni uyg'otadi, lekin birinchi javob ~30–50 soniya
  kechikadi. Haqiqiy restoran uchun pullik (Starter) tarif tavsiya etiladi.
- VPS'da Docker bilan: `docker build -t fast-delivery backend && docker run -d --env-file backend/.env -p 4000:4000 fast-delivery`
  (`WEBHOOK_DOMAIN` bo'sh — long polling). Bitta token bilan faqat **bitta** nusxa ishlasin.
- Production himoyasi: `ALLOW_DEV_AUTH` o'chiq, `WEBAPP_URL`/`CORS_ORIGINS` noto'g'ri bo'lsa server ishga tushmaydi,
  telefon majburiy, bitta foydalanuvchi 10 daqiqada 5 tadan ortiq buyurtma bera olmaydi, admin xabari 3 marta qayta yuboriladi.
- **Payme / Click** keyinroq: BotFather → *Payments* → provider token → `PAYMENT_PROVIDER_TOKEN`. Token qo'shilishi bilan
  savatchada avtomatik paydo bo'ladi.

## Bir nechta do'kon (brendlar)

Bitta kod — har bir do'kon o'z boti, serveri, bazasi va Mini App manzili bilan:

| Brend | Bot | Mini App | Server (Render) | Baza (Neon) |
|---|---|---|---|---|
| MoreFish (`morefish`, standart) | @morefish_uz_bot | https://morefish-uz.vercel.app | https://morefish-uz-api.vercel.app (Vercel) | `neondb` |
| Olim Nonvoy (`olim`) | @olim_nonvoy_bot | https://olim-nonvoy.vercel.app | https://olim-nonvoy-api.vercel.app (Vercel) | `olim` |

Hosting — **Vercel** (4 ta loyiha: `morefish-uz`, `morefish-uz-api`, `olim-nonvoy`, `olim-nonvoy-api`). Server: `backend/api/index.js` →
`src/serverless.js` (birinchi so'rovda baza va bot tayyorlanadi, production'da webhook o'zi o'rnatiladi). Render/Docker
(`render.yaml`, `render.olim.yaml`, `src/index.js`) zaxira sifatida qoladi — ikkalasini bir vaqtda ishlatmang (bot bitta webhook'ga ega).
GitHub Pages (`/Fast-Delivery-Bot/`, `/Fast-Delivery-Bot/olim/`) ham Vercel serverlariga ulanadi.

- Backend: `BRAND=<id>` → `backend/src/brands/<id>.js` (nomi, egasi, aloqa, kategoriyalar, mahsulotlar, bot tavsifi, matnlar).
- Frontend: `NEXT_PUBLIC_BRAND=<id>` → `frontend/src/config/brands/<id>.ts` (ranglar, logotip, rasmlar, hikoyalar, matnlar);
  rasmlar `frontend/public/brands/<id>/`. GitHub Pages workflow ikkala brendni birga yig'adi.
- Yangi do'kon: ikkala `brands/` papkasiga fayl, `render.<id>.yaml`, workflow'ga yana bitta build qadami.

## Struktura

```
backend/src/
├── config/default.js            # .env dan sozlamalar
├── core/bot.js                  # Telegraf instansiyasi
├── database/                    # connection.js, schema.sql, sync.js, seed.js
├── models/                      # User.js, Product.js, Order.js, index.js (bog'lanishlar)
├── controllers/                 # startController, cartController, adminController, paymentController
├── routes/                      # bot.routes.js, api.routes.js
├── middlewares/auth.middleware.js  # botAuth + Mini App initData tekshiruvi
├── locales/                     # uz.json, ru.json
├── utils/                       # keyboards.js, logger.js, i18n.js, format.js
├── server.js                    # Express
└── index.js                     # ishga tushirish

frontend/src/
├── app/                         # layout.tsx, page.tsx, catalog/, cart/, profile/
├── config/brand.ts              # restoran nomi va brend ranglari (rebrend shu yerda)
├── components/ui/               # Button, Input, BottomSheet, Switch, QuantityStepper, Toast, Skeleton
├── components/features/         # Onboarding, Stories, HeroWidget, ProductCard, ProductSheet, CartList, OrderBump ...
├── components/layout/           # Header, BottomNavigation, AppShell
├── hooks/                       # useTelegram, useCart, useI18n, useCatalog
├── lib/                         # api.ts, i18n.ts, utils.ts
├── providers/TelegramProvider.tsx
├── store/                       # cartStore, settingsStore, catalogStore, userStore, uiStore (Zustand)
├── locales/                     # uz.json, ru.json
└── styles/globals.css           # Tailwind + dizayn tokenlari (doim yorug')
```

> ⚠️ `.env` va `.env.local` fayllari `.gitignore` da — maxfiy kalitlar repozitoriyga yuklanmaydi.
