export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  city: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'radsport',
  persianName: 'راد اسپرت اصفهان',
  latinName: 'Rad Sport',
  city: 'اصفهان',
  domainTitle: 'فروش انواع کفش و کتونی اسپرت، ورزشی و روزمره',
  slogan: 'گام‌های مطمئن، استایل اسپرت',
  description:
    'پیش‌نمایش فروشگاه اینترنتی راد اسپرت اصفهان برای نمایش انواع کفش و کتونی اسپرت، مدل‌های رانینگ، ورزشی و استایل روزمره ویژه بانوان، آقایان، نوجوانان و ورزشکاران در اصفهان.',
  previewNotice:
    'پیش‌نمایش طراحی فروشگاه؛ مدل‌ها، قیمت‌ها، سایزها و موجودی برای نمایش قابلیت‌های سایت نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/365410091_805516357725228_1550787185123382894_n_87f2b0ac.jpg`,
  palette: {
    primary: '#1f5f65',
    primaryHover: '#17494e',
    primarySoft: 'rgba(31, 95, 101, 0.1)',
    secondary: '#7c6b51',
    background: '#f6f6f3',
    surface: '#ffffff',
    surfaceAlt: '#ecece7',
    text: '#172224',
    muted: '#5b686a',
    border: '#dfdfd9',
    dark: '#233639',
    darkElevated: '#2d4448',
  },
  searchKeywords: [
    'کتونی رانینگ',
    'نایک',
    'آدیداس',
    'کژوال سفید',
    'کفش بسکتبال',
    'مراقبت کتونی',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
