import type { CategoryId } from './categories';

import airZoomImg from '../assets/images/shoe_air_zoom_runner_1796638125167.jpg';
import boostKnitImg from '../assets/images/shoe_boost_knit_trainer_1796638125797.jpg';
import courtWhiteImg from '../assets/images/shoe_court_classic_leather_1796638126417.jpg';
import midBasketballImg from '../assets/images/shoe_mid_basketball_pro_1796638127089.jpg';
import trailRunnerImg from '../assets/images/shoe_trail_outdoor_runner_1796638128778.jpg';
import retroRunnerSvg from '../assets/images/product_retro_runner.svg';
import sliponKnitSvg from '../assets/images/product_slipon_knit.svg';
import futsalIndoorSvg from '../assets/images/product_futsal_indoor.svg';
import sportSocksSvg from '../assets/images/product_sport_socks_pack.svg';
import shoeCareSvg from '../assets/images/product_shoe_care_kit.svg';
import orthoticInsoleSvg from '../assets/images/product_orthotic_insole.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'nike-air-zoom-runner',
    title: 'کتونی رانینگ طرح نایک مدل Air Zoom Stride',
    englishModel: 'Nike Air Zoom Stride (Sample)',
    brandName: 'Nike Style',
    categoryId: 'running',
    categoryLabel: 'کتونی دویدن و تمرین',
    image: airZoomImg,
    gallery: [airZoomImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'کتونی رانینگ سبک با رویه مش تنفسی، زیره فوم جاذب ضربه و مناسب دویدن و پیاده‌روی روزمره.',
    fullDescription:
      'این مدل نمایشی با الهام از کتونی‌های دویدن نایک برای نمایش انتخاب رنگ و سایز کفش در فروشگاه راد اسپرت اصفهان طراحی شده است. رویه توری چندلایه جریان هوا را حفظ می‌کند و زیره منعطف برای گام‌های طولانی و تمرینات باشگاهی مناسب است. (اطلاعات، قیمت و موجودی نمونه پیش‌نمایش است.)',
    variants: [
      {
        id: 'az-teal-41',
        label: 'سبز کله‌غازی · سایز ۴۱',
        colorName: 'سبز کله‌غازی',
        colorHex: '#1f5f65',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'EU 41',
        price: 4850000,
        originalPrice: 5400000,
        stock: 7,
        image: airZoomImg,
      },
      {
        id: 'az-teal-42',
        label: 'سبز کله‌غازی · سایز ۴۲',
        colorName: 'سبز کله‌غازی',
        colorHex: '#1f5f65',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'EU 42',
        price: 4850000,
        originalPrice: 5400000,
        stock: 5,
        image: airZoomImg,
      },
      {
        id: 'az-charcoal-43',
        label: 'ذغالی تیره · سایز ۴۳',
        colorName: 'ذغالی تیره',
        colorHex: '#233639',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'EU 43',
        price: 4950000,
        stock: 0,
        image: airZoomImg,
      },
    ],
    specs: [
      { label: 'جنس رویه', value: 'مش مهندسی‌شده (Engineered Mesh) با تهویه بالا' },
      { label: 'زیره میانی', value: 'فوم سبک و ارتجاعی جاذب فشار پاشنه' },
      { label: 'زیره بیرونی', value: 'لاستیک مقاوم با شیارهای انعطاف‌پذیر ضدلغزش' },
      { label: 'کاربری پیشنهادی', value: 'دویدن، پیاده‌روی سریع و تمرینات باشگاه' },
      { label: 'فرم قالب', value: 'استاندارد (مناسب آقایان و بانوان — داده نمونه)' },
    ],
    faqs: [
      {
        question: 'فرم سایزبندی این مدل نمونه استاندارد است؟',
        answer: 'در داده‌های نمونه، قالب این کتونی استاندارد در نظر گرفته شده و برای پای پهن یک سایز بزرگ‌تر پیشنهاد می‌شود.',
      },
      {
        question: 'آیا برای پیاده‌روی طولانی و استفاده روزانه هم مناسب است؟',
        answer: 'بله، طراحی زیره سبک و رویه تنفسی آن برای استفاده روزمره و مسیرهای شهری نیز کاربردی است.',
      },
    ],
  },
  {
    id: 'adidas-boost-trainer',
    title: 'کتونی ورزشی طرح آدیداس مدل Ultra Knit Boost',
    englishModel: 'Adidas Ultra Knit (Sample)',
    brandName: 'Adidas Style',
    categoryId: 'running',
    categoryLabel: 'کتونی دویدن و تمرین',
    image: boostKnitImg,
    gallery: [boostKnitImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'کتونی بافت کشی با کفی نرم و رنگ‌بندی مشکی-بژ برای تمرین، باشگاه و استایل اسپرت.',
    fullDescription:
      'مدل نمونه Ultra Knit با رویه بافت یک‌تکه و بخش پاشنه تقویت‌شده، تعادل و راحتی را در حرکات روزمره و تمرینات هوازی فراهم می‌کند. ترکیب رنگ ذغالی و شامپاینی به‌راحتی با استایل‌های اسپرت و کژوال ست می‌شود. (اطلاعات و موجودی نمونه پیش‌نمایش است.)',
    variants: [
      {
        id: 'ub-black-40',
        label: 'مشکی شامپاینی · سایز ۴۰',
        colorName: 'مشکی شامپاینی',
        colorHex: '#222428',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'EU 40',
        price: 4390000,
        originalPrice: 4900000,
        stock: 9,
        image: boostKnitImg,
      },
      {
        id: 'ub-sand-42',
        label: 'خاکی روشن · سایز ۴۲',
        colorName: 'خاکی روشن',
        colorHex: '#b8aa93',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'EU 42',
        price: 4490000,
        stock: 4,
        image: boostKnitImg,
      },
    ],
    specs: [
      { label: 'جنس رویه', value: 'بافت کشبافت تنفسی بدون درز اضافی' },
      { label: 'کفی داخلی', value: 'فوم نرم با قابلیت گردش هوا' },
      { label: 'ساختار پاشنه', value: 'محافظ تاندون برای ثبات بیشتر در حرکت' },
      { label: 'وزن تقریبی نمونه', value: '۲۸۵ گرم (تک‌لنگه سایز ۴۱ — داده نمونه)' },
    ],
    faqs: [
      {
        question: 'نحوه تمیز کردن رویه بافتی چگونه است؟',
        answer: 'استفاده از فوم تمیزکننده ملایم و برس نرم بدون شست‌وشو با آب داغ یا ماشین لباسشویی توصیه می‌شود.',
      },
    ],
  },
  {
    id: 'court-classic-white',
    title: 'کتونی کژوال سفید طرح کلاسیک مدل Court Gum',
    englishModel: 'Classic Court Gum (Sample)',
    brandName: 'Nike Court Style',
    categoryId: 'lifestyle',
    categoryLabel: 'کتونی روزمره و کژوال',
    image: courtWhiteImg,
    gallery: [courtWhiteImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'کتونی مینیمال سفید با پاشنه جیر خاکی و زیره عسلی؛ انتخاب محبوب استایل روزمره و کژوال.',
    fullDescription:
      'طراحی ساده و همه‌پسند این کتونی سفید کژوال با جزئیات جیر رنگ خاکی و زیره گام عسلی، برای ست شدن با شلوار جین، کارگو و استایل روزمره خانم‌ها و آقایان در اصفهان بسیار پرطرفدار است. (اطلاعات و قیمت نمونه پیش‌نمایش است.)',
    variants: [
      {
        id: 'cc-white-38',
        label: 'سفید / خاکی · سایز ۳۸',
        colorName: 'سفید و خاکی',
        colorHex: '#e8e6e1',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'EU 38',
        price: 3650000,
        originalPrice: 4150000,
        stock: 11,
        image: courtWhiteImg,
      },
      {
        id: 'cc-white-41',
        label: 'سفید / خاکی · سایز ۴۱',
        colorName: 'سفید و خاکی',
        colorHex: '#e8e6e1',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'EU 41',
        price: 3650000,
        originalPrice: 4150000,
        stock: 6,
        image: courtWhiteImg,
      },
      {
        id: 'cc-stone-43',
        label: 'کرم سنگی · سایز ۴۳',
        colorName: 'کرم سنگی',
        colorHex: '#9c8e78',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'EU 43',
        price: 3790000,
        stock: 3,
        image: courtWhiteImg,
      },
    ],
    specs: [
      { label: 'جنس رویه', value: 'رویه چرمی صاف با قطعه پاشنه جیر' },
      { label: 'زیره', value: 'لاستیک گام عسلی یک‌تکه با دوخت دور' },
      { label: 'سبک طراحی', value: 'کلاسیک تنیس و استریت‌استایل روزمره' },
      { label: 'گروه مخاطب', value: 'یونیسکس (مناسب بانوان، آقایان و نوجوانان)' },
    ],
    faqs: [
      {
        question: 'آیا زیره عسلی تغییر رنگ می‌دهد؟',
        answer: 'لاستیک گام به‌طور طبیعی رنگ گرم عسلی دارد و لکه‌های سطحی آن با دستمال مرطوب به‌سادگی پاک می‌شود.',
      },
    ],
  },
  {
    id: 'radsport-mid-basketball',
    title: 'کتونی بسکتبال ساق‌متوسط مدل Apex Court Mid',
    englishModel: 'Apex Court Mid (Sample)',
    brandName: 'Jordan / Nike Style',
    categoryId: 'basketball',
    categoryLabel: 'بسکتبال و سالنی',
    image: midBasketballImg,
    gallery: [midBasketballImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'کفش ساق‌متوسط بسکتبال و استایل خیابانی با پشتیبانی مچ پا و زیره با چسبندگی بالا.',
    fullDescription:
      'مدل نمونه Apex Court Mid با یقه بالشتکی اطراف مچ، لایه‌های مقاوم مش و چرم مصنوعی و زیره شفاف چندجهته، برای زمین بسکتبال و طرفداران استایل اسپرت ساق‌دار طراحی شده است. (اطلاعات و موجودی نمونه پیش‌نمایش است.)',
    variants: [
      {
        id: 'bk-teal-42',
        label: 'سبز تیره / طلایی · سایز ۴۲',
        colorName: 'سبز تیره و طلایی',
        colorHex: '#2d4b50',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'EU 42',
        price: 5600000,
        originalPrice: 6200000,
        stock: 5,
        image: midBasketballImg,
      },
      {
        id: 'bk-black-44',
        label: 'مشکی مات · سایز ۴۴',
        colorName: 'مشکی مات',
        colorHex: '#181a1c',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'EU 44',
        price: 5600000,
        stock: 3,
        image: midBasketballImg,
      },
    ],
    specs: [
      { label: 'نوع ساق', value: 'ساق متوسط (Mid-Top) با فوم محافظ مچ' },
      { label: 'طرح زیره', value: 'الگوی تیغ‌ماهی چندجهته برای توقف‌های سریع' },
      { label: 'کاربری', value: 'بسکتبال و استایل اسپرت خیابانی' },
    ],
    faqs: [
      {
        question: 'آیا برای استفاده در سالن و زمین روباز مناسب است؟',
        answer: 'در طراحی نمونه، زیره لاستیکی مقاوم برای هر دو سطح سالن و آسفالت شهری در نظر گرفته شده است.',
      },
    ],
  },
  {
    id: 'trail-outdoor-grip',
    title: 'کتونی تریل و طبیعت‌گردی مدل Terra Grip',
    englishModel: 'Terra Trail Grip (Sample)',
    brandName: 'Adidas Terrex Style',
    categoryId: 'basketball',
    categoryLabel: 'بسکتبال و سالنی',
    image: trailRunnerImg,
    gallery: [trailRunnerImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'کتونی مقاوم با آج عمیق زیره و محافظ پنجه برای پیاده‌روی در مسیرهای ناهموار و طبیعت‌گردی.',
    fullDescription:
      'Terra Grip با ترکیب رویه مش فشرده، لایه‌های تقویتی اطراف پنجه و زیره عاج‌دار، گزینه‌ای مطمئن برای پیاده‌روی کوهپایه‌ای، سفر و مسیرهای سنگلاخی اطراف اصفهان است. (اطلاعات و موجودی نمونه پیش‌نمایش است.)',
    variants: [
      {
        id: 'tr-olive-42',
        label: 'زیتونی ذغالی · سایز ۴۲',
        colorName: 'زیتونی ذغالی',
        colorHex: '#3f4a45',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'EU 42',
        price: 5150000,
        originalPrice: 5750000,
        stock: 6,
        image: trailRunnerImg,
      },
      {
        id: 'tr-sand-43',
        label: 'خاکی و مشکی · سایز ۴۳',
        colorName: 'خاکی و مشکی',
        colorHex: '#7c6b51',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'EU 43',
        price: 5150000,
        stock: 4,
        image: trailRunnerImg,
      },
    ],
    specs: [
      { label: 'زیره بیرونی', value: 'لاستیک آج‌دار عمیق مناسب سطوح خیس و خاکی' },
      { label: 'محافظ پنجه', value: 'لایه مقاوم در برابر سایش و ضربه سنگ' },
      { label: 'رویه', value: 'مش متراکم با بندهای قفل‌شونده' },
    ],
    faqs: [
      {
        question: 'آیا برای استفاده روزمره در روزهای بارانی مناسب است؟',
        answer: 'بله، آج عمیق زیره این مدل نمونه اصطکاک خوبی روی سنگفرش و مسیرهای مرطوب ایجاد می‌کند.',
      },
    ],
  },
  {
    id: 'retro-suede-runner',
    title: 'کتونی رترو روزمره جیر و مش مدل Heritage 88',
    englishModel: 'Heritage 88 Suede (Sample)',
    brandName: 'New Balance Style',
    categoryId: 'lifestyle',
    categoryLabel: 'کتونی روزمره و کژوال',
    image: retroRunnerSvg,
    gallery: [retroRunnerSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'کتونی استایل کلاسیک دهه ۸۰ با ترکیب جیر و پارچه مش، سبک و راحت برای استفاده تمام‌روز.',
    fullDescription:
      'مدل نمونه Heritage 88 حس کلاسیک کتونی‌های رترو را با زیره دو لایه نرم ترکیب کرده است تا در دانشگاه، محل کار و پیاده‌روی‌های روزمره کمترین خستگی را به پا منتقل کند.',
    variants: [
      {
        id: 'hr-teal-39',
        label: 'سبز تیره / کرم · سایز ۳۹',
        colorName: 'سبز تیره و کرم',
        colorHex: '#233639',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'EU 39',
        price: 3950000,
        originalPrice: 4350000,
        stock: 8,
        image: retroRunnerSvg,
      },
      {
        id: 'hr-beige-41',
        label: 'بژ / ذغالی · سایز ۴۱',
        colorName: 'بژ و ذغالی',
        colorHex: '#b8aa93',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'EU 41',
        price: 3950000,
        stock: 5,
        image: retroRunnerSvg,
      },
    ],
    specs: [
      { label: 'متریال رویه', value: 'ترکیب جیر مصنوعی لطیف و مش تنفسی' },
      { label: 'زیره میانی', value: 'فوم EVA سبک با پاشنه عریض برای تعادل' },
      { label: 'استایل', value: 'رترو رانر کژوال مناسب بانوان و آقایان' },
    ],
    faqs: [
      {
        question: 'قسمت جیر کفش را چطور تمیز نگه داریم؟',
        answer: 'برای بخش‌های جیر، از برس خشک و پاک‌کن مخصوص جیر استفاده کنید تا پرز و رنگ آن حفظ شود.',
      },
    ],
  },
  {
    id: 'women-knit-slipon',
    title: 'کتونی زنانه کشبافت سبک مدل Breeze Cloud',
    englishModel: 'Breeze Cloud Women (Sample)',
    brandName: 'Adidas / Nike Women Style',
    categoryId: 'women',
    categoryLabel: 'مدل‌های زنانه و ترند',
    image: sliponKnitSvg,
    gallery: [sliponKnitSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'کتونی زنانه فوق‌سبک بدون بند اضافی با پوشیدن سریع، مناسب باشگاه، دانشگاه و پیاده‌روی.',
    fullDescription:
      'Breeze Cloud مخصوص بانوان و نوجوانان با قالب ظریف و رویه کشبافت نرم طراحی شده است؛ به‌راحتی پوشیده می‌شود و در تمام طول روز حس سبکی دارد. (داده نمونه پیش‌نمایش)',
    variants: [
      {
        id: 'wm-teal-37',
        label: 'سبز پترولی · سایز ۳۷',
        colorName: 'سبز پترولی',
        colorHex: '#2d4448',
        optionGroupLabel: 'سایز زنانه',
        optionValue: 'EU 37',
        price: 3250000,
        originalPrice: 3690000,
        stock: 10,
        image: sliponKnitSvg,
      },
      {
        id: 'wm-sand-38',
        label: 'کرم شامپاینی · سایز ۳۸',
        colorName: 'کرم شامپاینی',
        colorHex: '#c7bca9',
        optionGroupLabel: 'سایز زنانه',
        optionValue: 'EU 38',
        price: 3250000,
        originalPrice: 3690000,
        stock: 7,
        image: sliponKnitSvg,
      },
      {
        id: 'wm-teal-39',
        label: 'سبز پترولی · سایز ۳۹',
        colorName: 'سبز پترولی',
        colorHex: '#2d4448',
        optionGroupLabel: 'سایز زنانه',
        optionValue: 'EU 39',
        price: 3250000,
        stock: 6,
        image: sliponKnitSvg,
      },
    ],
    specs: [
      { label: 'جنس رویه', value: 'بافت کشسان تنفسی با دهانه جواربی' },
      { label: 'نوع بسته شدن', value: 'اسلیپ‌آن (پوشیدن آسان بدون گره)' },
      { label: 'زیره', value: 'فوم نرم یک‌تکه با انعطاف بالا' },
    ],
    faqs: [
      {
        question: 'آیا این مدل برای ورزش‌های سالنی و پیلاتس هم مناسب است؟',
        answer: 'بله، وزن کم و انعطاف بالای زیره آن را برای پیاده‌روی و تمرینات سبک باشگاه مناسب کرده است.',
      },
    ],
  },
  {
    id: 'futsal-indoor-gum',
    title: 'کفش سالنی و فوتسال زیره‌گام مدل Sala Pro',
    englishModel: 'Sala Indoor Pro (Sample)',
    brandName: 'Adidas / Puma Indoor Style',
    categoryId: 'basketball',
    categoryLabel: 'بسکتبال و سالنی',
    image: futsalIndoorSvg,
    gallery: [futsalIndoorSvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'کفش تخصصی سالن با زیره لاستیکی عسلی بدون ردگذاری و رویه تقویت‌شده در ناحیه پنجه.',
    fullDescription:
      'Sala Pro برای ورزشکاران سالنی و فوتسال با زیره مسطح چسبنده (Non-Marking Gum Sole) و دوخت مقاوم در قسمت پنجه جهت کنترل بهتر توپ طراحی شده است.',
    variants: [
      {
        id: 'fs-white-41',
        label: 'سفید / سبز تیره · سایز ۴۱',
        colorName: 'سفید و سبز تیره',
        colorHex: '#1f5f65',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'EU 41',
        price: 3850000,
        stock: 9,
        image: futsalIndoorSvg,
      },
      {
        id: 'fs-white-42',
        label: 'سفید / سبز تیره · سایز ۴۲',
        colorName: 'سفید و سبز تیره',
        colorHex: '#1f5f65',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'EU 42',
        price: 3850000,
        stock: 6,
        image: futsalIndoorSvg,
      },
    ],
    specs: [
      { label: 'نوع زیره', value: 'لاستیک گام سالنی بدون خط انداختن روی کفپوش' },
      { label: 'تقویت پنجه', value: 'لایه محافظ ضربه و سایش در نوک کفش' },
      { label: 'کاربری', value: 'فوتسال، والیبال و تمرینات سالنی' },
    ],
    faqs: [
      {
        question: 'آیا زیره این کفش روی کفپوش سالن سر می‌خورد؟',
        answer: 'خیر، زیره لاستیکی عسلی با طرح چسبنده مخصوص کفپوش‌های ورزشی طراحی شده است.',
      },
    ],
  },
  {
    id: 'women-court-pastel',
    title: 'کتونی زنانه ترند لژدار مدل Elevate Sand',
    englishModel: 'Elevate Platform Women (Sample)',
    brandName: 'Nike / Puma Platform Style',
    categoryId: 'women',
    categoryLabel: 'مدل‌های زنانه و ترند',
    image: courtWhiteImg,
    gallery: [courtWhiteImg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'کتونی لژدار سفید با تریم خاکی و استایل مدرن؛ پرطرفدار برای ست‌های اسپرت و کژوال بانوان.',
    fullDescription:
      'مدل نمونه Elevate Sand با زیره کمی بلندتر و طراحی تمیز، قد و فرم پا را خوش‌حالت‌تر نشان می‌دهد و با مانتو اسپرت، هودی و شلوارهای آزاد هماهنگی کاملی دارد.',
    variants: [
      {
        id: 'el-white-37',
        label: 'سفید خاکی · سایز ۳۷',
        colorName: 'سفید خاکی',
        colorHex: '#e6e3dc',
        optionGroupLabel: 'سایز زنانه',
        optionValue: 'EU 37',
        price: 3980000,
        originalPrice: 4400000,
        stock: 7,
        image: courtWhiteImg,
      },
      {
        id: 'el-white-39',
        label: 'سفید خاکی · سایز ۳۹',
        colorName: 'سفید خاکی',
        colorHex: '#e6e3dc',
        optionGroupLabel: 'سایز زنانه',
        optionValue: 'EU 39',
        price: 3980000,
        stock: 5,
        image: courtWhiteImg,
      },
    ],
    specs: [
      { label: 'ارتفاع پاشنه نمونه', value: 'حدود ۴ سانتی‌متر یکنواخت' },
      { label: 'رویه', value: 'چرم مصنوعی قابل دستمال‌کشی با تهویه جانبی' },
      { label: 'مخاطب', value: 'بانوان و نوجوانان علاقه‌مند به استایل ترند' },
    ],
    faqs: [],
  },
  {
    id: 'sport-crew-socks-3pack',
    title: 'پک ۳ جفتی جوراب ورزشی ساق‌متوسط تنفسی راد اسپرت',
    englishModel: 'Rad Sport Crew Socks 3-Pack',
    brandName: 'Rad Sport',
    categoryId: 'accessories',
    categoryLabel: 'مراقبت و اکسسوری کفش',
    image: sportSocksSvg,
    gallery: [sportSocksSvg],
    hasVariants: false,
    shortDescription:
      'سه جفت جوراب نخی ورزشی با بافت متراکم کف پا و کش لطیف ساق برای جلوگیری از تاول.',
    fullDescription:
      'جوراب‌های ورزشی استاندارد با الیاف نخ‌پنبه شانه‌شده و بخش توری روی پا، رطوبت را داخل کتونی کنترل کرده و از سایش پاشنه جلوگیری می‌کنند. (اقلام نمونه پیش‌نمایش)',
    variants: [
      {
        id: 'socks-pack-std',
        label: 'پک ۳ رنگ (سفید، سبز تیره، ذغالی)',
        colorName: 'سه‌رنگ اسپرت',
        colorHex: '#233639',
        optionGroupLabel: 'سایز فری',
        optionValue: 'EU 38 – 44',
        price: 420000,
        originalPrice: 490000,
        stock: 25,
        image: sportSocksSvg,
      },
    ],
    specs: [
      { label: 'تعداد در بسته', value: '۳ جفت جوراب ساق‌متوسط (Crew)' },
      { label: 'ترکیب الیاف نمونه', value: '۸۰٪ نخ‌پنبه، ۱۷٪ پلی‌آمید، ۳٪ الاستین' },
      { label: 'ویژگی', value: 'کف حوله‌ای نرم و بخش تنفسی روی پا' },
    ],
    faqs: [
      {
        question: 'آیا برای کتونی‌های ساق‌دار بسکتبال هم اندازه مناسبی دارد؟',
        answer: 'بله، ساق متوسط این جوراب بالاتر از لبه کتونی‌های Mid-Top قرار می‌گیرد.',
      },
    ],
  },
  {
    id: 'sneaker-care-kit',
    title: 'کیت تمیزکننده فوم و برس نرم مراقبت از کتونی',
    englishModel: 'Sneaker Foam Care Kit (Sample)',
    brandName: 'Rad Sport Care',
    categoryId: 'accessories',
    categoryLabel: 'مراقبت و اکسسوری کفش',
    image: shoeCareSvg,
    gallery: [shoeCareSvg],
    hasVariants: false,
    shortDescription:
      'محلول فوم تمیزکننده ملایم به همراه برس موی نرم؛ ایمن برای چرم، مش، جیر و زیره سفید.',
    fullDescription:
      'با کیت مراقبت کفش، لکه‌های سطحی و گردوغبار را بدون آسیب به رنگ و بافت رویه و بدون نیاز به شست‌وشوی کامل در ماشین لباسشویی پاک کنید.',
    variants: [
      {
        id: 'care-kit-150ml',
        label: 'محلول ۱۵۰ میلی‌لیتر + برس نرم',
        colorName: 'ست کامل',
        colorHex: '#8c7a5b',
        optionGroupLabel: 'محتویات',
        optionValue: '150ml Cleaner + Soft Brush',
        price: 580000,
        stock: 18,
        image: shoeCareSvg,
      },
    ],
    specs: [
      { label: 'حجم محلول', value: '۱۵۰ میلی‌لیتر' },
      { label: 'کاربرد', value: 'مناسب کتونی‌های سفید، مش، چرم و جیر' },
      { label: 'اقلام بسته', value: 'بطری فوم تمیزکننده + برس چوبی موی نرم' },
    ],
    faqs: [],
  },
  {
    id: 'ergo-sport-insole',
    title: 'کفی ورزشی طبی جاذب ضربه دو لایه راد اسپرت',
    englishModel: 'Ergo Shock-Absorb Insole',
    brandName: 'Rad Sport Care',
    categoryId: 'accessories',
    categoryLabel: 'مراقبت و اکسسوری کفش',
    image: orthoticInsoleSvg,
    gallery: [orthoticInsoleSvg],
    hasVariants: true,
    shortDescription:
      'کفی ارگونومیک با پشتیبانی قوس پا و پد ضربه‌گیر پاشنه، قابل برش برای انواع سایزها.',
    fullDescription:
      'جایگزین کردن کفی فرسوده کتونی با یک کفی طبی استاندارد، فشار روی پاشنه و کمر را در ایستادن‌های طولانی، پیاده‌روی و ورزش به‌شکل محسوسی کاهش می‌دهد.',
    variants: [
      {
        id: 'insole-m',
        label: 'سایز متوسط (۳۶ تا ۴۰ قابل برش)',
        colorName: 'سبز تیره و کرم',
        colorHex: '#1f5f65',
        optionGroupLabel: 'بازه سایز',
        optionValue: 'EU 36 – 40',
        price: 490000,
        stock: 14,
        image: orthoticInsoleSvg,
      },
      {
        id: 'insole-l',
        label: 'سایز بزرگ (۴۱ تا ۴۵ قابل برش)',
        colorName: 'سبز تیره و کرم',
        colorHex: '#1f5f65',
        optionGroupLabel: 'بازه سایز',
        optionValue: 'EU 41 – 45',
        price: 490000,
        stock: 12,
        image: orthoticInsoleSvg,
      },
    ],
    specs: [
      { label: 'متریال', value: 'فوم حافظه‌دار و لایه بالشتکی زیر پاشنه' },
      { label: 'قابلیت تنظیم', value: 'خطوط راهنمای برش بر اساس سایز دقیق کفش' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
