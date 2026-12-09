import type { CategoryId } from './categories';

import heroTablewareImg from '../assets/images/hero_kitchen_tableware_1796817812155.jpg';
import porcelainDinnerwareImg from '../assets/images/product_porcelain_dinnerware_1796817812935.jpg';
import crystalServingImg from '../assets/images/product_crystal_serving_set_1796817813155.jpg';
import cookwarePotImg from '../assets/images/product_cookware_pot_set_1796817812873.jpg';
import teaCoffeeImg from '../assets/images/product_tea_coffee_set_1796817813156.jpg';
import crystalCarafeImg from '../assets/images/product_crystal_glasses_carafe_1796817813594.jpg';
import glassJarsSvg from '../assets/images/product_glass_jars.svg';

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
    id: 'slide-royal-table',
    eyebrow: 'کلکسیون پذیرایی و جهیزیه ایلیا شاپ',
    title: 'درخشش چینی و بلور بر سر سفره',
    subtitle: 'سرویس‌های غذاخوری حاشیه زرشکی و ظروف کریستال تراش‌دار — ظرافت در پذیرایی، آسایش در آشپزخانه',
    ctaLabel: 'مشاهده سرویس رویال',
    targetProductId: 'ilia-porcelain-royal',
    image: heroTablewareImg,
    gradientBg: 'from-[#5e0b22] via-[#7c1732] to-[#470819]',
  },
  {
    id: 'slide-cookware',
    eyebrow: 'تجهیز آشپزخانه عروس و خانواده',
    title: 'سرویس قابلمه گرانیتی ۱۰ پارچه',
    subtitle: 'چدن قالب‌دار با پخش حرارت یکنواخت، پوشش نچسب بادوام و رنگ‌بندی هماهنگ با آشپزخانه امروزی',
    ctaLabel: 'بررسی سرویس قابلمه',
    targetProductId: 'ilia-cookware-10',
    image: cookwarePotImg,
    gradientBg: 'from-[#563e57] via-[#5e0b22] to-[#3f2940]',
  },
  {
    id: 'slide-crystal',
    eyebrow: 'ظروف پذیرایی و عصرانه',
    title: 'کریستال و ست‌های چای‌خوری خاص',
    subtitle: 'میوه‌خوری، شیرینی‌خوری، پارچ و لیوان شیاردار و ست فنجان سرامیکی برای میزبانی بی‌نقص',
    ctaLabel: 'مشاهده ظروف بلور',
    targetCategory: 'crystal',
    image: crystalServingImg,
    gradientBg: 'from-[#2e5f5c] via-[#3e7f7b] to-[#234947]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-porcelain',
    tag: 'سرویس غذاخوری',
    title: 'چینی‌های مجلسی و روزمره',
    subtitle: '۶ نفره و ۱۲ نفره',
    categoryId: 'porcelain',
    image: porcelainDinnerwareImg,
    surfaceGradient: 'from-[#5e0b22] via-[#7e1934] to-[#470819]',
  },
  {
    id: 'quad-crystal',
    tag: 'بلور و کریستال',
    title: 'ظروف پذیرایی درخشان',
    subtitle: 'میوه‌خوری و پارچ و لیوان',
    categoryId: 'crystal',
    image: crystalCarafeImg,
    surfaceGradient: 'from-[#2d625e] via-[#3e7f7b] to-[#224a48]',
  },
  {
    id: 'quad-cookware',
    tag: 'پخت‌وپز مطمئن',
    title: 'قابلمه گرانیتی و کتری',
    subtitle: 'مقاوم و خوش‌رنگ',
    categoryId: 'cookware',
    image: cookwarePotImg,
    surfaceGradient: 'from-[#563e57] via-[#6b4863] to-[#3b283c]',
  },
  {
    id: 'quad-dowry',
    tag: 'چیدمان و جهیزیه',
    title: 'بانکه و ابزار آشپزخانه',
    subtitle: 'نظم‌دهی شیک کابینت',
    categoryId: 'dowry_essentials',
    image: glassJarsSvg,
    surfaceGradient: 'from-[#b5411f] via-[#c84c27] to-[#872e14]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'b-zarrin', name: 'Zarrin Style', subtitle: 'چینی‌های ظریف غذاخوری' },
  { id: 'b-taghdis', name: 'Taghdis Line', subtitle: 'سرویس‌های جهیزیه و مهمانی' },
  { id: 'b-kaveh', name: 'Kaveh Glass', subtitle: 'بلور و جارهای آشپزخانه' },
  { id: 'b-bohemia', name: 'Crystal Craft', subtitle: 'ظروف کریستال تراش‌دار' },
  { id: 'b-pasabahce', name: 'Fluted Glass', subtitle: 'پارچ، لیوان و فنجان' },
  { id: 'b-zarof', name: 'Granite Cast', subtitle: 'قابلمه و تابه نچسب' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'b-korkmaz', name: 'Inox Steel', subtitle: 'کتری، قوری و قاشق استیل' },
  { id: 'b-luminarc', name: 'Opal Classic', subtitle: 'ظروف سبک روزمره' },
  { id: 'b-bamboo', name: 'Bamboo Home', subtitle: 'بانکه و نظم‌دهنده کابینت' },
  { id: 'b-marble', name: 'Atelier Tray', subtitle: 'سینی و ظروف سرو مدرن' },
  { id: 'b-sage', name: 'Sage Ceramic', subtitle: 'ست چای و قهوه سرامیکی' },
  { id: 'b-ilia', name: 'Ilia Collection', subtitle: 'منتخب اختصاصی ایلیا شاپ' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-porcelain',
    title: 'سرویس‌های چینی و غذاخوری عروس',
    subtitle: 'ترکیب ظرافت لعاب براق و چیدمان ۶ و ۱۲ نفره',
    categoryId: 'porcelain',
    image: porcelainDinnerwareImg,
  },
  {
    id: 'spot-tea',
    title: 'دنیای چای، قهوه و پذیرایی عصرانه',
    subtitle: 'ست فنجان، سینی مرمر و سرویس قاشق و چنگال',
    categoryId: 'tea_serving',
    image: teaCoffeeImg,
  },
];
