import type { CategoryId } from './categories';

import heroSneakersImg from '../assets/images/hero_radsport_sneakers_1796638125345.jpg';
import airZoomImg from '../assets/images/shoe_air_zoom_runner_1796638125167.jpg';
import boostKnitImg from '../assets/images/shoe_boost_knit_trainer_1796638125797.jpg';
import courtWhiteImg from '../assets/images/shoe_court_classic_leather_1796638126417.jpg';
import midBasketballImg from '../assets/images/shoe_mid_basketball_pro_1796638127089.jpg';
import trailRunnerImg from '../assets/images/shoe_trail_outdoor_runner_1796638128778.jpg';
import shoeCareSvg from '../assets/images/product_shoe_care_kit.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-flagship',
    eyebrow: 'کلکسیون جدید راد اسپرت اصفهان',
    title: 'کتونی‌های اسپرت، ورزشی و استایل روزمره',
    subtitle: 'جدیدترین مدل‌های رانینگ و کژوال با تمرکز بر طراحی نایک و آدیداس — گام‌های مطمئن، استایل اسپرت',
    ctaLabel: 'مشاهده مدل Air Zoom',
    targetProductId: 'nike-air-zoom-runner',
    image: heroSneakersImg,
    gradientBg: 'from-[#182628] via-[#233639] to-[#2d4448]',
  },
  {
    id: 'slide-lifestyle',
    eyebrow: 'محبوب استایل‌های کژوال و شهری',
    title: 'سادگی ماندگار با کتونی‌های کلاسیک سفید',
    subtitle: 'از دانشگاه و پیاده‌روی روزانه در اصفهان تا استایل‌های اسپرت آخر هفته؛ سبک، خوش‌فرم و همه‌پسند',
    ctaLabel: 'مشاهده کتونی‌های کژوال',
    targetCategory: 'lifestyle',
    image: courtWhiteImg,
    gradientBg: 'from-[#1e2f32] via-[#233639] to-[#4a4236]',
  },
  {
    id: 'slide-performance',
    eyebrow: 'انتخاب ورزشکاران و تمرینات باشگاهی',
    title: 'عملکرد و ثبات در دویدن، بسکتبال و سالن',
    subtitle: 'زیره‌های جاذب ضربه، رویه‌های تنفسی و پشتیبانی کامل از قوس و مچ پا در هر تمرین',
    ctaLabel: 'بررسی کفش‌های ورزشی',
    targetProductId: 'radsport-mid-basketball',
    image: midBasketballImg,
    gradientBg: 'from-[#172528] via-[#1f5f65] to-[#233639]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-running',
    tag: 'رانینگ و باشگاه',
    title: 'کتونی‌های دویدن و تمرین',
    subtitle: 'سبک، تنفسی و جاذب ضربه',
    categoryId: 'running',
    image: airZoomImg,
    surfaceGradient: 'from-[#1b2b2e] via-[#233639] to-[#1f5f65]',
  },
  {
    id: 'quad-lifestyle',
    tag: 'استایل روزمره',
    title: 'کتونی‌های کژوال و ترند',
    subtitle: 'هماهنگ با هر تیپ اسپرت',
    categoryId: 'lifestyle',
    image: courtWhiteImg,
    surfaceGradient: 'from-[#233639] via-[#2d4448] to-[#594d3c]',
  },
  {
    id: 'quad-basketball',
    tag: 'زمین و سالن',
    title: 'بسکتبال، تریل و فوتسال',
    subtitle: 'چسبندگی و کنترل بالا',
    categoryId: 'basketball',
    image: midBasketballImg,
    surfaceGradient: 'from-[#182527] via-[#233639] to-[#2f4f53]',
  },
  {
    id: 'quad-care',
    tag: 'تکمیل‌کننده خرید',
    title: 'مراقبت، جوراب و کفی',
    subtitle: 'حفظ دوام و تمیزی کتونی',
    categoryId: 'accessories',
    image: shoeCareSvg,
    surfaceGradient: 'from-[#28241e] via-[#3d362c] to-[#233639]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'b-nike', name: 'Nike', subtitle: 'مدل‌های رانینگ و ایر زوم' },
  { id: 'b-adidas', name: 'Adidas', subtitle: 'سری بوست، تمرین و سالنی' },
  { id: 'b-jordan', name: 'Jordan', subtitle: 'کتونی‌های ساق‌دار بسکتبال' },
  { id: 'b-newbalance', name: 'New Balance', subtitle: 'رانینگ و استایل رترو' },
  { id: 'b-puma', name: 'Puma', subtitle: 'کژوال، ورزشی و فوتسال' },
  { id: 'b-asics', name: 'ASICS', subtitle: 'دویدن حرفه‌ای و ثبات پا' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'b-reebok', name: 'Reebok', subtitle: 'کلاسیک چرم و تمرین' },
  { id: 'b-converse', name: 'Converse', subtitle: 'کتونی پارچه‌ای روزمره' },
  { id: 'b-vans', name: 'Vans', subtitle: 'استریت‌استایل و اسکیت' },
  { id: 'b-skechers', name: 'Skechers', subtitle: 'پیاده‌روی فوق‌سبک' },
  { id: 'b-salomon', name: 'Salomon', subtitle: 'تریل رانینگ و طبیعت‌گردی' },
  { id: 'b-underarmour', name: 'Under Armour', subtitle: 'کفش باشگاه و تمرین' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-running',
    title: 'مدل‌های ترند رانینگ و نایک',
    subtitle: 'راحتی برای دویدن، باشگاه و پیاده‌روی روزانه',
    categoryId: 'running',
    image: boostKnitImg,
  },
  {
    id: 'spot-women',
    title: 'استایل زنانه، کژوال و ترند',
    subtitle: 'کتونی‌های سبک، لژدار و خوش‌فرم برای هر سلیقه',
    categoryId: 'women',
    image: trailRunnerImg,
  },
];
