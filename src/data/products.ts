import type { CategoryId } from './categories';

import heroTablewareImg from '../assets/images/hero_kitchen_tableware_1796817812155.jpg';
import porcelainDinnerwareImg from '../assets/images/product_porcelain_dinnerware_1796817812935.jpg';
import crystalServingImg from '../assets/images/product_crystal_serving_set_1796817813155.jpg';
import cookwarePotImg from '../assets/images/product_cookware_pot_set_1796817812873.jpg';
import teaCoffeeImg from '../assets/images/product_tea_coffee_set_1796817813156.jpg';
import crystalCarafeImg from '../assets/images/product_crystal_glasses_carafe_1796817813594.jpg';
import cutlerySvg from '../assets/images/product_cutlery_set.svg';
import glassJarsSvg from '../assets/images/product_glass_jars.svg';
import servingTraySvg from '../assets/images/product_serving_tray.svg';
import teapotKettleSvg from '../assets/images/product_teapot_kettle.svg';
import utensilRackSvg from '../assets/images/product_utensil_rack.svg';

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
    id: 'ilia-porcelain-royal',
    title: 'سرویس غذاخوری چینی حاشیه زرشکی و طلایی ایلیا مدل رویال',
    englishModel: 'Ilia Royal Rim Porcelain Set',
    brandName: 'Ilia Home',
    categoryId: 'porcelain',
    categoryLabel: 'سرویس چینی و غذاخوری',
    image: porcelainDinnerwareImg,
    gallery: [porcelainDinnerwareImg, heroTablewareImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'انتخاب عروس',
    bestSellerRank: 1,
    shortDescription:
      'سرویس چینی استخوانی با لعاب براق، حاشیه کلاسیک زرشکی و طلایی؛ مناسب پذیرایی رسمی و چیدمان جهیزیه.',
    fullDescription:
      'این سرویس چینی نمونه در پیش‌نمایش ایلیا شاپ، ترکیبی از ظروف سبک و خوش‌فرم برای میزهای مهمانی و استفاده خانوادگی است. بشقاب‌های پلوخوری، خورشت‌خوری، پیش‌دستی و دیس بیضی با تقارن ظریف لبه‌ها جلوه‌ای مجلسی به سفره می‌دهند.',
    variants: [
      {
        id: 'royal-burgundy-24',
        label: 'زرشکی و طلایی · ۶ نفره (۲۴ پارچه)',
        colorName: 'زرشکی و طلایی',
        colorHex: '#6b1028',
        optionGroupLabel: 'تعداد نفرات و پارچه',
        optionValue: '۶ نفره · ۲۴ پارچه',
        price: 8950000,
        originalPrice: 9850000,
        stock: 8,
        image: porcelainDinnerwareImg,
      },
      {
        id: 'royal-burgundy-48',
        label: 'زرشکی و طلایی · ۱۲ نفره (۴۸ پارچه)',
        colorName: 'زرشکی و طلایی',
        colorHex: '#6b1028',
        optionGroupLabel: 'تعداد نفرات و پارچه',
        optionValue: '۱۲ نفره · ۴۸ پارچه',
        price: 16800000,
        originalPrice: 18400000,
        stock: 4,
        image: porcelainDinnerwareImg,
      },
      {
        id: 'royal-platinum-24',
        label: 'سفید حاشیه نقره‌ای · ۶ نفره (۲۴ پارچه)',
        colorName: 'سفید و نقره‌ای',
        colorHex: '#94a3b8',
        optionGroupLabel: 'تعداد نفرات و پارچه',
        optionValue: '۶ نفره · ۲۴ پارچه',
        price: 8450000,
        stock: 0,
        image: porcelainDinnerwareImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'چینی استخوانی ظریف با لعاب شفاف (اطلاعات نمونه)' },
      { label: 'اقلام بسته ۶ نفره', value: '۶ پلوخوری، ۶ خورشت‌خوری، ۶ پیش‌دستی، ۵ کاسه و ۱ دیس بیضی' },
      { label: 'شست‌وشو', value: 'شست‌وشوی دستی با ابر نرم برای حفظ درخشش نوار لبه توصیه می‌شود' },
      { label: 'کاربری', value: 'مناسب میز مهمانی، جهیزیه و سرو غذاهای گرم' },
    ],
    faqs: [
      {
        question: 'تفاوت نسخه ۶ نفره و ۱۲ نفره در چیست؟',
        answer: 'نسخه ۶ نفره شامل ۲۴ پارچه پایه برای خانواده است و نسخه ۱۲ نفره (۴۸ پارچه) برای پذیرایی‌های پرجمعیت و جهیزیه کامل چیدمان شده است.',
      },
      {
        question: 'آیا ظروف لبه طلایی برای مایکروویو مناسب هستند؟',
        answer: 'در ظروف دارای نوار متالیک طلایی یا نقره‌ای، استفاده در مایکروویو توصیه نمی‌شود.',
      },
    ],
  },
  {
    id: 'ilia-crystal-serving',
    title: 'ست پذیرایی کریستال تراش‌دار ۳ تکه ایلیا (میوه‌خوری، شیرینی‌خوری و شکلات‌خوری)',
    englishModel: 'Ilia Brilliant Crystal Trio',
    brandName: 'Bohemia-Style',
    categoryId: 'crystal',
    categoryLabel: 'ظروف بلور و کریستال',
    image: crystalServingImg,
    gallery: [crystalServingImg, crystalCarafeImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 2,
    shortDescription:
      'ظروف پذیرایی کریستال با تراش‌های الماسی شفاف برای چیدمان میز عصرانه و ویترین جهیزیه.',
    fullDescription:
      'ست ۳ تکه کریستال تراش‌دار شامل میوه‌خوری درب‌دار، شکلات‌خوری پایه‌دار و شیرینی‌خوری لبه‌تراش است که نور را با شفافیت بالا بازتاب می‌دهد و به‌صورت تکی یا ست روی میز پذیرایی می‌درخشد.',
    variants: [
      {
        id: 'crystal-trio-full',
        label: 'کریستال شفاف · ست ۳ تکه کامل',
        colorName: 'شفاف کریستالی',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'نوع چیدمان',
        optionValue: 'ست کامل ۳ تکه',
        price: 6450000,
        originalPrice: 7300000,
        stock: 9,
        image: crystalServingImg,
      },
      {
        id: 'crystal-duo-table',
        label: 'کریستال شفاف · ست ۲ تکه رومیزی',
        colorName: 'شامپاینی ملایم',
        colorHex: '#d6c7b2',
        optionGroupLabel: 'نوع چیدمان',
        optionValue: 'شیرینی‌خوری + شکلات‌خوری',
        price: 4200000,
        stock: 5,
        image: crystalServingImg,
      },
    ],
    specs: [
      { label: 'جنس', value: 'کریستال شفاف با تراش هندسی کلاسیک' },
      { label: 'اقلام ست کامل', value: 'میوه‌خوری درب‌دار، شیرینی‌خوری پایه‌دار، شکلات‌خوری درب‌دار' },
      { label: 'ارتفاع شیرینی‌خوری', value: '۲۲ سانتی‌متر با قطر سینی ۳۰ سانتی‌متر' },
      { label: 'نحوه نگهداری', value: 'شست‌وشو با آب ولرم و خشک‌کردن با دستمال بدون پرز' },
    ],
    faqs: [
      {
        question: 'آیا امکان انتخاب ست ۲ تکه هم وجود دارد؟',
        answer: 'بله، در بخش انتخاب نوع چیدمان می‌توانید ست کامل ۳ تکه یا ست ۲ تکه رومیزی را انتخاب کنید.',
      },
    ],
  },
  {
    id: 'ilia-cookware-10',
    title: 'سرویس قابلمه و تابه گرانیتی ۱۰ پارچه چدن قالب‌دار ایلیا',
    englishModel: 'Ilia Granite Cast 10-Piece',
    brandName: 'Ilia Kitchen',
    categoryId: 'cookware',
    categoryLabel: 'قابلمه و ظروف پخت',
    image: cookwarePotImg,
    gallery: [cookwarePotImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'سرویس پخت‌وپز نچسب با روکش گرانیتی چندلایه، درب‌های شیشه‌ای مقاوم و دسته‌های استیل ارگونومیک.',
    fullDescription:
      'سرویس ۱۰ پارچه قابلمه و تابه ایلیا حرارت را به‌صورت یکنواخت در کف ظرف پخش می‌کند و با پوشش نچسب گرانیتی برای پخت کم‌روغن و شست‌وشوی آسان طراحی شده است.',
    variants: [
      {
        id: 'cookware-plum-10',
        label: 'زرشکی بادمجانی · ۱۰ پارچه',
        colorName: 'زرشکی بادمجانی',
        colorHex: '#5b2333',
        optionGroupLabel: 'ترکیب سرویس',
        optionValue: '۳ قابلمه + شیرجوش + تابه + ۳ درب',
        price: 7850000,
        originalPrice: 8900000,
        stock: 8,
        image: cookwarePotImg,
      },
      {
        id: 'cookware-cream-10',
        label: 'کرم روشن · ۱۰ پارچه',
        colorName: 'کرم روشن',
        colorHex: '#d6c7b2',
        optionGroupLabel: 'ترکیب سرویس',
        optionValue: '۳ قابلمه + شیرجوش + تابه + ۳ درب',
        price: 7850000,
        stock: 4,
        image: cookwarePotImg,
      },
    ],
    specs: [
      { label: 'تعداد پارچه', value: '۱۰ پارچه (قابلمه‌های ۲۰، ۲۴ و ۲۸ سانتی‌متر + تابه ۲۶ + شیرجوش ۱۶)' },
      { label: 'جنس بدنه', value: 'آلومینیوم دایکست با پوشش داخلی گرانیتی نچسب' },
      { label: 'درب‌ها', value: 'شیشه سکوریت با دریچه خروج بخار و واشر استیل' },
      { label: 'ابزار پیشنهادی', value: 'استفاده از کفگیر سیلیکونی یا چوبی برای دوام روکش' },
    ],
    faqs: [
      {
        question: 'سایز قابلمه‌های داخل این سرویس چیست؟',
        answer: 'در این ست نمونه قابلمه‌های سایز ۲۰، ۲۴ و ۲۸ سانتی‌متر به همراه شیرجوش ۱۶ و تابه ۲۶ سانتی‌متری قرار دارد.',
      },
    ],
  },
  {
    id: 'ilia-tea-set-14',
    title: 'سرویس چای و قهوه‌خوری سرامیکی ۱۴ پارچه همراه قوری و قندان',
    englishModel: 'Ilia Sage & Ivory Tea Set',
    brandName: 'Ilia Home',
    categoryId: 'tea_serving',
    categoryLabel: 'سرویس چای و پذیرایی',
    image: teaCoffeeImg,
    gallery: [teaCoffeeImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'ست دنج چای و عصرانه با رنگ‌بندی گرم عاجی و نوار سبز مریم‌گلی، مناسب پذیرایی روزمره و مهمان.',
    fullDescription:
      'این سرویس ۱۴ پارچه شامل ۶ فنجان و ۶ نعلبکی خوش‌دست، قوری سرو با دسته خوش‌قوس، قندان درب‌دار و شیرجوش هماهنگ است تا میز عصرانه شما یکدست و دل‌نشین چیده شود.',
    variants: [
      {
        id: 'tea-sage-14',
        label: 'عاجی و سبز مریم‌گلی · ۱۴ پارچه',
        colorName: 'عاجی و سبز مریم‌گلی',
        colorHex: '#5f8a85',
        optionGroupLabel: 'اقلام سرویس',
        optionValue: '۶ فنجان + ۶ نعلبکی + قوری + قندان',
        price: 3480000,
        originalPrice: 3950000,
        stock: 12,
        image: teaCoffeeImg,
      },
      {
        id: 'tea-burgundy-14',
        label: 'عاجی و حاشیه زرشکی · ۱۴ پارچه',
        colorName: 'عاجی و حاشیه زرشکی',
        colorHex: '#6b1028',
        optionGroupLabel: 'اقلام سرویس',
        optionValue: '۶ فنجان + ۶ نعلبکی + قوری + قندان',
        price: 3590000,
        stock: 6,
        image: teaCoffeeImg,
      },
    ],
    specs: [
      { label: 'متریال', value: 'سرامیک لعاب‌دار پخت بالا مقاوم در برابر تغییر رنگ' },
      { label: 'ظرفیت قوری', value: '۹۵۰ میلی‌لیتر' },
      { label: 'ظرفیت هر فنجان', value: '۲۲۰ میلی‌لیتر (مناسب چای، دمنوش و کاپوچینو)' },
      { label: 'ماشین ظرفشویی', value: 'قابل شست‌وشو در برنامه ملایم' },
    ],
    faqs: [
      {
        question: 'آیا قوری روی شعله مستقیم گاز قرار می‌گیرد؟',
        answer: 'این قوری سرامیکی برای دم‌کشیدن و سرو چای روی میز یا وارمر شمعی طراحی شده و برای شعله مستقیم مناسب نیست.',
      },
    ],
  },
  {
    id: 'ilia-carafe-glasses',
    title: 'ست پارچ و ۶ عدد لیوان بلور شیاردار مدل لاله',
    englishModel: 'Ilia Fluted Crystal Carafe',
    brandName: 'Ilia Glass',
    categoryId: 'crystal',
    categoryLabel: 'ظروف بلور و کریستال',
    image: crystalCarafeImg,
    gallery: [crystalCarafeImg, heroTablewareImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'سرویس ۷ پارچه پارچ دسته‌دار و لیوان‌های شیاردار عمودی با درخشش بالا برای سرو نوشیدنی سرد.',
    fullDescription:
      'طراحی شیاردار عمودی روی بدنه پارچ و لیوان‌ها علاوه بر خوش‌دست بودن، جلوه نور را روی میز ناهارخوری دوچندان می‌کند و با سرویس‌های چینی کلاسیک و مدرن هماهنگ می‌شود.',
    variants: [
      {
        id: 'carafe-clear-7',
        label: 'بلور شفاف · ۷ پارچه',
        colorName: 'بلور شفاف',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'حجم و تعداد',
        optionValue: 'پارچ ۱.۴ لیتر + ۶ لیوان ۳۲۰ سی‌سی',
        price: 2390000,
        originalPrice: 2780000,
        stock: 15,
        image: crystalCarafeImg,
      },
      {
        id: 'carafe-smoke-7',
        label: 'بلور دودی ملایم · ۷ پارچه',
        colorName: 'بلور دودی ملایم',
        colorHex: '#64748b',
        optionGroupLabel: 'حجم و تعداد',
        optionValue: 'پارچ ۱.۴ لیتر + ۶ لیوان ۳۲۰ سی‌سی',
        price: 2620000,
        stock: 5,
        image: crystalCarafeImg,
      },
    ],
    specs: [
      { label: 'جنس', value: 'بلور کریستالی بدون سرب با شفافیت بالا' },
      { label: 'حجم پارچ', value: '۱.۴ لیتر با دهانه ضدریزش' },
      { label: 'حجم هر لیوان', value: '۳۲۰ میلی‌لیتر' },
    ],
    faqs: [
      {
        question: 'آیا لیوان‌ها به‌صورت جداگانه هم قابل خرید هستند؟',
        answer: 'در این پیش‌نمایش محصول به‌صورت ست ۷ پارچه (۱ پارچ و ۶ لیوان) عرضه شده است.',
      },
    ],
  },
  {
    id: 'ilia-cutlery-24',
    title: 'سرویس قاشق و چنگال ۲۴ پارچه استیل ۱۸/۱۰ مات مدل الماس',
    englishModel: 'Ilia Satin 18/10 Cutlery',
    brandName: 'Ilia Table',
    categoryId: 'tea_serving',
    categoryLabel: 'سرویس چای و پذیرایی',
    image: cutlerySvg,
    gallery: [cutlerySvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'سرویس ۶ نفره شامل قاشق غذاخوری، چنگال، کارد و قاشق چای‌خوری در جعبه کادویی شیک.',
    fullDescription:
      'ست قاشق و چنگال با آلیاژ مقاوم و پرداخت مات، بدون ایجاد لکه و خط‌وخش زودرس برای میزهای روزمره و مهمانی انتخابی کاربردی و خوش‌فرم است.',
    variants: [
      {
        id: 'cutlery-silver-24',
        label: 'نقره‌ای استیل مات · ۲۴ پارچه',
        colorName: 'نقره‌ای مات',
        colorHex: '#94a3b8',
        optionGroupLabel: 'بسته‌بندی',
        optionValue: '۶ نفره (۲۴ پارچه با جعبه)',
        price: 4150000,
        originalPrice: 4650000,
        stock: 11,
        image: cutlerySvg,
      },
      {
        id: 'cutlery-gold-24',
        label: 'طلایی شامپاینی · ۲۴ پارچه',
        colorName: 'طلایی شامپاینی',
        colorHex: '#c59b38',
        optionGroupLabel: 'بسته‌بندی',
        optionValue: '۶ نفره (۲۴ پارچه با جعبه)',
        price: 4890000,
        stock: 4,
        image: cutlerySvg,
      },
    ],
    specs: [
      { label: 'تعداد کل', value: '۲۴ پارچه (۶ قاشق، ۶ چنگال، ۶ کارد غذاخوری، ۶ قاشق چای‌خوری)' },
      { label: 'جنس', value: 'استیل ضدزنگ ۱۸/۱۰ با پرداخت ساتن مات' },
      { label: 'بسته‌بندی', value: 'جعبه نظم‌دهنده زرشکی مناسب هدیه و جهیزیه' },
    ],
    faqs: [
      {
        question: 'آیا در ماشین ظرفشویی تغییر رنگ می‌دهد؟',
        answer: 'برای نسخه نقره‌ای شست‌وشوی ماشین ظرفشویی بلامانع است و برای نسخه طلایی شست‌وشوی ملایم بدون مواد سفیدکننده توصیه می‌شود.',
      },
    ],
  },
  {
    id: 'ilia-glass-jars-6',
    title: 'ست ۶ عددی بانکه شیشه‌ای بوروسیلیکات درب بامبو با واشر سیلیکونی',
    englishModel: 'Ilia Bamboo Seal Jars 6-Pack',
    brandName: 'Ilia Organize',
    categoryId: 'dowry_essentials',
    categoryLabel: 'ملزومات جهیزیه و نظم‌دهی',
    image: glassJarsSvg,
    gallery: [glassJarsSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'نظم‌دهنده شیشه‌ای در ۳ سایز مختلف برای نگهداری حبوبات، چای، قهوه، ادویه و خشکبار.',
    fullDescription:
      'بانکه‌های شیشه‌ای سبک و مقاوم با درب چوب بامبو و نوار سیلیکونی هوابند، رطوبت را بیرون نگه می‌دارند و به کابینت و پیشخوان آشپزخانه نظمی یکدست می‌دهند.',
    variants: [
      {
        id: 'jars-6pack-std',
        label: 'ست ۶ عددی · ۳ سایز کاربردی',
        colorName: 'شفاف و بامبو طبیعی',
        colorHex: '#c6945a',
        optionGroupLabel: 'حجم بانکه‌ها',
        optionValue: '۲×۱۵۰۰ + ۲×۱۰۰۰ + ۲×۶۵۰ میلی‌لیتر',
        price: 1650000,
        originalPrice: 1920000,
        stock: 20,
        image: glassJarsSvg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'شیشه بوروسیلیکات شفاف و مقاوم در برابر شوک حرارتی' },
      { label: 'جنس درب', value: 'چوب بامبو طبیعی با واشر سیلیکونی ضدنفوذ رطوبت' },
      { label: 'تعداد در بسته', value: '۶ عدد در سه ارتفاع مختلف' },
    ],
    faqs: [
      {
        question: 'آیا درب‌های بامبو قابل شست‌وشو هستند؟',
        answer: 'بدنه شیشه‌ای کاملاً قابل شست‌وشو است و درب بامبو بهتر است با دستمال مرطوب تمیز و سریع خشک شود.',
      },
    ],
  },
  {
    id: 'ilia-kettle-teapot',
    title: 'ست کتری و قوری لعابی با دسته عایق حرارت مدل کلاسیک',
    englishModel: 'Ilia Enamel Kettle & Teapot',
    brandName: 'Ilia Kitchen',
    categoryId: 'cookware',
    categoryLabel: 'قابلمه و ظروف پخت',
    image: teapotKettleSvg,
    gallery: [teapotKettleSvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'کتری ۲.۵ لیتری و قوری ۱.۱ لیتری لعابی با انتقال حرارت یکنواخت و طعم خالص چای.',
    fullDescription:
      'لعاب صاف و بدون واکنش شیمیایی داخل کتری و قوری، طعم طبیعی چای و دمنوش را حفظ می‌کند و طراحی کلاسیک آن جلوه‌ای گرم به صفحه گاز می‌بخشد.',
    variants: [
      {
        id: 'kettle-burgundy',
        label: 'زرشکی کلاسیک · ۲.۵ لیتر',
        colorName: 'زرشکی کلاسیک',
        colorHex: '#6b1028',
        optionGroupLabel: 'ظرفیت',
        optionValue: 'کتری ۲.۵ لیتر + قوری ۱.۱ لیتر',
        price: 2890000,
        stock: 9,
        image: teapotKettleSvg,
      },
      {
        id: 'kettle-cream',
        label: 'کرم وانیلی · ۲.۵ لیتر',
        colorName: 'کرم وانیلی',
        colorHex: '#e7dfd3',
        optionGroupLabel: 'ظرفیت',
        optionValue: 'کتری ۲.۵ لیتر + قوری ۱.۱ لیتر',
        price: 2890000,
        stock: 6,
        image: teapotKettleSvg,
      },
    ],
    specs: [
      { label: 'حجم کتری', value: '۲.۵ لیتر' },
      { label: 'حجم قوری', value: '۱.۱ لیتر همراه با صافی استیل داخلی' },
      { label: 'نوع اجاق', value: 'قابل استفاده روی اجاق گازی، برقی و سرامیکی' },
    ],
    faqs: [
      {
        question: 'آیا دسته کتری هنگام جوشیدن داغ می‌شود؟',
        answer: 'دسته با روکش باکالیت عایق حرارت طراحی شده تا جابه‌جایی کتری ایمن و راحت باشد.',
      },
    ],
  },
  {
    id: 'ilia-marble-tray',
    title: 'سینی پذیرایی مستطیل طرح مرمر با دسته‌های برنجی',
    englishModel: 'Ilia Marble Serving Tray',
    brandName: 'Ilia Table',
    categoryId: 'tea_serving',
    categoryLabel: 'سرویس چای و پذیرایی',
    image: servingTraySvg,
    gallery: [servingTraySvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'سینی پذیرایی شیک با کفی طرح سنگ مرمر سفید و دسته‌های فلزی طلایی‌رنگ برای سرو چای و شربت.',
    fullDescription:
      'این سینی مستطیلی با لبه محافظ و دسته‌های خوش‌فرم، هم برای پذیرایی از مهمانان و هم به‌عنوان پایه دکوراتیو روی کانتر یا میز پذیرایی کاربرد دارد.',
    variants: [
      {
        id: 'tray-marble-std',
        label: 'مرمر سفید · دسته برنجی',
        colorName: 'سفید مرمر و برنجی',
        colorHex: '#c59a45',
        optionGroupLabel: 'ابعاد',
        optionValue: '۴۲ × ۲۸ سانتی‌متر',
        price: 1480000,
        originalPrice: 1750000,
        stock: 14,
        image: servingTraySvg,
      },
    ],
    specs: [
      { label: 'ابعاد سینی', value: '۴۲ × ۲۸ × ۴.۵ سانتی‌متر' },
      { label: 'جنس', value: 'کفی سنگ مصنوعی ضدلک + فریم و دسته فلزی آبکاری‌شده' },
      { label: 'نگهداری', value: 'تمیزکردن با دستمال نرم مرطوب بدون سیم ظرفشویی' },
    ],
    faqs: [],
  },
  {
    id: 'ilia-utensils-stand',
    title: 'ست ۶ پارچه کفگیر و ملاقه سیلیکونی دسته چوبی با پایه رومیزی',
    englishModel: 'Ilia Chef Utensils 7-Piece',
    brandName: 'Ilia Kitchen',
    categoryId: 'dowry_essentials',
    categoryLabel: 'ملزومات جهیزیه و نظم‌دهی',
    image: utensilRackSvg,
    gallery: [utensilRackSvg],
    hasVariants: false,
    shortDescription:
      'مجموعه کامل کفگیر، ملاقه، همزن و اسپاچولا با سری سیلیکونی نسوز بدون آسیب به ظروف گرانیتی.',
    fullDescription:
      'ست ۷ تکه ابزار آشپزی همراه با پایه آویز رومیزی، تمام ابزارهای روزمره کنار اجاق را در دسترس و منظم نگه می‌دارد و مانع خط‌افتادن روی قابلمه‌های نچسب می‌شود.',
    variants: [
      {
        id: 'utensils-7pc-std',
        label: 'ست ۶ ابزار + پایه رومیزی',
        colorName: 'ترکیب زرشکی و چوب راش',
        colorHex: '#6b1028',
        optionGroupLabel: 'محتویات بسته',
        optionValue: 'ملاقه، کفگیر، قاشق سوراخ‌دار، اسپاچولا و پایه',
        price: 1290000,
        stock: 18,
        image: utensilRackSvg,
      },
    ],
    specs: [
      { label: 'تحمل دما', value: 'سری سیلیکونی مقاوم در برابر حرارت پخت‌وپز' },
      { label: 'جنس دسته', value: 'چوب راش پرداخت‌شده با حلقه آویز' },
      { label: 'تعداد اقلام', value: '۶ ابزار کاربردی + ۱ استند رومیزی' },
    ],
    faqs: [],
  },
  {
    id: 'ilia-porcelain-serving-trio',
    title: 'ست ۳ عددی دیس و کاسه سالادخوری چینی حاشیه زرشکی',
    englishModel: 'Ilia Porcelain Salad & Platter Trio',
    brandName: 'Ilia Home',
    categoryId: 'porcelain',
    categoryLabel: 'سرویس چینی و غذاخوری',
    image: porcelainDinnerwareImg,
    gallery: [porcelainDinnerwareImg],
    hasVariants: false,
    shortDescription:
      'تکمیل‌کننده سرویس غذاخوری شامل دو دیس بیضی مجلسی و یک کاسه عمیق سرو سالاد و سوپ.',
    fullDescription:
      'برای تکمیل چیدمان میز مهمانی و پذیرایی خانوادگی، این ست ۳ تکه هم‌طرح سرویس رویال امکان سرو هم‌زمان برنج، خورش، کباب و سالاد را فراهم می‌کند.',
    variants: [
      {
        id: 'serving-trio-std',
        label: 'سفید حاشیه زرشکی · ۳ تکه',
        colorName: 'سفید و زرشکی',
        colorHex: '#6b1028',
        optionGroupLabel: 'اقلام',
        optionValue: '۲ دیس بیضی + ۱ کاسه سالاد',
        price: 2750000,
        stock: 8,
        image: porcelainDinnerwareImg,
      },
    ],
    specs: [
      { label: 'جنس', value: 'چینی استخوانی لعاب‌دار' },
      { label: 'ابعاد دیس‌ها', value: '۳۶ و ۳۲ سانتی‌متر' },
      { label: 'قطر کاسه سرو', value: '۲۴ سانتی‌متر' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
