import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'footprints'
  | 'flame'
  | 'sparkles'
  | 'trophy'
  | 'heart'
  | 'mountain'
  | 'award'
  | 'shield';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-nike-run',
    title: 'رانینگ نایک',
    icon: 'footprints',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'سری رانینگ Air Zoom با رویه تنفسی',
        caption: 'انتخابی سبک برای دویدن، باشگاه و مسیرهای روزانه در اصفهان با فوم جاذب ضربه.',
        accentLabel: 'رانینگ و تمرین',
        targetProductId: 'nike-air-zoom-runner',
        gradientClass: 'from-[#182628] via-[#233639] to-[#1f5f65]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب رنگ و سایز دقیق EU',
        caption: 'مشاهده وضعیت موجودی هر سایز و افزودن مستقیم به سبد خرید در صفحه محصول.',
        accentLabel: 'سایز و تنوع',
        targetProductId: 'nike-air-zoom-runner',
        gradientClass: 'from-[#233639] via-[#1f5f65] to-[#2d4448]',
      },
    ],
  },
  {
    id: 'story-adidas-boost',
    title: 'آدیداس بوست',
    icon: 'flame',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'راحتی رویه کشبافت Ultra Knit',
        caption: 'بافت نرم، پاشنه مستحکم و ترکیب رنگ مشکی-شامپاینی هماهنگ با استایل اسپرت.',
        accentLabel: 'پیشنهاد ویژه',
        targetProductId: 'adidas-boost-trainer',
        gradientClass: 'from-[#232528] via-[#233639] to-[#4a4236]',
      },
    ],
  },
  {
    id: 'story-casual-white',
    title: 'کژوال سفید',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-3-1',
        headline: 'کتونی سفید کلاسیک با زیره عسلی',
        caption: 'مدل Court Gum با جزئیات جیر خاکی؛ گزینه‌ای تمیز و محبوب برای ست‌های روزمره.',
        accentLabel: 'استایل روزمره',
        targetProductId: 'court-classic-white',
        gradientClass: 'from-[#2d4448] via-[#233639] to-[#594d3c]',
      },
    ],
  },
  {
    id: 'story-basketball',
    title: 'بسکتبال',
    icon: 'trophy',
    slides: [
      {
        id: 'st-4-1',
        headline: 'ساق‌متوسط Apex Court برای زمین و خیابان',
        caption: 'پشتیبانی مطمئن مچ پا و الگوی زیره ضدلغزش با ترکیب رنگ سبز تیره و طلایی.',
        accentLabel: 'بسکتبال و خیابانی',
        targetProductId: 'radsport-mid-basketball',
        gradientClass: 'from-[#182527] via-[#1f5f65] to-[#233639]',
      },
    ],
  },
  {
    id: 'story-women',
    title: 'بانوان و ترند',
    icon: 'heart',
    badge: 'جدید',
    slides: [
      {
        id: 'st-5-1',
        headline: 'کتونی‌های سبک و ترند بانوان',
        caption: 'از مدل‌های اسلیپ‌آن کشبافت Breeze Cloud تا کتونی‌های لژدار روزمره.',
        accentLabel: 'کالکشن بانوان',
        targetProductId: 'women-knit-slipon',
        gradientClass: 'from-[#233639] via-[#384d50] to-[#635643]',
      },
    ],
  },
  {
    id: 'story-trail',
    title: 'تریل و سفر',
    icon: 'mountain',
    slides: [
      {
        id: 'st-6-1',
        headline: 'آماده مسیرهای خاکی با Terra Grip',
        caption: 'زیره عاج‌دار مقاوم و محافظ پنجه برای پیاده‌روی در طبیعت و کوهپایه.',
        accentLabel: 'تریل و طبیعت‌گردی',
        targetProductId: 'trail-outdoor-grip',
        gradientClass: 'from-[#222d2a] via-[#233639] to-[#4a4337]',
      },
    ],
  },
  {
    id: 'story-futsal',
    title: 'فوتسال سالنی',
    icon: 'award',
    slides: [
      {
        id: 'st-7-1',
        headline: 'کفش سالنی Sala Pro با زیره گام',
        caption: 'چسبندگی عالی روی کفپوش سالن بدون ردگذاری همراه با پنجه تقویت‌شده.',
        accentLabel: 'تجهیزات سالنی',
        targetProductId: 'futsal-indoor-gum',
        gradientClass: 'from-[#1b2c2f] via-[#233639] to-[#1f5f65]',
      },
    ],
  },
  {
    id: 'story-care',
    title: 'مراقبت کتونی',
    icon: 'shield',
    slides: [
      {
        id: 'st-8-1',
        headline: 'تمیزی و دوام بیشتر با کیت مراقبت',
        caption: 'فوم تمیزکننده ملایم و برس نرم مناسب انواع رویه مش، چرم و جیر.',
        accentLabel: 'اکسسوری و نگهداری',
        targetProductId: 'sneaker-care-kit',
        gradientClass: 'from-[#2c2720] via-[#3d362c] to-[#233639]',
      },
    ],
  },
];
