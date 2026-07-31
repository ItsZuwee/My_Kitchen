import { Link } from 'react-router-dom';
import { ChefHat, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-secondary/50 border-t border-border mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl hero-gradient">
                <ChefHat className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">آشپزخانه من</span>
            </div>
            <p className="text-muted-foreground text-sm">
              سامانه جستجو و مدیریت دستور پخت غذا
              <br />
              بهترین دستورهای غذای ایرانی
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">دسترسی سریع</h3>
            <nav className="flex flex-col gap-2">
              <Link to="/" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                صفحه اصلی
              </Link>
              <Link to="/recipes" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                دستور غذاها
              </Link>
              <Link to="/login" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                ورود به حساب
              </Link>
              <Link to="/register" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                ثبت‌نام
              </Link>
            </nav>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">دسته‌بندی‌ها</h3>
            <nav className="flex flex-col gap-2">
              <Link to="/recipes?category=appetizer" className="text-muted-foreground hover:text-primary transition-colors text-sm flex items-center gap-2">
                <span>🥗</span>
                پیش‌غذا
              </Link>
              <Link to="/recipes?category=main" className="text-muted-foreground hover:text-primary transition-colors text-sm flex items-center gap-2">
                <span>🍖</span>
                غذای اصلی
              </Link>
              <Link to="/recipes?category=dessert" className="text-muted-foreground hover:text-primary transition-colors text-sm flex items-center gap-2">
                <span>🍰</span>
                دسر
              </Link>
            </nav>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © ۱۴۰۴ آشپزخانه من. تمامی حقوق محفوظ است.
          </p>
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            ساخته شده با <Heart className="h-4 w-4 text-destructive fill-destructive" /> در ایران
          </p>
        </div>
      </div>
    </footer>
  );
}
