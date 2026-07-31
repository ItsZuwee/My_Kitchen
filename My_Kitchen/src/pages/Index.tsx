import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { SearchBar } from '@/components/recipe/SearchBar';
import { CategoryFilter } from '@/components/recipe/CategoryFilter';
import { RecipeCard } from '@/components/recipe/RecipeCard';
import { Button } from '@/components/ui/button';
import { useRecipes } from '@/contexts/RecipesContext';
import { ChefHat, Sparkles, ArrowLeft, Clock, Users, Heart } from 'lucide-react';
export default function Index() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { recipes, getRecipesByCategory } = useRecipes();
  const filteredRecipes = getRecipesByCategory(selectedCategory).slice(0, 4);
  const handleSearch = (query: string) => {
    if (query) {
      navigate(`/recipes?search=${encodeURIComponent(query)}`);
    }
  };
  const features = [{
    icon: ChefHat,
    title: 'دستورهای متنوع',
    description: 'مجموعه‌ای غنی از دستور غذاهای اصیل ایرانی'
  }, {
    icon: Users,
    title: 'محاسبه خودکار',
    description: 'تنظیم مواد اولیه بر اساس تعداد نفرات'
  }, {
    icon: Heart,
    title: 'ذخیره علاقه‌مندی',
    description: 'دستورهای مورد علاقه خود را ذخیره کنید'
  }, {
    icon: Clock,
    title: 'زمان پخت دقیق',
    description: 'زمان‌بندی دقیق برای هر دستور'
  }];
  return <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="hero-gradient bg-hero-pattern">
          <div className="container py-16 md:py-24 text-[#847062]">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 text-sm font-medium mb-6 animate-fade-in text-[#847062]">
                <Sparkles className="h-4 w-4" />
                سامانه جستجو و مدیریت دستور پخت غذا
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-slide-up text-[#32241b]">
                آشپزخانه من
              </h1>
              
              <p className="text-lg md:text-xl mb-8 animate-slide-up text-[#847062]">
                دستور پخت غذاهای خوشمزه ایرانی را جستجو کنید و لذت آشپزی را تجربه کنید
              </p>

              {/* Search Bar */}
              <div className="max-w-xl mx-auto animate-slide-up">
                <SearchBar onSearch={handleSearch} size="lg" placeholder="نام غذا را جستجو کنید..." />
              </div>

              {/* Quick Stats */}
              <div className="flex flex-wrap justify-center gap-6 mt-10 animate-fade-in text-[#847062]">
                <div className="text-center">
                  <p className="text-3xl font-bold text-[#32241b]">{recipes.length}</p>
                  <p className="text-sm text-[#847062]">دستور غذا</p>
                </div>
                <div className="h-12 w-px bg-primary-foreground/20" />
                <div className="text-center">
                  <p className="text-3xl font-bold text-[#32241b]">۳</p>
                  <p className="text-sm text-[#847062]">دسته‌بندی</p>
                </div>
                <div className="h-12 w-px bg-primary-foreground/20" />
                <div className="text-center">
                  <p className="text-3xl font-bold text-[#32241b]">+۱۰۰</p>
                  <p className="text-sm text-[#847062]">کاربر فعال</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave Decoration */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="hsl(var(--background))" />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => <div key={index} className="bg-card rounded-2xl p-6 border border-border card-elevated text-center">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 mb-4">
                  <feature.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>)}
          </div>
        </div>
      </section>

      {/* Recipes Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                دستورهای محبوب
              </h2>
              <p className="text-muted-foreground">
                پرطرفدارترین دستور غذاهای ایرانی
              </p>
            </div>
            <Button variant="outline" asChild>
              <Link to="/recipes">
                مشاهده همه
                <ArrowLeft className="h-4 w-4 mr-2" />
              </Link>
            </Button>
          </div>

          {/* Category Filter */}
          <div className="mb-8">
            <CategoryFilter selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
          </div>

          {/* Recipe Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredRecipes.map(recipe => <RecipeCard key={recipe.id} recipe={recipe} />)}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container">
          <div className="bg-card rounded-3xl p-8 md:p-12 border border-border text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              آماده آشپزی هستید؟
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              با ثبت‌نام در سامانه، دستورهای مورد علاقه خود را ذخیره کنید و به امکانات بیشتر دسترسی داشته باشید
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" variant="hero" asChild>
                <Link to="/register">ثبت‌نام رایگان</Link>
              </Button>
              <Button size="xl" variant="outline" asChild>
                <Link to="/recipes">مشاهده دستورها</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>;
}