import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'dinnerware'
  | 'crystal'
  | 'cookware'
  | 'tea'
  | 'carafe'
  | 'cutlery'
  | 'jars'
  | 'dowry';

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
    id: 'story-porcelain',
    title: 'سرویس چینی',
    icon: 'dinnerware',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-1-1',
        headline: 'سرویس غذاخوری رویال حاشیه زرشکی',
        caption: 'چینی استخوانی با لعاب درخشان و نوار طلایی برای میزهای رسمی و جهیزیه عروس.',
        accentLabel: 'چیدمان مهمانی',
        targetProductId: 'ilia-porcelain-royal',
        gradientClass: 'from-[#5e0b22] via-[#7c1833] to-[#470819]',
      },
      {
        id: 'st-1-2',
        headline: 'در دو نسخه ۶ نفره و ۱۲ نفره',
        caption: 'انتخاب آسان تعداد پارچه و رنگ حاشیه با نمایش موجودی نمونه در صفحه کالا.',
        accentLabel: 'انتخاب تنوع',
        targetProductId: 'ilia-porcelain-royal',
        gradientClass: 'from-[#470819] via-[#5e0b22] to-[#340612]',
      },
    ],
  },
  {
    id: 'story-crystal',
    title: 'پذیرایی کریستال',
    icon: 'crystal',
    badge: 'جدید',
    slides: [
      {
        id: 'st-2-1',
        headline: 'ست ۳ تکه کریستال تراش‌دار',
        caption: 'میوه‌خوری، شیرینی‌خوری پایه‌دار و شکلات‌خوری با بازتاب نور خیره‌کننده روی میز.',
        accentLabel: 'ویترین پذیرایی',
        targetProductId: 'ilia-crystal-serving',
        gradientClass: 'from-[#285350] via-[#3e7f7b] to-[#1e3f3d]',
      },
    ],
  },
  {
    id: 'story-cookware',
    title: 'سرویس قابلمه',
    icon: 'cookware',
    slides: [
      {
        id: 'st-3-1',
        headline: 'قابلمه گرانیتی ۱۰ پارچه چدن قالب‌دار',
        caption: 'پخش یکنواخت حرارت، روکش نچسب و رنگ‌بندی زرشکی و کرم هماهنگ با آشپزخانه.',
        accentLabel: 'آشپزی روزمره',
        targetProductId: 'ilia-cookware-10',
        gradientClass: 'from-[#563e57] via-[#6e4a69] to-[#3b293c]',
      },
    ],
  },
  {
    id: 'story-tea',
    title: 'ست چای‌خوری',
    icon: 'tea',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-4-1',
        headline: 'سرویس ۱۴ پارچه چای و قهوه سرامیکی',
        caption: 'ترکیب رنگ عاجی، سبز مریم‌گلی و لبه زرشکی همراه با قوری و قندان ست.',
        accentLabel: 'عصرانه دنج',
        targetProductId: 'ilia-tea-set-14',
        gradientClass: 'from-[#2d5f5b] via-[#3e7f7b] to-[#234744]',
      },
    ],
  },
  {
    id: 'story-carafe',
    title: 'پارچ و لیوان',
    icon: 'carafe',
    slides: [
      {
        id: 'st-5-1',
        headline: 'ست ۷ پارچه پارچ و لیوان شیاردار',
        caption: 'طراحی ظریف عمودی با شفافیت بالا برای سرو آب و شربت در مهمانی‌ها.',
        accentLabel: 'ظروف بلور',
        targetProductId: 'ilia-carafe-glasses',
        gradientClass: 'from-[#4c2e38] via-[#5e0b22] to-[#3a1f28]',
      },
    ],
  },
  {
    id: 'story-cutlery',
    title: 'قاشق و چنگال',
    icon: 'cutlery',
    slides: [
      {
        id: 'st-6-1',
        headline: 'سرویس ۲۴ پارچه استیل مات ۱۸/۱۰',
        caption: 'در دو رنگ نقره‌ای و طلایی مات داخل جعبه هدیه مناسب جهیزیه.',
        accentLabel: 'تکمیل سفره',
        targetProductId: 'ilia-cutlery-24',
        gradientClass: 'from-[#563e57] via-[#5e0b22] to-[#3a263b]',
      },
    ],
  },
  {
    id: 'story-jars',
    title: 'بانکه و نظم',
    icon: 'jars',
    slides: [
      {
        id: 'st-7-1',
        headline: 'ست ۶ عددی بانکه درب بامبو',
        caption: 'شیشه بوروسیلیکات شفاف با واشر سیلیکونی هوابند برای نظم کابینت.',
        accentLabel: 'نظم‌دهی آشپزخانه',
        targetProductId: 'ilia-glass-jars-6',
        gradientClass: 'from-[#9f381a] via-[#c84c27] to-[#6e2410]',
      },
    ],
  },
  {
    id: 'story-dowry',
    title: 'پک جهیزیه',
    icon: 'dowry',
    badge: 'جهیزیه',
    slides: [
      {
        id: 'st-8-1',
        headline: 'ابزار آشپزخانه با استند رومیزی',
        caption: 'ست کفگیر و ملاقه سیلیکونی دسته چوبی برای محافظت از ظروف گرانیتی.',
        accentLabel: 'ملزومات کاربردی',
        targetProductId: 'ilia-utensils-stand',
        gradientClass: 'from-[#5e0b22] via-[#a3381c] to-[#470819]',
      },
    ],
  },
];
