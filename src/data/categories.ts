export type CategoryId =
  | 'all'
  | 'running'
  | 'lifestyle'
  | 'basketball'
  | 'women'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام مدل‌های کفش، کتونی اسپرت و لوازم نگهداری در فروشگاه راد اسپرت اصفهان',
  },
  {
    id: 'running',
    title: 'کتونی دویدن و تمرین',
    shortTitle: 'رانینگ',
    description: 'مدل‌های سبک با رویه مش تنفسی و زیره جاذب ضربه برای پیاده‌روی، باشگاه و دویدن',
  },
  {
    id: 'lifestyle',
    title: 'کتونی روزمره و کژوال',
    shortTitle: 'کژوال',
    description: 'کتونی‌های ترند روزمره، چرمی، رترو و سبک‌های استریت‌استایل برای استفاده روزانه',
  },
  {
    id: 'basketball',
    title: 'بسکتبال و سالنی',
    shortTitle: 'بسکتبال و سالنی',
    description: 'کفش‌های ساق‌متوسط بسکتبال، تریل و فوتسال سالنی با چسبندگی بالا',
  },
  {
    id: 'women',
    title: 'مدل‌های زنانه و ترند',
    shortTitle: 'زنانه',
    description: 'کتونی‌های خوش‌فرم، سبک و رنگ‌بندی محبوب برای استایل اسپرت بانوان و نوجوانان',
  },
  {
    id: 'accessories',
    title: 'مراقبت و اکسسوری کفش',
    shortTitle: 'مراقبت کفش',
    description: 'اسپری تمیزکننده، جوراب ورزشی تنفسی و کفی طبی جاذب ضربه',
  },
];
