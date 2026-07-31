import { Review } from '@/contexts/ReviewsContext';
import { StarRating } from './StarRating';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useReviews } from '@/contexts/ReviewsContext';
import { User, Trash2, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';

interface ReviewListProps {
  recipeId: string;
}

export function ReviewList({ recipeId }: ReviewListProps) {
  const { user } = useAuth();
  const { getRecipeReviews, deleteReview } = useReviews();
  const reviews = getRecipeReviews(recipeId);

  const handleDelete = (reviewId: string) => {
    deleteReview(reviewId);
    toast.success('نظر شما حذف شد');
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('fa-IR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(date);
  };

  if (reviews.length === 0) {
    return (
      <div className="bg-secondary/50 rounded-2xl p-8 text-center">
        <MessageCircle className="h-12 w-12 text-muted-foreground/50 mx-auto mb-3" />
        <p className="text-muted-foreground">
          هنوز نظری برای این دستور غذا ثبت نشده است
        </p>
        <p className="text-sm text-muted-foreground/70 mt-1">
          اولین نفری باشید که نظر می‌دهد!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <article
          key={review.id}
          className="bg-card rounded-2xl p-5 border border-border"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium text-foreground">{review.userName}</p>
                <p className="text-xs text-muted-foreground">
                  {formatDate(review.createdAt)}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <StarRating rating={review.rating} size="sm" />
              {user?.id === review.userId && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDelete(review.id)}
                  className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
          <p className="mt-3 text-foreground leading-relaxed">
            {review.comment}
          </p>
        </article>
      ))}
    </div>
  );
}
