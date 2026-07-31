import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { StarRating } from './StarRating';
import { useReviews } from '@/contexts/ReviewsContext';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';
import { MessageSquarePlus, Edit } from 'lucide-react';

interface ReviewFormProps {
  recipeId: string;
}

export function ReviewForm({ recipeId }: ReviewFormProps) {
  const { isAuthenticated } = useAuth();
  const { addReview, getUserReview } = useReviews();
  const existingReview = getUserReview(recipeId);
  
  const [rating, setRating] = useState(existingReview?.rating || 0);
  const [comment, setComment] = useState(existingReview?.comment || '');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (rating === 0) {
      toast.error('لطفاً امتیاز خود را انتخاب کنید');
      return;
    }

    if (comment.trim().length < 10) {
      toast.error('نظر شما باید حداقل ۱۰ کاراکتر باشد');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API delay
    setTimeout(() => {
      addReview(recipeId, rating, comment.trim());
      toast.success(existingReview ? 'نظر شما بروزرسانی شد' : 'نظر شما ثبت شد');
      setIsSubmitting(false);
      if (!existingReview) {
        setRating(0);
        setComment('');
      }
    }, 500);
  };

  if (!isAuthenticated) {
    return (
      <div className="bg-secondary rounded-2xl p-6 text-center">
        <MessageSquarePlus className="h-10 w-10 text-primary mx-auto mb-3" />
        <p className="text-foreground mb-4">
          برای ثبت نظر و امتیاز، ابتدا وارد حساب کاربری خود شوید
        </p>
        <Button asChild>
          <Link to="/login">ورود به حساب</Link>
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-6 border border-border space-y-4">
      <div className="flex items-center gap-2">
        {existingReview ? (
          <Edit className="h-5 w-5 text-primary" />
        ) : (
          <MessageSquarePlus className="h-5 w-5 text-primary" />
        )}
        <h3 className="font-bold text-foreground">
          {existingReview ? 'ویرایش نظر شما' : 'ثبت نظر جدید'}
        </h3>
      </div>

      <div className="space-y-2">
        <label className="text-sm text-foreground">امتیاز شما:</label>
        <StarRating
          rating={rating}
          interactive
          size="lg"
          onRatingChange={setRating}
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm text-foreground">نظر شما:</label>
        <Textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="تجربه خود از این غذا را بنویسید..."
          className="min-h-[100px] resize-none"
          maxLength={500}
        />
        <p className="text-xs text-muted-foreground text-left">
          {comment.length}/500
        </p>
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? 'در حال ثبت...' : existingReview ? 'بروزرسانی نظر' : 'ثبت نظر'}
      </Button>
    </form>
  );
}
