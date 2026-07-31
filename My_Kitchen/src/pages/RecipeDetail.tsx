import { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { ServingsCalculator } from '@/components/recipe/ServingsCalculator';
import { RecipeReviews } from '@/components/recipe/RecipeReviews';
import { Button } from '@/components/ui/button';
import { useRecipes } from '@/contexts/RecipesContext';
import { useAuth } from '@/contexts/AuthContext';
import { useFavorites } from '@/contexts/FavoritesContext';
import { 
  Clock, 
  Users, 
  ChefHat, 
  Heart, 
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Share2,
  Printer
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

export default function RecipeDetail() {
  const { id } = useParams<{ id: string }>();
  const { getRecipeById, categories } = useRecipes();
  const recipe = getRecipeById(id || '');
  const { isAuthenticated } = useAuth();
  const { isFavorite, toggleFavorite } = useFavorites();
  const navigate = useNavigate();
  
  const [servings, setServings] = useState(recipe?.servings || 4);
  const favorite = recipe ? isFavorite(recipe.id) : false;

  const scaledIngredients = useMemo(() => {
    if (!recipe) return [];
    const scale = servings / recipe.servings;
    return recipe.ingredients.map(ing => ({
      ...ing,
      amount: Math.round(ing.amount * scale * 100) / 100
    }));
  }, [recipe, servings]);

  const handleFavoriteClick = () => {
    if (!isAuthenticated) {
      toast.error('برای افزودن به علاقه‌مندی‌ها ابتدا وارد شوید');
      navigate('/login');
      return;
    }
    if (recipe) {
      toggleFavorite(recipe.id);
      toast.success(favorite ? 'از علاقه‌مندی‌ها حذف شد' : 'به علاقه‌مندی‌ها اضافه شد');
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: recipe?.name,
        text: recipe?.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('لینک کپی شد');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (!recipe) {
    return (
      <Layout>
        <div className="container py-16 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">
            دستور غذا یافت نشد
          </h1>
          <Button asChild>
            <Link to="/recipes">بازگشت به لیست</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const category = categories.find(c => c.id === recipe.category);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'آسان':
        return 'bg-success/10 text-success';
      case 'متوسط':
        return 'bg-primary/10 text-primary';
      case 'سخت':
        return 'bg-destructive/10 text-destructive';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <Layout>
      <div className="container py-8">
        {/* Back Button */}
        <Link 
          to="/recipes" 
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-6 transition-colors"
        >
          <ArrowRight className="h-4 w-4" />
          بازگشت به لیست
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Hero Image */}
            <div className="relative aspect-video rounded-3xl overflow-hidden">
              <img
                src={recipe.image}
                alt={recipe.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
              
              {/* Actions */}
              <div className="absolute top-4 left-4 flex gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleFavoriteClick}
                  className={cn(
                    "h-11 w-11 rounded-full bg-card/80 backdrop-blur-sm hover:bg-card shadow-md",
                    favorite && "text-destructive"
                  )}
                >
                  <Heart className={cn("h-5 w-5", favorite && "fill-current")} />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleShare}
                  className="h-11 w-11 rounded-full bg-card/80 backdrop-blur-sm hover:bg-card shadow-md"
                >
                  <Share2 className="h-5 w-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handlePrint}
                  className="h-11 w-11 rounded-full bg-card/80 backdrop-blur-sm hover:bg-card shadow-md"
                >
                  <Printer className="h-5 w-5" />
                </Button>
              </div>

              {/* Title Overlay */}
              <div className="absolute bottom-0 right-0 left-0 p-6">
                <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-2">
                  {recipe.name}
                </h1>
                <p className="text-primary-foreground/80 text-lg">
                  {recipe.description}
                </p>
              </div>
            </div>

            {/* Meta Info */}
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-xl">
                <Clock className="h-5 w-5 text-primary" />
                <span className="text-foreground">
                  آماده‌سازی: {recipe.prepTime} دقیقه
                </span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-xl">
                <Clock className="h-5 w-5 text-primary" />
                <span className="text-foreground">
                  پخت: {recipe.cookTime} دقیقه
                </span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-xl">
                <Users className="h-5 w-5 text-primary" />
                <span className="text-foreground">{recipe.servings} نفر</span>
              </div>
              <div className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-xl",
                getDifficultyColor(recipe.difficulty)
              )}>
                <ChefHat className="h-5 w-5" />
                <span>{recipe.difficulty}</span>
              </div>
              {category && (
                <div className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-xl">
                  <span>{category.icon}</span>
                  <span className="text-foreground">{category.name}</span>
                </div>
              )}
            </div>

            {/* Instructions */}
            <div className="bg-card rounded-3xl p-6 border border-border">
              <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                <ChefHat className="h-6 w-6 text-primary" />
                مراحل پخت
              </h2>
              <ol className="space-y-4">
                {recipe.instructions.map((step, index) => (
                  <li key={index} className="flex gap-4">
                    <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full hero-gradient text-primary-foreground font-bold text-sm">
                      {index + 1}
                    </div>
                    <p className="text-foreground pt-1">{step}</p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Tips */}
            {recipe.tips && recipe.tips.length > 0 && (
              <div className="bg-primary/5 rounded-3xl p-6 border border-primary/20">
                <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <Lightbulb className="h-6 w-6 text-primary" />
                  نکات آشپزی
                </h2>
                <ul className="space-y-3">
                  {recipe.tips.map((tip, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Reviews Section */}
            <RecipeReviews recipeId={recipe.id} />
          </div>

          {/* Sidebar - Ingredients */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Servings Calculator */}
              <ServingsCalculator
                servings={servings}
                originalServings={recipe.servings}
                onServingsChange={setServings}
              />

              {/* Ingredients */}
              <div className="bg-card rounded-3xl p-6 border border-border">
                <h2 className="text-xl font-bold text-foreground mb-6">
                  مواد اولیه
                </h2>
                <ul className="space-y-3">
                  {scaledIngredients.map((ingredient, index) => (
                    <li 
                      key={index} 
                      className="flex items-center justify-between py-2 border-b border-border last:border-0"
                    >
                      <span className="text-foreground">{ingredient.name}</span>
                      <span className="text-primary font-medium">
                        {ingredient.amount} {ingredient.unit}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              {!isAuthenticated && (
                <div className="bg-secondary rounded-3xl p-6 text-center">
                  <p className="text-foreground mb-4">
                    برای ذخیره دستور غذا در علاقه‌مندی‌ها وارد شوید
                  </p>
                  <Button asChild className="w-full">
                    <Link to="/login">ورود به حساب</Link>
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
