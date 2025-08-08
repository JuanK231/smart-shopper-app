'use client';

import { Trash2, DollarSign, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { ShoppingItem } from '@/types';
import { CATEGORIES } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

interface ShoppingListItemProps {
  item: ShoppingItem;
  onUpdate: (item: ShoppingItem) => void;
  onDelete: (id: string) => void;
}

export function ShoppingListItem({ item, onUpdate, onDelete }: ShoppingListItemProps) {
  const [price, setPrice] = useState(item.price > 0 ? item.price.toString() : '');
  const [isSuggestionsOpen, setIsSuggestionsOpen] = useState(false);

  const handleToggle = () => {
    onUpdate({ ...item, completed: !item.completed });
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPrice(e.target.value);
  };
  
  const handlePriceBlur = () => {
    const newPrice = parseFloat(price);
    onUpdate({ ...item, price: isNaN(newPrice) ? 0 : newPrice });
  };

  const handleCategoryChange = (category: string) => {
    onUpdate({ ...item, category });
  };

  return (
    <>
      <div
        className={cn(
          'flex flex-col gap-2 rounded-lg border p-3 transition-all duration-300',
          item.completed ? 'bg-primary/10 border-primary/20' : 'bg-card'
        )}
      >
        <div className="flex items-center gap-3">
          <Checkbox
            id={`item-${item.id}`}
            checked={item.completed}
            onCheckedChange={handleToggle}
            className="h-5 w-5"
          />
          <label
            htmlFor={`item-${item.id}`}
            className={cn(
              'flex-grow text-lg font-medium transition-all',
              item.completed && 'line-through text-muted-foreground'
            )}
          >
            {item.name}
          </label>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-destructive/70 hover:text-destructive"
            onClick={() => onDelete(item.id)}
          >
            <Trash2 className="h-5 w-5" />
            <span className="sr-only">Delete Item</span>
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-2 pl-8">
            <div className="relative">
                <DollarSign className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    type="number"
                    placeholder="Precio"
                    value={price}
                    onChange={handlePriceChange}
                    onBlur={handlePriceBlur}
                    className="pl-8 h-9"
                    step="0.01"
                    min="0"
                />
            </div>
          <Select value={item.category} onValueChange={handleCategoryChange}>
            <SelectTrigger className="w-full h-9">
              <SelectValue placeholder="Categoría" />
            </SelectTrigger>
            <SelectContent>
              {CATEGORIES.map(cat => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </>
  );
}