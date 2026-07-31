import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { useAuth } from '@/contexts/AuthContext';
import { useFavorites } from '@/contexts/FavoritesContext';
import { Button } from '@/components/ui/button';
import { 
  User, 
  Heart, 
  Clock, 
  ChefHat, 
  Settings,
  ArrowLeft
} from 'lucide-react';

export default function Dashboard() {
  const { user, isAdmin } = useAuth();
  const { favorites } = useFavorites();

  if (!user) {
    return null;
  }

  const stats = [
    {
      title: 'علاقه‌مندی‌ها',
      value: favorites.length,
      icon: Heart,
      color: 'text-destructive',
      bgColor: 'bg-destructive/10',
      link: '/favorites',
    },
    {
      title: 'دستورهای موجود',
      value: '۸',
      icon: ChefHat,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      link: '/recipes',
    },
    {
      title: 'تاریخ عضویت',
      value: new Date(user.createdAt).toLocaleDateString('fa-IR'),
      icon: Clock,
      color: 'text-success',
      bgColor: 'bg-success/10',
    },
  ];

  return (
    <Layout>
      <div className="container py-8">
        {/* Welcome Section */}
        <div className="bg-card rounded-3xl p-6 md:p-8 border border-border mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl hero-gradient shadow-lg">
              <span className="text-3xl font-bold text-primary-foreground">
                {user.name.charAt(0)}
              </span>
            </div>
            <div className="flex-1">
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                سلام، {user.name}! 👋
              </h1>
              <p className="text-muted-foreground">{user.email}</p>
              <div className="mt-2">
                <span className={`
                  inline-flex items-center px-3 py-1 rounded-full text-sm font-medium
                  ${isAdmin ? 'bg-primary/10 text-primary' : 'bg-secondary text-secondary-foreground'}
                `}>
                  {isAdmin ? 'مدیر سیستم' : 'کاربر عضو'}
                </span>
              </div>
            </div>
            {isAdmin && (
              <Button asChild>
                <Link to="/admin">
                  <Settings className="h-4 w-4 ml-2" />
                  پنل مدیریت
                </Link>
              </Button>
            )}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-6 border border-border card-elevated"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                {stat.link && (
                  <Link 
                    to={stat.link}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <ArrowLeft className="h-5 w-5" />
                  </Link>
                )}
              </div>
              <h3 className="text-muted-foreground text-sm mb-1">{stat.title}</h3>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-card rounded-3xl p-6 md:p-8 border border-border">
          <h2 className="text-xl font-bold text-foreground mb-6">دسترسی سریع</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              to="/recipes"
              className="flex items-center gap-4 p-4 rounded-2xl bg-secondary hover:bg-secondary/80 transition-colors"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <ChefHat className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">جستجوی غذا</h3>
                <p className="text-sm text-muted-foreground">دستور غذا پیدا کنید</p>
              </div>
            </Link>
            
            <Link
              to="/favorites"
              className="flex items-center gap-4 p-4 rounded-2xl bg-secondary hover:bg-secondary/80 transition-colors"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-destructive/10">
                <Heart className="h-6 w-6 text-destructive" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">علاقه‌مندی‌ها</h3>
                <p className="text-sm text-muted-foreground">غذاهای ذخیره شده</p>
              </div>
            </Link>

            <button
              className="flex items-center gap-4 p-4 rounded-2xl bg-secondary hover:bg-secondary/80 transition-colors text-right"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10">
                <User className="h-6 w-6 text-success" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">پروفایل</h3>
                <p className="text-sm text-muted-foreground">ویرایش اطلاعات</p>
              </div>
            </button>

            {isAdmin && (
              <Link
                to="/admin"
                className="flex items-center gap-4 p-4 rounded-2xl bg-secondary hover:bg-secondary/80 transition-colors"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                  <Settings className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground">مدیریت</h3>
                  <p className="text-sm text-muted-foreground">پنل ادمین</p>
                </div>
              </Link>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
