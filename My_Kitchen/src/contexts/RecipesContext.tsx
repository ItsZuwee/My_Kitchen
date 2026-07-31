import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Recipe, sampleRecipes as initialRecipes, categories } from '@/data/recipes';

interface RecipesContextType {
  recipes: Recipe[];
  addRecipe: (recipe: Omit<Recipe, 'id'>) => void;
  updateRecipe: (id: string, updates: Partial<Recipe>) => void;
  deleteRecipe: (id: string) => void;
  getRecipeById: (id: string) => Recipe | undefined;
  searchRecipes: (query: string) => Recipe[];
  getRecipesByCategory: (categoryId: string) => Recipe[];
  categories: typeof categories;
}

const RecipesContext = createContext<RecipesContextType | undefined>(undefined);

export function RecipesProvider({ children }: { children: ReactNode }) {
  const [recipes, setRecipes] = useState<Recipe[]>(() => {
    const saved = localStorage.getItem('recipes_data');
    return saved ? JSON.parse(saved) : initialRecipes;
  });

  useEffect(() => {
    localStorage.setItem('recipes_data', JSON.stringify(recipes));
  }, [recipes]);

  const addRecipe = (recipe: Omit<Recipe, 'id'>) => {
    const newRecipe: Recipe = {
      ...recipe,
      id: Date.now().toString(),
    };
    setRecipes([...recipes, newRecipe]);
  };

  const updateRecipe = (id: string, updates: Partial<Recipe>) => {
    setRecipes(recipes.map(r => r.id === id ? { ...r, ...updates } : r));
  };

  const deleteRecipe = (id: string) => {
    setRecipes(recipes.filter(r => r.id !== id));
  };

  const getRecipeById = (id: string): Recipe | undefined => {
    return recipes.find(recipe => recipe.id === id);
  };

  const searchRecipes = (query: string): Recipe[] => {
    const lowerQuery = query.toLowerCase();
    return recipes.filter(
      recipe =>
        recipe.name.toLowerCase().includes(lowerQuery) ||
        recipe.description.toLowerCase().includes(lowerQuery) ||
        recipe.category.toLowerCase().includes(lowerQuery)
    );
  };

  const getRecipesByCategory = (categoryId: string): Recipe[] => {
    if (categoryId === 'all') return recipes;
    return recipes.filter(recipe => recipe.category === categoryId);
  };

  return (
    <RecipesContext.Provider
      value={{
        recipes,
        addRecipe,
        updateRecipe,
        deleteRecipe,
        getRecipeById,
        searchRecipes,
        getRecipesByCategory,
        categories,
      }}
    >
      {children}
    </RecipesContext.Provider>
  );
}

export function useRecipes() {
  const context = useContext(RecipesContext);
  if (context === undefined) {
    throw new Error('useRecipes must be used within a RecipesProvider');
  }
  return context;
}
