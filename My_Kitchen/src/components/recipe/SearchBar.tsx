import { useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  className?: string;
  size?: 'default' | 'lg';
}

export function SearchBar({ 
  onSearch, 
  placeholder = 'جستجوی دستور غذا...', 
  className = '',
  size = 'default'
}: SearchBarProps) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className={`relative ${className}`}>
      <div className="relative flex items-center">
        <Input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className={`
            input-persian pl-12 pr-12 border-2 border-border focus:border-primary
            ${size === 'lg' ? 'h-14 text-lg rounded-2xl' : 'h-11 rounded-xl'}
          `}
        />
        <Search className="absolute right-4 h-5 w-5 text-muted-foreground pointer-events-none" />
        <Button 
          type="submit" 
          size={size === 'lg' ? 'lg' : 'default'}
          className={`absolute left-1.5 ${size === 'lg' ? 'h-11 rounded-xl' : 'h-8 rounded-lg'}`}
        >
          جستجو
        </Button>
      </div>
    </form>
  );
}
