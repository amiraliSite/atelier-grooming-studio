<div align="center">

# ✂️ Kian Grooming Atelier · آتلیه پیرایش کیان

**Bilingual (FA/EN · RTL/LTR) Luxury Barbershop & Men's Grooming Studio built with React 19, TypeScript, Next.js 15 & Tailwind CSS v4**

[![Live Demo](https://img.shields.io/badge/GitHub%20Pages-Live%20Online-D97706?style=for-the-badge&logo=github)](https://amiralisite.github.io/atelier-grooming-studio/)
[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)](https://tailwindcss.com/)

[🌐 مشاهده نسخه آنلاین در گیت‌هاب پیجز (Live Demo)](https://amiralisite.github.io/atelier-grooming-studio/)

</div>

---

## ✨ معرفی پروژه (Overview)

**آتلیه پیرایش کیان (Kian Grooming Atelier)** یک وب‌سایت مدرن، سریع و کاملاً واکنش‌گرا در حوزه آرایشگری و استایلینگ تخصصی آقایان است که با **React 19** و **TypeScript** پیاده‌سازی شده و روی **GitHub Pages** به صورت آنلاین منتشر شده است.

### امکانات کلیدی (Core Features)

| ویژگی | توضیح فارسی | English Summary |
| :--- | :--- | :--- |
| **لودینگ پیش از ورود** | پرده خوش‌آمدگویی با پیشرفت درصد انیمیشنی و دکمه ورود سریع | Architectural pre-entry loader curtain with eased progress & skip control |
| **تم شب و روز (Dual Theme)** | سوئیچ آنی بین تم روز روشن و تم شب تیره با کنتراست استاندارد | Instant Light / Dark theme switching via Tailwind v4 `@custom-variant dark` |
| **دوزبانه واقعی (FA / EN)** | تغییر خودکار جهت صفحه (`RTL` / `LTR`)، فونت، تعرفه و محتوا | Full Persian (RTL) & English (LTR) content, pricing, and typography switch |
| **اسلایدشو چندبخشی** | معرفی ۵ فصل هنر پیرایش همراه با مراحل اجرا و لایت‌باکس تمام‌صفحه | 5-chapter interactive showcase slider with execution steps & lightbox |
| **کاتالوگ خدمات و رزرو** | فیلتر خدمات، پروفایل استادکاران و فرم رزرو با کد پیگیری آنی | Categorized services, barber profiles modal, and validated chair booking |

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
│   ├── SalonHeader.tsx        # Sticky 3-zone top navigation bar
│   ├── MultiSectionSlider.tsx # 5-chapter interactive lookbook slider + Lightbox
│   ├── ServicesCatalog.tsx    # Filterable asymmetric Bento service menu
│   ├── MasterBarbers.tsx      # 3-column barber showcase + profile modal
│   └── BookingSection.tsx     # Validated appointment reservation & ticket code
├── lib/
│   └── salon-data.ts          # Strongly-typed FA/EN dictionary, slides, services & barbers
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
GITHUB_PAGES=true npm run build
```

---

<div align="center">
ساخته‌شده با ❤️، React و TypeScript · منتشرشده در <a href="https://amiralisite.github.io/atelier-grooming-studio/">GitHub Pages</a>
</div>
