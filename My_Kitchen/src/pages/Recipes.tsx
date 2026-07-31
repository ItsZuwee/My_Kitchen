import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { RecipeCard } from '@/components/recipe/RecipeCard';
import { SearchBar } from '@/components/recipe/SearchBar';
import { CategoryFilter } from '@/components/recipe/CategoryFilter';
import { useRecipes } from '@/contexts/RecipesContext';
import { Search } from 'lucide-react';

export default function Recipes() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('category') || 'all'
  );
  const { recipes, getRecipesByCategory } = useRecipes();

  const filteredRecipes = useMemo(() => {
    let recipeList = selectedCategory === 'all' 
      ? recipes 
      : getRecipesByCategory(selectedCategory);
    
    if (searchQuery) {
      recipeList = recipeList.filter(
        recipe =>
          recipe.name.includes(searchQuery) ||
          recipe.description.includes(searchQuery)
      );
    }
    
    return recipeList;
  }, [selectedCategory, searchQuery, recipes, getRecipesByCategory]);

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId);
    if (categoryId === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', categoryId);
    }
    setSearchParams(searchParams);
  };

  return (
    <Layout>
      <div className="container py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            دستور غذاها
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            از میان مجموعه غنی دستور غذاهای ایرانی، غذای مورد علاقه خود را پیدا کنید
          </p>
        </div>

        {/* Search */}
        <div className="max-w-2xl mx-auto mb-8">
          <SearchBar onSearch={setSearchQuery} size="lg" />
        </div>

        {/* Category Filter */}
        <div className="flex justify-center mb-8">
          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={handleCategoryChange}
          />
        </div>

        {/* Results */}
        {filteredRecipes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-secondary mb-4">
              <Search className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              نتیجه‌ای یافت نشد
            </h3>
            <p className="text-muted-foreground">
              دستور غذایی با این مشخصات پیدا نشد. لطفاً جستجوی دیگری امتحان کنید.
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
}
