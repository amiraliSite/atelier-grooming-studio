import type { StaticImageData } from 'next/image';
import heroAtelierImg from '@/src/assets/images/barber_hero_atelier_1796484022449.jpg';
import slideFadeImg from '@/src/assets/images/barber_slide_fade_1796484022235.jpg';
import slideBeardImg from '@/src/assets/images/barber_slide_beard_1796484023148.jpg';
import slideFacialImg from '@/src/assets/images/barber_slide_facial_1796484022821.jpg';
import barberEliasImg from '@/src/assets/images/barber_portrait_kian_1796484022990.jpg';
import barberArianImg from '@/src/assets/images/barber_portrait_arian_1796484023382.jpg';

export type Locale = 'fa' | 'en';
export type ThemeMode = 'light' | 'dark';
export type ServiceCategory = 'all' | 'hair' | 'beard' | 'care';

export interface ShowcaseSlide {
  id: string;
  indexLabel: string;
  image?: StaticImageData;
  monogram?: string;
  fa: {
    chapter: string;
    title: string;
    subtitle: string;
    description: string;
    duration: string;
    technique: string;
    steps: string[];
  };
  en: {
    chapter: string;
    title: string;
    subtitle: string;
    description: string;
    duration: string;
    technique: string;
    steps: string[];
  };
}

export interface BarberService {
  id: string;
  category: Exclude<ServiceCategory, 'all'>;
  featured?: boolean;
  priceFa: string;
  priceEn: string;
  durationFa: string;
  durationEn: string;
  fa: {
    title: string;
    categoryLabel: string;
    description: string;
    includes: string[];
  };
  en: {
    title: string;
    categoryLabel: string;
    description: string;
    includes: string[];
  };
}

export interface BarberProfile {
  id: string;
  image?: StaticImageData;
  initials: string;
  experienceYears: number;
  fa: {
    name: string;
    role: string;
    specialty: string;
    bio: string;
    hours: string;
    signature: string;
  };
  en: {
    name: string;
    role: string;
    specialty: string;
    bio: string;
    hours: string;
    signature: string;
  };
}

export const HERO_IMAGE = heroAtelierImg;

export const UI_COPY = {
  fa: {
    brand: 'آتلیه کیان',
    nav: {
      showcase: 'گالری اسلاید',
      services: 'خدمات و تعرفه',
      barbers: 'استادکاران',
      booking: 'رزرو نوبت',
    },
    mobileNav: {
      home: 'خانه',
      showcase: 'گالری',
      services: 'خدمات',
      barbers: 'استادکاران',
      booking: 'رزرو',
    },
    ribbon: [
      'طراحی معماری مو',
      'آیین حوله داغ و تیغ برنجی',
      'فید سایه‌روشن میکرو',
      'تراپی گیاهی کف سر',
      'گریم تخصصی مراسم',
    ],
    bookCta: 'رزرو آنلاین نوبت',
    controls: {
      dayMode: 'تم روز',
      nightMode: 'تم شب',
      langSwitch: 'English',
      replayIntro: 'پخش دوباره ورود',
    },
    preloader: {
      eyebrow: 'تاسیس ۱۳۹۶ · آتلیه معماری چهره',
      title: 'آتلیه پیرایش کیان',
      subtitle: 'معماری چهره، دقت قیچی ژاپنی و آرامش آیین اصلاح مدرن',
      skip: 'ورود سریع',
    },
    hero: {
      kicker: 'استودیوی تخصصی پیرایش و گریم مدرن آقایان',
      headline: 'پیرایش معماری چهره با دقت قیچی ژاپنی و آرامش آیین کلاسیک',
      subhead:
        'در آتلیه کیان، هر اصلاح بر اساس آناتومی جمجمه، جنس مو و سبک زندگی شما طراحی می‌شود؛ ترکیبی از فیدهای مدرن، اصلاح ریش با حوله داغ و مراقبت پوست.',
      primaryCta: 'رزرو نوبت اختصاصی',
      secondaryCta: 'مشاهده اسلایدهای استایل',
      photoTag: 'جردن · تهران — صندلی‌های اختصاصی استودیو',
    },
    metrics: [
      { value: '۸+ سال', label: 'سابقه تخصصی طراحی استایل و گریم' },
      { value: '۴,۲۰۰+', label: 'اصلاح موفق با رضایت مستمر مشتریان' },
      { value: '۱۰۰٪', label: 'ابزار استریل‌شونده با اتوکلاو پزشکی' },
      { value: '۴۵ دقیقه', label: 'زمان اختصاصی مشاوره و اجرای هر نوبت' },
    ],
    showcase: {
      kicker: '۰۱. اسلایدشو چندبخشی هنر پیرایش',
      title: 'تجربه‌ای پنج‌فصلی از اتاق اصلاح تا آیین مراقبت',
      subhead:
        'هر فصل را ورق بزنید تا جزئیات تکنیک، زمان‌بندی اجرا و مراحل کار هر سرویس را به صورت تعاملی بررسی کنید.',
      prev: 'بخش قبلی',
      next: 'بخش بعدی',
      autoPlayOn: 'پخش خودکار فعال',
      autoPlayOff: 'پخش خودکار',
      zoom: 'بزرگ‌نمایی تصویر',
      closeLightbox: 'بستن تصویر',
      durationLabel: 'مدت اجرا',
      techniqueLabel: 'تکنیک محوری',
    },
    services: {
      kicker: '۰۲. فهرست خدمات و پکیج‌های استودیو',
      title: 'سرویس‌های طراحی‌شده برای استاندارد بالا',
      subhead:
        'تمامی خدمات شامل مشاوره فرم صورت، شستشو با شامپوی گیاهی و استایل نهایی با محصولات مات هستند.',
      filters: {
        all: 'همه خدمات',
        hair: 'اصلاح و استایل مو',
        beard: 'ریش و حوله داغ',
        care: 'مراقبت پوست و سر',
      },
      featuredTag: 'انتخاب محبوب آتلیه',
      selectForBooking: 'انتخاب برای رزرو',
    },
    barbers: {
      kicker: '۰۳. تیم استادکاران آتلیه',
      title: 'آرایشگران متخصص با امضای کاری منحصربه‌فرد',
      subhead:
        'برای مشاهده سابقه حرفه‌ای، تخصص و روزهای حضور هر استادکار روی کارت او کلیک کنید.',
      yearsLabel: 'سال تجربه',
      bookWith: 'رزرو نوبت با این استادکار',
      close: 'بستن',
    },
    booking: {
      kicker: '۰۴. رزرو آنلاین صندلی',
      title: 'زمان اختصاصی خود را در آتلیه ثبت کنید',
      subhead:
        'سرویس، استادکار و ساعت دلخواهتان را انتخاب کنید تا نوبت شما با کد پیگیری ثبت شود.',
      nameLabel: 'نام و نام خانوادگی',
      namePlaceholder: 'مثلاً: امیرعلی محمدی',
      phoneLabel: 'شماره تماس',
      phonePlaceholder: '09123456789',
      serviceLabel: 'سرویس انتخابی',
      barberLabel: 'استادکار',
      dateLabel: 'تاریخ مراجعه',
      timeLabel: 'بازه زمانی',
      notesLabel: 'توضیحات یا مدل دلخواه (اختیاری)',
      notesPlaceholder: 'مثلاً: فید ملایم از کنار و نگهداری حجم بالای سر',
      submit: 'ثبت قطعی نوبت',
      confirmedTitle: 'نوبت شما با موفقیت در آتلیه ثبت شد',
      confirmedNote:
        'لطفاً ۱۰ دقیقه پیش از ساعت انتخابی برای مشاوره فرم چهره و پذیرایی در آتلیه حضور داشته باشید.',
      newBooking: 'ثبت نوبت جدید',
      validationError: 'لطفاً نام کامل و شماره تماس معتبر را وارد کنید.',
    },
    footer: {
      ctaEyebrow: 'آماده تجربه‌ای متفاوت هستید؟',
      ctaTitle: 'صندلی اختصاصی خود را در آتلیه کیان رزرو کنید',
      ctaButton: 'تعیین وقت آنلاین',
      manifesto:
        'آتلیه پیرایش کیان تلفیقی از مهندسی فرم چهره، ابزارهای استریل استاندارد و آیین آرامش اصلاح کلاسیک در فضایی معماری‌شده است.',
      navTitle: 'دسترسی سریع',
      hoursTitle: 'ساعات پذیرش آتلیه',
      hoursRows: [
        { days: 'شنبه تا چهارشنبه', time: '۱۰:۰۰ – ۲۱:۰۰' },
        { days: 'پنج‌شنبه', time: '۱۰:۰۰ – ۲۲:۰۰' },
        { days: 'جمعه (با رزرو قبلی)', time: '۱۲:۰۰ – ۲۰:۰۰' },
      ],
      contactTitle: 'نشانی و ارتباط مستقیم',
      address: 'تهران، جردن، خیابان گلستان، پلاک ۲۴، واحد آتلیه',
      phone: '021-8840-2910',
      instagram: '@kian.atelier',
      hospitality: 'پارکینگ اختصاصی و پذیرایی اسپرسو برای مهمانان رزروشده',
      copyright: '© ۱۴۰۵ آتلیه پیرایش کیان — پیاده‌سازی با React و TypeScript',
    },
  },
  en: {
    brand: 'Kian Atelier',
    nav: {
      showcase: 'Showcase',
      services: 'Services',
      barbers: 'Barbers',
      booking: 'Booking',
    },
    mobileNav: {
      home: 'Home',
      showcase: 'Slides',
      services: 'Services',
      barbers: 'Barbers',
      booking: 'Book',
    },
    ribbon: [
      'Architectural Haircuts',
      'Hot Towel & Straight Razor',
      'Micro Skin Fade',
      'Botanical Scalp Therapy',
      'Event & Groom Prep',
    ],
    bookCta: 'Book Appointment',
    controls: {
      dayMode: 'Day Mode',
      nightMode: 'Night Mode',
      langSwitch: 'فارسی',
      replayIntro: 'Replay Intro',
    },
    preloader: {
      eyebrow: 'Est. 2017 · Architectural Grooming Studio',
      title: 'Kian Grooming Atelier',
      subtitle: 'Facial architecture, Japanese shear precision, and unhurried ritual',
      skip: 'Skip Intro',
    },
    hero: {
      kicker: 'Modern Men’s Hair Architecture & Grooming Studio',
      headline: 'Tailored Haircuts & Hot-Towel Rituals Engineered Around Your Face',
      subhead:
        'Every session at Kian Atelier pairs cranial proportion analysis with precision scissor work, straight-razor beard sculpting, and botanical scalp care.',
      primaryCta: 'Reserve Your Chair',
      secondaryCta: 'Explore Craft Slides',
      photoTag: 'Jordan District, Tehran — Private Studio Stations',
    },
    metrics: [
      { value: '8+ yrs', label: 'Specialized facial styling & grooming craft' },
      { value: '4,200+', label: 'Precision cuts delivered with repeat trust' },
      { value: '100%', label: 'Medical autoclave sterilized steel tools' },
      { value: '45 min', label: 'Dedicated consultation & unhurried execution' },
    ],
    showcase: {
      kicker: '01. Multi-Section Craft Showcase',
      title: 'Five Chapters of Modern Barbering & Ritual',
      subhead:
        'Step through each chapter to inspect technique specs, session cadence, and studio craft in detail.',
      prev: 'Previous',
      next: 'Next Chapter',
      autoPlayOn: 'Autoplay On',
      autoPlayOff: 'Autoplay',
      zoom: 'Inspect Fullscreen',
      closeLightbox: 'Close Lightbox',
      durationLabel: 'Session Time',
      techniqueLabel: 'Core Craft',
    },
    services: {
      kicker: '02. Service Menu & Packages',
      title: 'Measured Services Built for Consistent Form',
      subhead:
        'Every appointment includes bone-structure consultation, botanical wash, and matte natural finish.',
      filters: {
        all: 'All Services',
        hair: 'Haircuts',
        beard: 'Beard & Shave',
        care: 'Scalp & Skin',
      },
      featuredTag: 'Atelier Signature',
      selectForBooking: 'Select for Booking',
    },
    barbers: {
      kicker: '03. Master Barbers',
      title: 'Specialists With Distinct Signature Craft',
      subhead:
        'Select any barber card to inspect their years of experience, signature cut, and studio hours.',
      yearsLabel: 'yrs exp',
      bookWith: 'Book With This Barber',
      close: 'Close',
    },
    booking: {
      kicker: '04. Chair Reservation',
      title: 'Reserve Your Private Studio Slot',
      subhead:
        'Choose your service, master barber, and time window for instant booking confirmation.',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Amirali Mohammadi',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '+98 912 345 6789',
      serviceLabel: 'Selected Service',
      barberLabel: 'Master Barber',
      dateLabel: 'Preferred Date',
      timeLabel: 'Time Slot',
      notesLabel: 'Style Notes (Optional)',
      notesPlaceholder: 'e.g. Low taper fade with natural textured top',
      submit: 'Confirm Reservation',
      confirmedTitle: 'Your Chair Is Reserved',
      confirmedNote:
        'Please arrive 10 minutes early for espresso service and facial structure consultation.',
      newBooking: 'Book Another Slot',
      validationError: 'Please enter your full name and a valid phone number.',
    },
    footer: {
      ctaEyebrow: 'Ready for a Sharper Silhouette?',
      ctaTitle: 'Reserve Your Private Chair at Kian Grooming Atelier',
      ctaButton: 'Schedule Appointment',
      manifesto:
        'Kian Grooming Atelier blends cranial proportion tailoring, hospital-grade sterilization, and calm straight-razor rituals inside an architectural space.',
      navTitle: 'Navigation',
      hoursTitle: 'Studio Hours',
      hoursRows: [
        { days: 'Sat – Wed', time: '10:00 – 21:00' },
        { days: 'Thursday', time: '10:00 – 22:00' },
        { days: 'Friday (By Appt)', time: '12:00 – 20:00' },
      ],
      contactTitle: 'Studio & Contact',
      address: '24 Golestan St, Jordan District, Tehran',
      phone: '+98 21 8840 2910',
      instagram: '@kian.atelier',
      hospitality: 'Private parking & specialty espresso for booked guests',
      copyright: '© 2026 Kian Grooming Atelier — Built with React & TypeScript',
    },
  },
} as const;

export const SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    id: 'slide-atelier',
    indexLabel: '01 / 05',
    image: heroAtelierImg,
    fa: {
      chapter: 'فصل ۰۱ · فضای آتلیه',
      title: 'معماری نور، چوب گردو و آرامش پیش از اصلاح',
      subtitle: 'صندلی‌های چرمی سفارشی و ایستگاه‌های کاملاً مجزا',
      description:
        'فضای آتلیه به دور از شلوغی سالن‌های مرسوم طراحی شده تا هر مراجعه‌کننده در نور طبیعی روز یا نورپردازی گرم شب، با تمرکز کامل خدمات دریافت کند.',
      duration: 'پذیرایی ۱۰ دقیقه‌ای',
      technique: 'مشاوره آناتومی چهره',
      steps: [
        'بررسی زاویه فک، فرم پیشانی و الگوی رویش طبیعی مو',
        'انتخاب مدل متناسب با سبک پوشش روزمره یا رسمی',
        'ضدعفونی کامل شانه‌ها و تیغ‌ها پیش چشم مشتری',
      ],
    },
    en: {
      chapter: 'Chapter 01 · The Atelier',
      title: 'Walnut Acoustics, Natural Light & Unhurried Pace',
      subtitle: 'Dedicated stations designed for calm focus',
      description:
        'Built away from rushed high-volume shops, every station balances natural daylight and warm evening lighting for accurate tone and contour reading.',
      duration: '10 min consultation',
      technique: 'Cranial Proportion Mapping',
      steps: [
        'Evaluate jawline geometry, crown swirl, and natural hair density',
        'Align cut silhouette with daily styling habits and wardrobe',
        'Autoclave-sterilized shears unsealed per guest',
      ],
    },
  },
  {
    id: 'slide-fade',
    indexLabel: '02 / 05',
    image: slideFadeImg,
    fa: {
      chapter: 'فصل ۰۲ · قیچی و فید',
      title: 'فید سایه‌روشن و کوتاهی دقیق با قیچی ژاپنی',
      subtitle: 'گذار یکنواخت بدون خط تیزی و ماندگاری بالا هنگام رشد',
      description:
        'ترکیب تکنیک Scissor-over-Comb با کلیپرهای کالیبره‌شده باعث می‌شود مو حتی پس از سه هفته رشد نیز فرم هندسی خود را حفظ کند.',
      duration: '۴۵ دقیقه',
      technique: 'Scissor-over-Comb & Seamless Taper',
      steps: [
        'ساخت ساختار اصلی بخش بالایی با برش‌های نقطه‌ای (Point Cutting)',
        'اجرای گرادیان فید با دقت ۰.۲ میلی‌متری در ناحیه گیجگاه و پشت سر',
        'تنظیم وزن مو برای حالت‌گیری راحت بدون نیاز به ژل سنگین',
      ],
    },
    en: {
      chapter: 'Chapter 02 · Shear & Fade',
      title: 'Seamless Taper Fades & Japanese Steel Scissor Work',
      subtitle: 'Balanced silhouette that grows out cleanly over weeks',
      description:
        'Combining scissor-over-comb shaping with calibrated clipper gradients ensures zero harsh weight lines and effortless daily styling.',
      duration: '45 min',
      technique: 'Scissor-over-Comb & Micro Fade',
      steps: [
        'Point-cut crown architecture for natural movement and texture',
        '0.2mm micro-gradient blending around temples and nape',
        'Weight removal tailored so hair sits naturally without heavy wax',
      ],
    },
  },
  {
    id: 'slide-beard',
    indexLabel: '03 / 05',
    image: slideBeardImg,
    fa: {
      chapter: 'فصل ۰۳ · آیین ریش و حوله داغ',
      title: 'زاویه‌سازی تخصصی ریش با حوله بخار و تیغ برنجی',
      subtitle: 'نرم‌سازی تارهای ریش با روغن‌های گیاهی پیش از خط‌اندازی',
      description:
        'آیین سه‌مرحله‌ای حوله داغ، کف صابون چوب صندل و خط‌اندازی دقیق با تیغ تک‌لبه استریل، التهاب پوست را به صفر می‌رساند.',
      duration: '۳۰ دقیقه',
      technique: 'Three-Towel Straight Razor Ritual',
      steps: [
        'کمپرس حوله بخار آغشته به عصاره اکالیپتوس برای باز شدن منافذ',
        'قرینه‌سازی خط گونه و خط گردن متناسب با برجستگی فک',
        'خنک‌سازی نهایی با حوله یخ و افترشیو بدون الکل',
      ],
    },
    en: {
      chapter: 'Chapter 03 · Straight Razor',
      title: 'Hot-Towel Beard Sculpting & Straight Razor Detail',
      subtitle: 'Eucalyptus steam prep followed by cold-stone finish',
      description:
        'A three-towel ritual using sandalwood lather and single-blade precision eliminates razor burn while framing jawline symmetry.',
      duration: '30 min',
      technique: 'Three-Towel Straight Razor Ritual',
      steps: [
        'Eucalyptus hot steam wrap to soften coarse facial hair',
        'Cheek and neckline geometry aligned to jaw angles',
        'Cold towel compression and alcohol-free botanical balm',
      ],
    },
  },
  {
    id: 'slide-facial',
    indexLabel: '04 / 05',
    image: slideFacialImg,
    fa: {
      chapter: 'فصل ۰۴ · مراقبت پوست و کف سر',
      title: 'تراپی گیاهی کف سر، اسکراب صورت و بخور پاکسازی',
      subtitle: 'فرمولاسیون طبیعی بدون سولفات و پارابن',
      description:
        'برای احیای ریشه مو و رفع خستگی پوست، از روغن رزماری، ماسک زغال فعال و ماساژ تخصصی نقاط فشاری سر استفاده می‌شود.',
      duration: '۳۵ دقیقه',
      technique: 'Botanical Scalp & Pore Detox',
      steps: [
        'لایه برداری ملایم پوست برای حذف آلودگی‌های شهری',
        'ماساژ گردش خون کف سر با سرم رزماری و نعناع فلفلی',
        'آبرسانی عمقی پوست با سرم هیالورونیک سبک',
      ],
    },
    en: {
      chapter: 'Chapter 04 · Botanical Care',
      title: 'Scalp Therapy, Charcoal Detox & Facial Hydration',
      subtitle: 'Sulfate-free botanical apothecary formulations',
      description:
        'Designed to reset stressed skin and stimulate scalp circulation using cold-pressed rosemary oil, activated charcoal, and pressure-point massage.',
      duration: '35 min',
      technique: 'Botanical Scalp & Pore Detox',
      steps: [
        'Gentle mineral exfoliation to clear urban buildup',
        'Rosemary and peppermint scalp circulation massage',
        'Lightweight hyaluronic barrier hydration finish',
      ],
    },
  },
  {
    id: 'slide-editorial',
    indexLabel: '05 / 05',
    monogram: 'KA · 05',
    fa: {
      chapter: 'فصل ۰۵ · پکیج داماد و رویدادها',
      title: 'آماده‌سازی کامل ویژه مراسم، عکاسی و مدیران',
      subtitle: 'طراحی استایل یک هفته پیش از مراسم + اصلاح نهایی روز رویداد',
      description:
        'برنامه‌ریزی دو جلسه‌ای برای اطمینان از نشستن طبیعی موها، اصلاح ریش بدون التهاب و گریم نامحسوس ضدبراقیت جلوی دوربین.',
      duration: '۹۰ دقیقه کامل',
      technique: 'Two-Stage Event Grooming',
      steps: [
        'جلسه اول (۵ روز قبل): فرم‌دهی پایه مو و آزمایش حالت‌دهی',
        'جلسه دوم (روز مراسم): فیشینگ دقیق، بخور پوست و گریم مات دوربین',
        'تضمین ماندگاری استایل تا ۱۲ ساعت بدون سنگینی مو',
      ],
    },
    en: {
      chapter: 'Chapter 05 · Editorial & Events',
      title: 'Private Event, Groom & Camera-Ready Preparation',
      subtitle: 'Two-visit calibration for effortless on-camera texture',
      description:
        'Scheduled in two focused sessions—structural cut five days prior and final razor detailing plus matte anti-shine skin prep on event morning.',
      duration: '90 min full ritual',
      technique: 'Two-Stage Event Grooming',
      steps: [
        'Visit 1 (5 days prior): Primary shape and silhouette testing',
        'Visit 2 (Event day): Clean neck taper, steam facial, matte finish',
        '12-hour hold engineered without stiff lacquer',
      ],
    },
  },
];

export const SERVICES_DATA: BarberService[] = [
  {
    id: 'srv-architectural-cut',
    category: 'hair',
    featured: true,
    priceFa: '۶۸۰,۰۰۰ تومان',
    priceEn: '$48',
    durationFa: '۴۵ دقیقه',
    durationEn: '45 min',
    fa: {
      title: 'اصلاح تخصصی معماری مو (قیچی و فید)',
      categoryLabel: 'اصلاح مو',
      description:
        'طراحی کامل مدل مو متناسب با آناتومی سر و فرم صورت با ترکیب قیچی ژاپنی و فید سایه‌روشن.',
      includes: ['مشاوره فرم چهره', 'شستشو با شامپو رزماری', 'سشوار و استایل مات'],
    },
    en: {
      title: 'Architectural Haircut & Taper Fade',
      categoryLabel: 'Haircuts',
      description:
        'Full custom scissor-and-clipper cut tailored to bone structure, growth direction, and daily styling routine.',
      includes: ['Face shape consult', 'Botanical wash', 'Matte blow-dry finish'],
    },
  },
  {
    id: 'srv-scissor-classic',
    category: 'hair',
    priceFa: '۷۴۰,۰۰۰ تومان',
    priceEn: '$54',
    durationFa: '۵۰ دقیقه',
    durationEn: '50 min',
    fa: {
      title: 'کوتاهی تمام‌قیچی کلاسیک (موهای متوسط و بلند)',
      categoryLabel: 'اصلاح مو',
      description:
        'حجم‌دهی لایه‌ای و فرم‌دهی طبیعی ویژه موهای کلاسیک، موج‌دار یا بلند بدون استفاده از ماشین.',
      includes: ['لایه‌بندی دقیق ساقه', 'تنظیم حجم پشت سر', 'سرم محافظ حرارت'],
    },
    en: {
      title: 'All-Scissor Classic & Medium Length Cut',
      categoryLabel: 'Haircuts',
      description:
        'Precision all-shear layering engineered for natural movement, textured waves, and long-lasting silhouette.',
      includes: ['Layered structure', 'Nape detailing', 'Botanical heat protectant'],
    },
  },
  {
    id: 'srv-hot-towel-beard',
    category: 'beard',
    featured: true,
    priceFa: '۴۲۰,۰۰۰ تومان',
    priceEn: '$32',
    durationFa: '۳۰ دقیقه',
    durationEn: '30 min',
    fa: {
      title: 'طراحی و اصلاح ریش با آیین حوله داغ',
      categoryLabel: 'ریش و حوله داغ',
      description:
        'حجم‌گیری ریش، قرینه‌سازی خط گونه و گردن با تیغ استریل، بخار اکالیپتوس و افترشیو خنک‌کننده.',
      includes: ['۲ مرحله حوله بخار', 'تیغ تک‌لبه استریل', 'روغن آبرسان ریش'],
    },
    en: {
      title: 'Hot-Towel Beard Sculpt & Razor Lineup',
      categoryLabel: 'Beard & Shave',
      description:
        'Precision beard graduation, cheek & neck symmetry with straight razor, eucalyptus steam, and soothing balm.',
      includes: ['Double steam towel', 'Fresh single-blade shave', 'Cedarwood beard oil'],
    },
  },
  {
    id: 'srv-straight-shave',
    category: 'beard',
    priceFa: '۴۶۰,۰۰۰ تومان',
    priceEn: '$35',
    durationFa: '۳۵ دقیقه',
    durationEn: '35 min',
    fa: {
      title: 'اصلاح کامل صورت شش‌تیغه کلاسیک',
      categoryLabel: 'ریش و حوله داغ',
      description:
        'اصلاح دو مرحله‌ای در جهت و خلاف رویش مو با صابون چوب صندل و کمپرس سرد برای نرمی کامل پوست.',
      includes: ['فوم صابون دست‌ساز', 'حوله سرد پایانی', 'بالم ضدالتهاب'],
    },
    en: {
      title: 'Traditional Two-Pass Straight Razor Shave',
      categoryLabel: 'Beard & Shave',
      description:
        'Smooth two-pass wet shave whipped with sandalwood lather and finished with icy towel pore closure.',
      includes: ['Artisan sandalwood lather', 'Cold towel press', 'Soothing aftershave'],
    },
  },
  {
    id: 'srv-scalp-detox',
    category: 'care',
    priceFa: '۵۵۰,۰۰۰ تومان',
    priceEn: '$40',
    durationFa: '۳۵ دقیقه',
    durationEn: '35 min',
    fa: {
      title: 'اسپادرمانی کف سر و پاکسازی زغال فعال',
      categoryLabel: 'مراقبت پوست و سر',
      description:
        'پاکسازی عمقی منافذ پوست صورت، اسکراب گیاهی و ماساژ ریلکسی کف سر با عصاره رزماری و نعناع.',
      includes: ['بخور پاکسازی منافذ', 'ماسک زغال فعال', 'ماساژ سر و گردن'],
    },
    en: {
      title: 'Botanical Scalp Reset & Charcoal Facial',
      categoryLabel: 'Scalp & Skin',
      description:
        'Deep pore steam detox, activated charcoal mask, and rosemary pressure-point scalp massage.',
      includes: ['Mineral steam cleanse', 'Charcoal detox mask', 'Neck & scalp massage'],
    },
  },
  {
    id: 'srv-signature-ritual',
    category: 'care',
    featured: true,
    priceFa: '۱,۳۸۰,۰۰۰ تومان',
    priceEn: '$95',
    durationFa: '۹۰ دقیقه',
    durationEn: '90 min',
    fa: {
      title: 'پکیج کامل امضای کیان (مو + ریش + فیشیال)',
      categoryLabel: 'پکیج کامل',
      description:
        'تجربه کامل آتلیه شامل اصلاح معماری مو، آیین حوله داغ ریش، اسکراب پوست و پذیرایی اسپرسو تخصصی.',
      includes: ['اصلاح تخصصی مو', 'ریش و حوله داغ', 'پاکسازی و آبرسانی پوست'],
    },
    en: {
      title: 'The Kian Full Atelier Ritual (Hair + Beard + Facial)',
      categoryLabel: 'Complete Ritual',
      description:
        'Our flagship 90-minute restoration: custom architectural haircut, three-towel razor work, and facial detox.',
      includes: ['Architectural haircut', 'Hot-towel beard sculpt', 'Hydrating facial'],
    },
  },
];

export const BARBERS_DATA: BarberProfile[] = [
  {
    id: 'elias',
    image: barberEliasImg,
    initials: 'EL',
    experienceYears: 11,
    fa: {
      name: 'الیاس راد',
      role: 'بنیان‌گذار و استادکار ارشد',
      specialty: 'طراحی کلاسیک و اصلاح ریش با تیغ',
      bio: 'با بیش از ۱۱ سال تجربه در طراحی فرم چهره، الیاس متخصص ترکیب خطوط کلاسیک اروپایی با فیدهای تمیز مدرن است.',
      hours: 'شنبه تا چهارشنبه · ۱۰:۰۰ تا ۲۱:۰۰',
      signature: 'Executive Taper & Three-Towel Razor',
    },
    en: {
      name: 'Elias Rad',
      role: 'Founder & Master Barber',
      specialty: 'Facial Architecture & Straight Razor',
      bio: 'With 11 years behind the chair, Elias blends European scissor tailoring with clean, low-maintenance modern tapers.',
      hours: 'Sat – Wed · 10:00 – 21:00',
      signature: 'Executive Taper & Three-Towel Razor',
    },
  },
  {
    id: 'arian',
    image: barberArianImg,
    initials: 'AR',
    experienceYears: 7,
    fa: {
      name: 'آرین شریفی',
      role: 'متخصص استایل مدرن و بافت‌دهی',
      specialty: 'فید سایه‌روشن و کوتاهی موهای فر',
      bio: 'تمرکز آرین روی حفظ بافت طبیعی موهای موج‌دار و فر و ایجاد فیدهای دقیق بدون مرز برای استایل سریع روزانه است.',
      hours: 'یکشنبه تا پنج‌شنبه · ۱۱:۰۰ تا ۲۲:۰۰',
      signature: 'Textured Crop & Micro Skin Fade',
    },
    en: {
      name: 'Arian Sharifi',
      role: 'Senior Texture & Fade Specialist',
      specialty: 'Skin Fades & Curly Hair Shaping',
      bio: 'Arian specializes in weight-balanced scissor work for wavy and curly hair paired with zero-line skin fades.',
      hours: 'Sun – Thu · 11:00 – 22:00',
      signature: 'Textured Crop & Micro Skin Fade',
    },
  },
  {
    id: 'soroush',
    initials: 'SR',
    experienceYears: 6,
    fa: {
      name: 'سروش کمالی',
      role: 'متخصص مراقبت پوست، کف سر و گریم',
      specialty: 'اسکراب درمانی و گریم ویژه مراسم',
      bio: 'سروش بخش مراقبت پوست و آماده‌سازی داماد را با تکیه بر محصولات گیاهی و تکنیک‌های گریم طبیعی مقابل دوربین هدایت می‌کند.',
      hours: 'دوشنبه تا جمعه · ۱۲:۰۰ تا ۲۲:۰۰',
      signature: 'Botanical Scalp Reset & Event Grooming',
    },
    en: {
      name: 'Soroush Kamali',
      role: 'Grooming & Skin Therapy Lead',
      specialty: 'Scalp Detox & Editorial Prep',
      bio: 'Soroush leads botanical facial resets, scalp circulation therapy, and camera-ready event preparation.',
      hours: 'Mon – Fri · 12:00 – 22:00',
      signature: 'Botanical Scalp Reset & Event Grooming',
    },
  },
];
