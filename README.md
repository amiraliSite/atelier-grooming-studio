<div align="center">

# ✂️ Kian Grooming Atelier · آتلیه پیرایش کیان

**Bilingual (FA/EN · RTL/LTR) Luxury Barbershop & Men's Grooming Studio built with React 19, TypeScript, Next.js 15 & Tailwind CSS v4**

[![Live Demo](https://img.shields.io/badge/GitHub%20Pages-Live%20Online-D97706?style=for-the-badge&logo=github)](https://amiralisite.github.io/atelier-grooming-studio/)
[![Demo Video](https://img.shields.io/badge/Video%20Demo-2%20Min%20MP4-18181B?style=for-the-badge&logo=youtube&logoColor=F59E0B)](https://amiralisite.github.io/atelier-grooming-studio/demo/atelier-demo.mp4)
[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)](https://tailwindcss.com/)

[🌐 مشاهده نسخه آنلاین در گیت‌هاب پیجز (Live Demo)](https://amiralisite.github.io/atelier-grooming-studio/) · [🎬 دانلود ویدیو دمو ۲ دقیقه‌ای (MP4)](https://github.com/amiraliSite/atelier-grooming-studio/raw/main/public/demo/atelier-demo.mp4)

</div>

---

## 🎬 ویدیو دمو عملکرد سایت (2-Minute Full Walkthrough)

> ویدیوی کامل عملکرد ۲ دقیقه‌ای شامل: لودینگ پیش از ورود، سوییچ تم شب و روز، تغییر زبان فارسی/انگلیسی، اسلایدشو ۵ بخشی با لایت‌باکس، کاتالوگ خدمات، پروفایل استادکاران، ثبت رزرو آنلاین، فوتر ۴ ستونه و منوی ثابت پایین صفحه در موبایل.

[![Kian Grooming Atelier 2-Minute Demo](./public/demo/demo-poster.jpg)](https://amiralisite.github.io/atelier-grooming-studio/demo/atelier-demo.mp4)

- **پخش یا دانلود مستقیم (GitHub Pages):** https://amiralisite.github.io/atelier-grooming-studio/demo/atelier-demo.mp4
- **دانلود مستقیم از مخزن گیت‌هاب (Raw MP4):** https://github.com/amiraliSite/atelier-grooming-studio/raw/main/public/demo/atelier-demo.mp4

---

## ✨ امکانات و ویژگی‌های سایت (Core Features)

| ویژگی | توضیح فارسی | English Summary |
| :--- | :--- | :--- |
| ✅ **لودینگ پیش از ورود** | پرده خوش‌آمدگویی معماری‌شده با شمارنده درصد و دکمه ورود سریع | Architectural pre-entry loader curtain with progress & skip action |
| ✅ **تم شب و روز (Dual Theme)** | تغییر آنی بین تم روز روشن و تم شب تیره در تمام کامپوننت‌ها | Instant Light / Dark mode via Tailwind v4 `@custom-variant dark` |
| ✅ **دوزبانه کامل (FA / EN)** | تغییر خودکار جهت (`RTL` / `LTR`)، فونت‌ها، واحد قیمت و محتوا | Full Persian (RTL) & English (LTR) copy, pricing & directionality |
| ✅ **اسلایدشو چندبخشی** | معرفی ۵ فصل هنر پیرایش با پخش خودکار، مراحل اجرا و لایت‌باکس | 5-chapter interactive showcase slider with autoplay & lightbox |
| ✅ **منوی پایین صفحه در موبایل** | نوار ناوبری ثابت در پایین صفحه موبایل با تشخیص بخش فعال | Fixed mobile bottom tab bar with thumb-zone targets & scroll spy |
| ✅ **فوتر ۴ ستونه شیک** | بنر رزرو فوری، ساعات پذیرش، آدرس و کنترل‌های سریع تم/زبان | 4-column architectural footer with hours table & quick theme/lang bar |
| ✅ **کاتالوگ خدمات و رزرو** | فیلتر دسته‌بندی خدمات، مودال استادکاران و ثبت نوبت با کد پیگیری | Filterable service menu, barber bio modal & instant booking ticket |

---

## 🏗️ ساختار پروژه (Architecture)

```text
atelier-grooming-studio/
├── app/
│   ├── globals.css            # Tailwind v4 + @custom-variant dark + font tokens
│   ├── layout.tsx             # Vazirmatn, Plus Jakarta Sans & IBM Plex Mono fonts
│   └── page.tsx               # App entry point
├── components/
│   ├── AtelierApp.tsx         # State orchestration (Locale, Theme, Preloader, Booking)
│   ├── PreEntryLoader.tsx     # Animated architectural intro curtain
│   ├── SalonHeader.tsx        # Sticky desktop 3-zone top navigation bar
│   ├── MobileBottomNav.tsx    # Mobile fixed bottom navigation bar with active scroll spy
│   ├── MultiSectionSlider.tsx # 5-chapter interactive lookbook slider + Lightbox
│   ├── ServicesCatalog.tsx    # Filterable asymmetric Bento service menu
│   ├── MasterBarbers.tsx      # 3-column barber showcase + profile modal
│   ├── BookingSection.tsx     # Validated appointment reservation & ticket code
│   └── SalonFooter.tsx        # 4-column luxury architectural footer
├── lib/
│   └── salon-data.ts          # Strongly-typed FA/EN dictionary, slides, services & barbers
├── public/demo/
│   ├── atelier-demo.mp4       # 2-minute 1280x720 HD walkthrough video
│   └── demo-poster.jpg        # High-res poster thumbnail
└── src/assets/images/         # Editorial barbershop photography assets
```

---

## 🚀 راه‌اندازی محلی (Local Development)

```bash
# 1. کلون کردن مخزن
git clone https://github.com/amiraliSite/atelier-grooming-studio.git
cd atelier-grooming-studio

# 2. نصب وابستگی‌ها
npm install

# 3. اجرای سرور توسعه
npm run dev
```

برای ساخت خروجی استاتیک مخصوص GitHub Pages:

```bash
NODE_ENV=production GITHUB_PAGES=true npx next build
```

---

<div align="center">
ساخته‌شده با ❤️، React و TypeScript · منتشرشده در <a href="https://amiralisite.github.io/atelier-grooming-studio/">GitHub Pages</a>
</div>
