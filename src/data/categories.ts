export type CategoryId =
  | 'all'
  | 'porcelain'
  | 'crystal'
  | 'cookware'
  | 'tea_serving'
  | 'dowry_essentials';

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
    description: 'نمایش تمام ظروف آشپزخانه، چینی، بلور و ملزومات جهیزیه در ایلیا شاپ',
  },
  {
    id: 'porcelain',
    title: 'سرویس چینی و غذاخوری',
    shortTitle: 'چینی',
    description: 'سرویس‌های چینی استخوانی، بشقاب، دیس و کاسه‌های سرو مهمانی',
  },
  {
    id: 'crystal',
    title: 'ظروف بلور و کریستال',
    shortTitle: 'بلور',
    description: 'میوه‌خوری، شیرینی‌خوری، شکلات‌خوری و سرویس پارچ و لیوان',
  },
  {
    id: 'cookware',
    title: 'قابلمه و ظروف پخت',
    shortTitle: 'پخت‌وپز',
    description: 'سرویس قابلمه گرانیتی قالب‌دار، تابه و کتری و قوری لعابی',
  },
  {
    id: 'tea_serving',
    title: 'سرویس چای و پذیرایی',
    shortTitle: 'پذیرایی',
    description: 'ست فنجان و قوری، سرویس قاشق و چنگال و سینی پذیرایی',
  },
  {
    id: 'dowry_essentials',
    title: 'ملزومات جهیزیه و نظم‌دهی',
    shortTitle: 'جهیزیه',
    description: 'بانکه‌های شیشه‌ای، ست کفگیر و ملاقه و ابزار کاربردی آشپزخانه',
  },
];
