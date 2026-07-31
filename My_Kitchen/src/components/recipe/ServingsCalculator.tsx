import { Button } from '@/components/ui/button';
import { Minus, Plus, Users } from 'lucide-react';

interface ServingsCalculatorProps {
  servings: number;
  originalServings: number;
  onServingsChange: (servings: number) => void;
}

export function ServingsCalculator({ 
  servings, 
  originalServings, 
  onServingsChange 
}: ServingsCalculatorProps) {
  const decrease = () => {
    if (servings > 1) {
      onServingsChange(servings - 1);
    }
  };

  const increase = () => {
    if (servings < 20) {
      onServingsChange(servings + 1);
    }
  };

  return (
    <div className="flex items-center gap-4 p-4 bg-secondary rounded-2xl">
      <div className="flex items-center gap-2 text-muted-foreground">
        <Users className="h-5 w-5" />
        <span className="font-medium">تعداد نفرات:</span>
      </div>
      
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="icon"
          onClick={decrease}
          disabled={servings <= 1}
          className="h-9 w-9 rounded-lg"
        >
          <Minus className="h-4 w-4" />
        </Button>
        
        <span className="text-xl font-bold text-primary min-w-[3rem] text-center">
          {servings}
        </span>
        
        <Button
          variant="outline"
          size="icon"
          onClick={increase}
          disabled={servings >= 20}
          className="h-9 w-9 rounded-lg"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      {servings !== originalServings && (
        <span className="text-sm text-muted-foreground">
          (اصلی: {originalServings} نفر)
        </span>
      )}
    </div>
  );
}
