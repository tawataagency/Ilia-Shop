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
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'ilia_shop',
  persianName: 'ایلیا شاپ',
  latinName: 'Ilia Shop',
  domainTitle: 'ظروف آشپزخانه، چینی و بلور و ملزومات جهیزیه',
  slogan: 'ظرافت در پذیرایی، آسایش در آشپزخانه',
  description:
    'پیش‌نمایش فروشگاه اینترنتی ایلیا شاپ برای عرضه انواع ظروف آشپزخانه، سرویس‌های چینی و بلور، ظروف پذیرایی و ملزومات جهیزیه با تمرکز بر زیبایی، تنوع و کارایی در چیدمان منزل.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها و شرایط خرید نمونه و نمایشی هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/264480637_884918778801554_3304081890901024758_n_44c7902a.jpg`,
  palette: {
    primary: '#c84c27',
    primaryHover: '#ad3d1c',
    primarySoft: 'rgba(200, 76, 39, 0.11)',
    secondary: '#3e7f7b',
    background: '#fdfbf2',
    surface: '#ffffff',
    surfaceAlt: '#f7f0d6',
    text: '#2e141c',
    muted: '#6d545b',
    border: '#e8dfc5',
    dark: '#5e0b22',
    darkElevated: '#470819',
  },
  searchKeywords: [
    'سرویس چینی غذاخوری',
    'ظروف بلور و کریستال',
    'سرویس قابلمه گرانیتی',
    'سرویس چای‌خوری',
    'بانکه و نظم‌دهنده',
    'ملزومات جهیزیه',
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
