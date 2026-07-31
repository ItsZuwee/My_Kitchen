import { Link } from 'react-router-dom';
import { Recipe } from '@/data/recipes';
import { useAuth } from '@/contexts/AuthContext';
import { useFavorites } from '@/contexts/FavoritesContext';
import { Button } from '@/components/ui/button';
import { Heart, Clock, Users, ChefHat } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RecipeCardProps {
  recipe: Recipe;
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  const { isAuthenticated } = useAuth();
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(recipe.id);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isAuthenticated) {
      toggleFavorite(recipe.id);
    }
  };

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
    <Link to={`/recipe/${recipe.id}`}>
      <article className="group bg-card rounded-2xl overflow-hidden card-elevated border border-border">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={recipe.image}
            alt={recipe.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          
          {/* Favorite Button */}
          {isAuthenticated && (
            <Button
              variant="ghost"
              size="icon"
              onClick={handleFavoriteClick}
              className={cn(
                "absolute top-3 left-3 h-10 w-10 rounded-full bg-card/80 backdrop-blur-sm hover:bg-card shadow-md",
                favorite && "text-destructive"
              )}
            >
              <Heart className={cn("h-5 w-5", favorite && "fill-current")} />
            </Button>
          )}

          {/* Difficulty Badge */}
          <div className={cn(
            "absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-medium",
            getDifficultyColor(recipe.difficulty)
          )}>
            {recipe.difficulty}
          </div>
        </div>

        {/* Content */}
        <div className="p-4 space-y-3">
          <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors line-clamp-1">
            {recipe.name}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {recipe.description}
          </p>

          {/* Meta */}
          <div className="flex items-center justify-between pt-2 border-t border-border">
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>{recipe.cookTime + recipe.prepTime} دقیقه</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Users className="h-4 w-4" />
              <span>{recipe.servings} نفر</span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
