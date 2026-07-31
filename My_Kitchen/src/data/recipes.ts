import ghormehSabziImg from '@/assets/recipes/ghormeh-sabzi.jpg';
import zereshkPoloImg from '@/assets/recipes/zereshk-polo.jpg';
import koobidehImg from '@/assets/recipes/koobideh.jpg';
import ashReshtehImg from '@/assets/recipes/ash-reshteh.jpg';
import joojehKababImg from '@/assets/recipes/joojeh-kabab.jpg';
import fesenjanImg from '@/assets/recipes/fesenjan.jpg';
import kukuSabziImg from '@/assets/recipes/kuku-sabzi.jpg';
import baghaliPoloImg from '@/assets/recipes/baghali-polo.jpg';

export interface Ingredient {
  name: string;
  amount: number;
  unit: string;
}

export interface Recipe {
  id: string;
  name: string;
  description: string;
  image: string;
  cookTime: number;
  prepTime: number;
  servings: number;
  difficulty: 'آسان' | 'متوسط' | 'سخت';
  category: string;
  ingredients: Ingredient[];
  instructions: string[];
  tips?: string[];
  isFavorite?: boolean;
}

export const categories = [
  { id: 'all', name: 'همه', icon: '🍽️' },
  { id: 'appetizer', name: 'پیش‌غذا', icon: '🥗' },
  { id: 'main', name: 'غذای اصلی', icon: '🍖' },
  { id: 'dessert', name: 'دسر', icon: '🍰' },
];

export const sampleRecipes: Recipe[] = [
  {
    id: '1',
    name: 'قورمه سبزی',
    description: 'یکی از محبوب‌ترین غذاهای ایرانی با طعم بی‌نظیر سبزیجات معطر و لوبیا قرمز',
    image: ghormehSabziImg,
    cookTime: 180,
    prepTime: 45,
    servings: 4,
    difficulty: 'متوسط',
    category: 'main',
    ingredients: [
      { name: 'گوشت گوسفند', amount: 500, unit: 'گرم' },
      { name: 'سبزی قورمه', amount: 400, unit: 'گرم' },
      { name: 'لوبیا قرمز', amount: 200, unit: 'گرم' },
      { name: 'پیاز', amount: 2, unit: 'عدد' },
      { name: 'لیمو عمانی', amount: 4, unit: 'عدد' },
      { name: 'زردچوبه', amount: 1, unit: 'قاشق چایخوری' },
      { name: 'نمک', amount: 1, unit: 'قاشق چایخوری' },
      { name: 'فلفل سیاه', amount: 0.5, unit: 'قاشق چایخوری' },
      { name: 'روغن', amount: 4, unit: 'قاشق غذاخوری' },
    ],
    instructions: [
      'گوشت را تکه‌های متوسط کنید و با پیاز خرد شده سرخ کنید',
      'زردچوبه را اضافه کرده و کمی تفت دهید',
      'آب اضافه کنید و بگذارید گوشت نیم‌پز شود',
      'سبزی را جداگانه سرخ کنید تا خشک شود',
      'سبزی سرخ شده را به گوشت اضافه کنید',
      'لوبیا قرمز خیس خورده را اضافه کنید',
      'لیمو عمانی را سوراخ کرده و اضافه کنید',
      'نمک و فلفل بزنید و بگذارید با حرارت ملایم بپزد',
    ],
    tips: [
      'سبزی باید کاملاً سرخ و خشک شود تا تلخ نشود',
      'لیمو عمانی را زیاد له نکنید تا غذا تلخ نشود',
    ],
  },
  {
    id: '2',
    name: 'زرشک پلو با مرغ',
    description: 'ترکیب بی‌نظیر برنج ایرانی با زرشک ترش و مرغ زعفرانی',
    image: zereshkPoloImg,
    cookTime: 90,
    prepTime: 30,
    servings: 6,
    difficulty: 'متوسط',
    category: 'main',
    ingredients: [
      { name: 'برنج ایرانی', amount: 3, unit: 'پیمانه' },
      { name: 'مرغ', amount: 1, unit: 'عدد' },
      { name: 'زرشک', amount: 100, unit: 'گرم' },
      { name: 'زعفران', amount: 1, unit: 'گرم' },
      { name: 'پیاز', amount: 1, unit: 'عدد' },
      { name: 'کره', amount: 50, unit: 'گرم' },
      { name: 'شکر', amount: 2, unit: 'قاشق غذاخوری' },
      { name: 'نمک', amount: 1, unit: 'قاشق چایخوری' },
    ],
    instructions: [
      'برنج را بشویید و چند ساعت خیس کنید',
      'مرغ را با پیاز و ادویه بپزید',
      'برنج را آبکش کنید و دم کنید',
      'زرشک را با کره و شکر تفت دهید',
      'زعفران را دم کنید و روی برنج بریزید',
      'زرشک را روی برنج بچینید',
      'مرغ را تکه کرده و سرو کنید',
    ],
  },
  {
    id: '3',
    name: 'کباب کوبیده',
    description: 'کباب سنتی ایرانی با گوشت چرخ کرده و پیاز',
    image: koobidehImg,
    cookTime: 20,
    prepTime: 60,
    servings: 4,
    difficulty: 'سخت',
    category: 'main',
    ingredients: [
      { name: 'گوشت چرخ کرده', amount: 500, unit: 'گرم' },
      { name: 'پیاز رنده شده', amount: 1, unit: 'عدد' },
      { name: 'نمک', amount: 1, unit: 'قاشق چایخوری' },
      { name: 'فلفل سیاه', amount: 0.5, unit: 'قاشق چایخوری' },
      { name: 'زردچوبه', amount: 0.5, unit: 'قاشق چایخوری' },
      { name: 'سماق', amount: 1, unit: 'قاشق غذاخوری' },
    ],
    instructions: [
      'گوشت چرخ کرده را با پیاز رنده شده مخلوط کنید',
      'ادویه‌ها را اضافه کرده و خوب ورز دهید',
      'مخلوط را در یخچال استراحت دهید',
      'گوشت را روی سیخ بپیچید',
      'روی ذغال یا گریل بپزید',
      'با نان، گوجه کبابی و سماق سرو کنید',
    ],
  },
  {
    id: '4',
    name: 'آش رشته',
    description: 'آش سنتی و مقوی ایرانی با رشته، حبوبات و سبزیجات',
    image: ashReshtehImg,
    cookTime: 120,
    prepTime: 40,
    servings: 8,
    difficulty: 'متوسط',
    category: 'appetizer',
    ingredients: [
      { name: 'رشته آش', amount: 200, unit: 'گرم' },
      { name: 'نخود', amount: 100, unit: 'گرم' },
      { name: 'لوبیا چیتی', amount: 100, unit: 'گرم' },
      { name: 'عدس', amount: 100, unit: 'گرم' },
      { name: 'سبزی آش', amount: 300, unit: 'گرم' },
      { name: 'پیاز داغ', amount: 2, unit: 'عدد' },
      { name: 'کشک', amount: 200, unit: 'گرم' },
      { name: 'نعنا داغ', amount: 2, unit: 'قاشق غذاخوری' },
    ],
    instructions: [
      'حبوبات را از شب قبل خیس کنید',
      'حبوبات را با آب کافی بپزید',
      'سبزی را سرخ کرده و اضافه کنید',
      'رشته را اضافه کنید',
      'با پیاز داغ، نعنا داغ و کشک سرو کنید',
    ],
  },
  {
    id: '5',
    name: 'جوجه کباب',
    description: 'جوجه کباب خوشمزه با ماریناد زعفرانی',
    image: joojehKababImg,
    cookTime: 25,
    prepTime: 240,
    servings: 4,
    difficulty: 'آسان',
    category: 'main',
    ingredients: [
      { name: 'سینه مرغ', amount: 800, unit: 'گرم' },
      { name: 'ماست', amount: 200, unit: 'گرم' },
      { name: 'زعفران', amount: 0.5, unit: 'گرم' },
      { name: 'لیمو ترش', amount: 2, unit: 'عدد' },
      { name: 'پیاز رنده شده', amount: 1, unit: 'عدد' },
      { name: 'روغن زیتون', amount: 3, unit: 'قاشق غذاخوری' },
      { name: 'نمک', amount: 1, unit: 'قاشق چایخوری' },
    ],
    instructions: [
      'مرغ را تکه‌های مناسب کنید',
      'ماریناد زعفرانی درست کنید',
      'مرغ را حداقل ۴ ساعت ماریناد کنید',
      'روی سیخ بزنید و کباب کنید',
      'با کره روی آتش چرب کنید',
    ],
  },
  {
    id: '6',
    name: 'فسنجان',
    description: 'خورش مجلسی ایرانی با گردو و رب انار',
    image: fesenjanImg,
    cookTime: 150,
    prepTime: 30,
    servings: 6,
    difficulty: 'سخت',
    category: 'main',
    ingredients: [
      { name: 'مغز گردو', amount: 400, unit: 'گرم' },
      { name: 'رب انار', amount: 4, unit: 'قاشق غذاخوری' },
      { name: 'مرغ', amount: 1, unit: 'عدد' },
      { name: 'پیاز', amount: 2, unit: 'عدد' },
      { name: 'شکر', amount: 2, unit: 'قاشق غذاخوری' },
      { name: 'نمک', amount: 1, unit: 'قاشق چایخوری' },
      { name: 'زردچوبه', amount: 0.5, unit: 'قاشق چایخوری' },
    ],
    instructions: [
      'گردو را آسیاب کنید',
      'پیاز را سرخ کرده و مرغ را اضافه کنید',
      'گردوی آسیاب شده را با آب مخلوط کنید',
      'به مرغ اضافه کرده و بپزید',
      'رب انار و شکر اضافه کنید',
      'با حرارت ملایم بپزید تا روغن بیندازد',
    ],
  },
  {
    id: '7',
    name: 'کوکو سبزی',
    description: 'کوکوی سنتی ایرانی با سبزیجات معطر',
    image: kukuSabziImg,
    cookTime: 45,
    prepTime: 20,
    servings: 4,
    difficulty: 'آسان',
    category: 'appetizer',
    ingredients: [
      { name: 'سبزی کوکو', amount: 500, unit: 'گرم' },
      { name: 'تخم مرغ', amount: 4, unit: 'عدد' },
      { name: 'گردو', amount: 50, unit: 'گرم' },
      { name: 'زرشک', amount: 30, unit: 'گرم' },
      { name: 'آرد', amount: 2, unit: 'قاشق غذاخوری' },
      { name: 'روغن', amount: 4, unit: 'قاشق غذاخوری' },
    ],
    instructions: [
      'سبزی را ریز خرد کنید',
      'تخم مرغ را با سبزی مخلوط کنید',
      'آرد، گردو و زرشک اضافه کنید',
      'در تابه با روغن سرخ کنید',
      'هر دو طرف را طلایی کنید',
    ],
  },
  {
    id: '8',
    name: 'باقالی پلو',
    description: 'پلوی خوشمزه با باقالی سبز و شوید معطر',
    image: baghaliPoloImg,
    cookTime: 60,
    prepTime: 20,
    servings: 6,
    difficulty: 'متوسط',
    category: 'main',
    ingredients: [
      { name: 'برنج', amount: 3, unit: 'پیمانه' },
      { name: 'باقالی', amount: 300, unit: 'گرم' },
      { name: 'شوید', amount: 200, unit: 'گرم' },
      { name: 'گوشت بره', amount: 500, unit: 'گرم' },
      { name: 'زعفران', amount: 0.5, unit: 'گرم' },
      { name: 'کره', amount: 50, unit: 'گرم' },
    ],
    instructions: [
      'برنج را آبکش کنید',
      'باقالی را آماده کنید',
      'شوید را ریز خرد کنید',
      'لایه لایه برنج و باقالی و شوید بریزید',
      'دم کنید تا آماده شود',
      'با ته‌دیگ سرو کنید',
    ],
  },
];

export const getRecipeById = (id: string): Recipe | undefined => {
  return sampleRecipes.find(recipe => recipe.id === id);
};

export const searchRecipes = (query: string): Recipe[] => {
  const lowerQuery = query.toLowerCase();
  return sampleRecipes.filter(
    recipe =>
      recipe.name.toLowerCase().includes(lowerQuery) ||
      recipe.description.toLowerCase().includes(lowerQuery) ||
      recipe.category.toLowerCase().includes(lowerQuery)
  );
};

export const getRecipesByCategory = (categoryId: string): Recipe[] => {
  if (categoryId === 'all') return sampleRecipes;
  return sampleRecipes.filter(recipe => recipe.category === categoryId);
};
