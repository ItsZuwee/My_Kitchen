import { ReviewForm } from './ReviewForm';
import { ReviewList } from './ReviewList';
import { StarRating } from './StarRating';
import { useReviews } from '@/contexts/ReviewsContext';
import { Star, MessageSquare } from 'lucide-react';

interface RecipeReviewsProps {
  recipeId: string;
}

export function RecipeReviews({ recipeId }: RecipeReviewsProps) {
  const { getRecipeReviews, getAverageRating } = useReviews();
  const reviews = getRecipeReviews(recipeId);
  const averageRating = getAverageRating(recipeId);

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="bg-card rounded-3xl p-6 border border-border">
        <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
          <MessageSquare className="h-6 w-6 text-primary" />
          نظرات و امتیازها
        </h2>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="h-16 w-16 rounded-2xl bg-amber-500/10 flex items-center justify-center">
              <Star className="h-8 w-8 text-amber-500 fill-amber-500" />
            </div>
            <div>
              <p className="text-3xl font-bold text-foreground">
                {averageRating > 0 ? averageRating : '—'}
              </p>
              <p className="text-sm text-muted-foreground">از ۵</p>
            </div>
          </div>
          
          <div className="h-12 w-px bg-border" />
          
          <div>
            <p className="text-2xl font-bold text-foreground">{reviews.length}</p>
            <p className="text-sm text-muted-foreground">نظر</p>
          </div>
          
          {averageRating > 0 && (
            <>
              <div className="h-12 w-px bg-border" />
              <StarRating rating={Math.round(averageRating)} size="lg" />
            </>
          )}
        </div>
      </div>

      {/* Review Form */}
      <ReviewForm recipeId={recipeId} />

      {/* Reviews List */}
      <ReviewList recipeId={recipeId} />
    </div>
  );
}
