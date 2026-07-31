import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { RecipeCard } from '@/components/recipe/RecipeCard';
import { useFavorites } from '@/contexts/FavoritesContext';
import { sampleRecipes } from '@/data/recipes';
import { Button } from '@/components/ui/button';
import { Heart, Search } from 'lucide-react';

export default function Favorites() {
  const { favorites } = useFavorites();
  
  const favoriteRecipes = sampleRecipes.filter(recipe => 
    favorites.includes(recipe.id)
  );

  return (
    <Layout>
      <div className="container py-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl hero-gradient">
            <Heart className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">
              علاقه‌مندی‌های من
            </h1>
            <p className="text-muted-foreground">
              {favoriteRecipes.length} دستور غذا ذخیره شده
            </p>
          </div>
        </div>

        {/* Results */}
        {favoriteRecipes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favoriteRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-secondary mb-4">
              <Heart className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              لیست علاقه‌مندی‌ها خالی است
            </h3>
            <p className="text-muted-foreground mb-6">
              دستور غذاهای مورد علاقه خود را با کلیک روی آیکون قلب ذخیره کنید
            </p>
            <Button asChild>
              <Link to="/recipes">
                <Search className="h-4 w-4 ml-2" />
                مشاهده دستور غذاها
              </Link>
            </Button>
          </div>
        )}
      </div>
    </Layout>
  );
}
