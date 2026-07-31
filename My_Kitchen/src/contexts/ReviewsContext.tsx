import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';

export interface Review {
  id: string;
  recipeId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: Date;
}

interface ReviewsContextType {
  reviews: Review[];
  addReview: (recipeId: string, rating: number, comment: string) => void;
  getRecipeReviews: (recipeId: string) => Review[];
  getAverageRating: (recipeId: string) => number;
  getUserReview: (recipeId: string) => Review | undefined;
  deleteReview: (reviewId: string) => void;
}

const ReviewsContext = createContext<ReviewsContextType | undefined>(undefined);

const STORAGE_KEY = 'recipe_reviews';

export function ReviewsProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    const savedReviews = localStorage.getItem(STORAGE_KEY);
    if (savedReviews) {
      const parsed = JSON.parse(savedReviews).map((r: Review) => ({
        ...r,
        createdAt: new Date(r.createdAt)
      }));
      setReviews(parsed);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
  }, [reviews]);

  const addReview = (recipeId: string, rating: number, comment: string) => {
    if (!user) return;

    // Remove existing review from same user for same recipe
    const filtered = reviews.filter(
      r => !(r.recipeId === recipeId && r.userId === user.id)
    );

    const newReview: Review = {
      id: Date.now().toString(),
      recipeId,
      userId: user.id,
      userName: user.name,
      rating,
      comment,
      createdAt: new Date()
    };

    setReviews([newReview, ...filtered]);
  };

  const getRecipeReviews = (recipeId: string) => {
    return reviews
      .filter(r => r.recipeId === recipeId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  };

  const getAverageRating = (recipeId: string) => {
    const recipeReviews = reviews.filter(r => r.recipeId === recipeId);
    if (recipeReviews.length === 0) return 0;
    const sum = recipeReviews.reduce((acc, r) => acc + r.rating, 0);
    return Math.round((sum / recipeReviews.length) * 10) / 10;
  };

  const getUserReview = (recipeId: string) => {
    if (!user) return undefined;
    return reviews.find(r => r.recipeId === recipeId && r.userId === user.id);
  };

  const deleteReview = (reviewId: string) => {
    if (!user) return;
    setReviews(reviews.filter(r => !(r.id === reviewId && r.userId === user.id)));
  };

  return (
    <ReviewsContext.Provider
      value={{
        reviews,
        addReview,
        getRecipeReviews,
        getAverageRating,
        getUserReview,
        deleteReview
      }}
    >
      {children}
    </ReviewsContext.Provider>
  );
}

export function useReviews() {
  const context = useContext(ReviewsContext);
  if (context === undefined) {
    throw new Error('useReviews must be used within a ReviewsProvider');
  }
  return context;
}
