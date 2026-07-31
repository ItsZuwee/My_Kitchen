import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { useAuth } from '@/contexts/AuthContext';
import { useRecipes } from '@/contexts/RecipesContext';
import { useUsers, ManagedUser } from '@/contexts/UsersContext';
import { Recipe } from '@/data/recipes';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { RecipeFormDialog } from '@/components/admin/RecipeFormDialog';
import { UserFormDialog } from '@/components/admin/UserFormDialog';
import { DeleteConfirmDialog } from '@/components/admin/DeleteConfirmDialog';
import { 
  Settings, 
  ChefHat, 
  Users, 
  Plus, 
  Edit2, 
  Trash2,
  Search,
  ArrowRight
} from 'lucide-react';
import { toast } from 'sonner';

export default function Admin() {
  const { isAdmin, isAuthenticated } = useAuth();
  const { recipes, addRecipe, updateRecipe, deleteRecipe, categories } = useRecipes();
  const { users, addUser, updateUser, deleteUser } = useUsers();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'recipes' | 'users'>('recipes');
  
  // Recipe dialogs
  const [recipeDialogOpen, setRecipeDialogOpen] = useState(false);
  const [recipeDialogMode, setRecipeDialogMode] = useState<'add' | 'edit'>('add');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | undefined>();
  const [deleteRecipeDialogOpen, setDeleteRecipeDialogOpen] = useState(false);
  const [recipeToDelete, setRecipeToDelete] = useState<string | null>(null);
  
  // User dialogs
  const [userDialogOpen, setUserDialogOpen] = useState(false);
  const [userDialogMode, setUserDialogMode] = useState<'add' | 'edit'>('add');
  const [selectedUser, setSelectedUser] = useState<ManagedUser | undefined>();
  const [deleteUserDialogOpen, setDeleteUserDialogOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<string | null>(null);

  if (!isAuthenticated || !isAdmin) {
    return <Navigate to="/login" replace />;
  }

  const filteredRecipes = recipes.filter(recipe =>
    recipe.name.includes(searchQuery) || recipe.description.includes(searchQuery)
  );

  const filteredUsers = users.filter(user =>
    user.name.includes(searchQuery) || user.email.includes(searchQuery)
  );

  // Recipe handlers
  const handleAddRecipe = () => {
    setSelectedRecipe(undefined);
    setRecipeDialogMode('add');
    setRecipeDialogOpen(true);
  };

  const handleEditRecipe = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
    setRecipeDialogMode('edit');
    setRecipeDialogOpen(true);
  };

  const handleSaveRecipe = (data: Omit<Recipe, 'id'> | Partial<Recipe>) => {
    if (recipeDialogMode === 'add') {
      addRecipe(data as Omit<Recipe, 'id'>);
      toast.success('دستور غذا با موفقیت اضافه شد');
    } else if (selectedRecipe) {
      updateRecipe(selectedRecipe.id, data);
      toast.success('دستور غذا با موفقیت ویرایش شد');
    }
  };

  const handleDeleteRecipeClick = (id: string) => {
    setRecipeToDelete(id);
    setDeleteRecipeDialogOpen(true);
  };

  const confirmDeleteRecipe = () => {
    if (recipeToDelete) {
      deleteRecipe(recipeToDelete);
      toast.success('دستور غذا با موفقیت حذف شد');
      setRecipeToDelete(null);
    }
  };

  // User handlers
  const handleAddUser = () => {
    setSelectedUser(undefined);
    setUserDialogMode('add');
    setUserDialogOpen(true);
  };

  const handleEditUser = (user: ManagedUser) => {
    setSelectedUser(user);
    setUserDialogMode('edit');
    setUserDialogOpen(true);
  };

  const handleSaveUser = (data: Omit<ManagedUser, 'id' | 'createdAt'>) => {
    if (userDialogMode === 'add') {
      const success = addUser(data);
      if (success) {
        toast.success('کاربر با موفقیت اضافه شد');
      } else {
        toast.error('این ایمیل قبلاً ثبت شده است');
      }
    } else if (selectedUser) {
      const updateData = data.password ? data : { ...data, password: selectedUser.password };
      updateUser(selectedUser.id, updateData);
      toast.success('کاربر با موفقیت ویرایش شد');
    }
  };

  const handleDeleteUserClick = (id: string) => {
    if (id === '1') {
      toast.error('امکان حذف مدیر اصلی وجود ندارد');
      return;
    }
    setUserToDelete(id);
    setDeleteUserDialogOpen(true);
  };

  const confirmDeleteUser = () => {
    if (userToDelete) {
      const success = deleteUser(userToDelete);
      if (success) {
        toast.success('کاربر با موفقیت حذف شد');
      }
      setUserToDelete(null);
    }
  };

  return (
    <Layout>
      <div className="container py-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <Link 
            to="/dashboard" 
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowRight className="h-5 w-5" />
          </Link>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl hero-gradient">
            <Settings className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">
              پنل مدیریت
            </h1>
            <p className="text-muted-foreground">
              مدیریت دستورهای غذا و کاربران
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-card rounded-2xl p-6 border border-border">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                <ChefHat className="h-7 w-7 text-primary" />
              </div>
              <div>
                <p className="text-muted-foreground text-sm">تعداد دستور غذا</p>
                <p className="text-3xl font-bold text-foreground">{recipes.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-2xl p-6 border border-border">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-success/10">
                <Users className="h-7 w-7 text-success" />
              </div>
              <div>
                <p className="text-muted-foreground text-sm">تعداد کاربران</p>
                <p className="text-3xl font-bold text-foreground">{users.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('recipes')}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all
              ${activeTab === 'recipes' 
                ? 'hero-gradient text-primary-foreground' 
                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'}
            `}
          >
            <ChefHat className="h-4 w-4" />
            دستورهای غذا
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all
              ${activeTab === 'users' 
                ? 'hero-gradient text-primary-foreground' 
                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'}
            `}
          >
            <Users className="h-4 w-4" />
            کاربران
          </button>
        </div>

        {/* Content */}
        <div className="bg-card rounded-3xl border border-border overflow-hidden">
          {activeTab === 'recipes' ? (
            <>
              {/* Recipes Toolbar */}
              <div className="p-4 border-b border-border flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="جستجوی دستور غذا..."
                    className="input-persian pr-10"
                  />
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                </div>
                <Button onClick={handleAddRecipe}>
                  <Plus className="h-4 w-4 ml-2" />
                  افزودن دستور جدید
                </Button>
              </div>

              {/* Recipes Table */}
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-right">تصویر</TableHead>
                      <TableHead className="text-right">نام غذا</TableHead>
                      <TableHead className="text-right">دسته‌بندی</TableHead>
                      <TableHead className="text-right">سختی</TableHead>
                      <TableHead className="text-right">عملیات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredRecipes.map((recipe) => {
                      const category = categories.find(c => c.id === recipe.category);
                      return (
                        <TableRow key={recipe.id}>
                          <TableCell>
                            <img
                              src={recipe.image}
                              alt={recipe.name}
                              className="h-12 w-16 object-cover rounded-lg"
                            />
                          </TableCell>
                          <TableCell className="font-medium">{recipe.name}</TableCell>
                          <TableCell>
                            {category && `${category.icon} ${category.name}`}
                          </TableCell>
                          <TableCell>{recipe.difficulty}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Button 
                                variant="ghost" 
                                size="icon"
                                onClick={() => handleEditRecipe(recipe)}
                              >
                                <Edit2 className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="icon"
                                onClick={() => handleDeleteRecipeClick(recipe.id)}
                                className="text-destructive hover:text-destructive"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </>
          ) : (
            <>
              {/* Users Toolbar */}
              <div className="p-4 border-b border-border flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="جستجوی کاربر..."
                    className="input-persian pr-10"
                  />
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                </div>
                <Button onClick={handleAddUser}>
                  <Plus className="h-4 w-4 ml-2" />
                  افزودن کاربر جدید
                </Button>
              </div>

              {/* Users Table */}
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-right">نام</TableHead>
                      <TableHead className="text-right">ایمیل</TableHead>
                      <TableHead className="text-right">نقش</TableHead>
                      <TableHead className="text-right">تاریخ عضویت</TableHead>
                      <TableHead className="text-right">عملیات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell className="font-medium">{user.name}</TableCell>
                        <TableCell dir="ltr" className="text-right">{user.email}</TableCell>
                        <TableCell>
                          <span className={`
                            inline-flex items-center px-2 py-1 rounded-full text-xs font-medium
                            ${user.role === 'admin' ? 'bg-primary/10 text-primary' : 'bg-secondary text-secondary-foreground'}
                          `}>
                            {user.role === 'admin' ? 'مدیر' : 'کاربر'}
                          </span>
                        </TableCell>
                        <TableCell>{user.createdAt}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button 
                              variant="ghost" 
                              size="icon"
                              onClick={() => handleEditUser(user)}
                            >
                              <Edit2 className="h-4 w-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="icon"
                              onClick={() => handleDeleteUserClick(user.id)}
                              className="text-destructive hover:text-destructive"
                              disabled={user.id === '1'}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Dialogs */}
      <RecipeFormDialog
        open={recipeDialogOpen}
        onOpenChange={setRecipeDialogOpen}
        recipe={selectedRecipe}
        onSave={handleSaveRecipe}
        mode={recipeDialogMode}
      />

      <UserFormDialog
        open={userDialogOpen}
        onOpenChange={setUserDialogOpen}
        user={selectedUser}
        onSave={handleSaveUser}
        mode={userDialogMode}
      />

      <DeleteConfirmDialog
        open={deleteRecipeDialogOpen}
        onOpenChange={setDeleteRecipeDialogOpen}
        onConfirm={confirmDeleteRecipe}
        title="حذف دستور غذا"
        description="آیا مطمئن هستید که می‌خواهید این دستور غذا را حذف کنید؟ این عمل قابل بازگشت نیست."
      />

      <DeleteConfirmDialog
        open={deleteUserDialogOpen}
        onOpenChange={setDeleteUserDialogOpen}
        onConfirm={confirmDeleteUser}
        title="حذف کاربر"
        description="آیا مطمئن هستید که می‌خواهید این کاربر را حذف کنید؟ این عمل قابل بازگشت نیست."
      />
    </Layout>
  );
}
