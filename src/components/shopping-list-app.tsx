'use client';

import { useState, useEffect, useMemo } from 'react';
import { Plus, Trash2, Loader, Sparkles, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ShoppingListItem } from '@/components/shopping-list-item';
import { CategorySpendChart } from '@/components/category-spend-chart';
import { AnimatePresence, motion } from 'framer-motion';
import type { ShoppingItem } from '@/types';
import { CATEGORIES } from '@/lib/constants';
import { Separator } from './ui/separator';
import { categorizeItem } from '@/ai/flows/categorize-item';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { commonItemsMap } from '@/lib/common-items';

export default function ShoppingListApp() {
  const [items, setItems] = useState<ShoppingItem[]>([]);
  const [newItemName, setNewItemName] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedItems = localStorage.getItem('shoppingList');
      if (storedItems) {
        setItems(JSON.parse(storedItems));
      }
    } catch (error) {
      console.error("Failed to parse items from localStorage", error);
      setItems([]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('shoppingList', JSON.stringify(items));
  }, [items]);

  const handleAddItem = async () => {
    const trimmedItemName = newItemName.trim();
    if (trimmedItemName === '' || isAdding) return;
    
    setIsAdding(true);
    let category = CATEGORIES[CATEGORIES.length - 1]; // Default category 'Otros'

    const commonCategory = commonItemsMap.get(trimmedItemName.toLowerCase());

    if (commonCategory) {
      category = commonCategory;
    } else {
      try {
        const result = await categorizeItem({ itemDescription: trimmedItemName });
        category = result.category;
      } catch(e) {
        console.error("Failed to categorize item", e);
        toast({
          title: "Error de IA",
          description: "No se pudo categorizar el producto. Se asignará a 'Otros'.",
          variant: "destructive"
        });
      }
    }

    const newItem: ShoppingItem = {
      id: crypto.randomUUID(),
      name: trimmedItemName,
      completed: false,
      price: 0,
      category: category,
    };
    setItems(prevItems => [newItem, ...prevItems]);
    setNewItemName('');
    setIsAdding(false);
  };

  const handleUpdateItem = (updatedItem: ShoppingItem) => {
    setItems(items.map(item => (item.id === updatedItem.id ? updatedItem : item)));
  };

  const handleDeleteItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };
  
  const handleClearAll = () => {
    setItems([]);
  }

  const { total, completed, totalCost } = useMemo(() => {
    const completedItems = items.filter(item => item.completed);
    return {
      total: items.length,
      completed: completedItems.length,
      totalCost: completedItems.reduce((sum, item) => sum + (item.price || 0), 0),
    };
  }, [items]);

  const sortedItems = useMemo(() => {
    return [...items].sort((a, b) => (a.completed ? 1 : -1) - (b.completed ? 1 : -1) || 0);
  }, [items]);

  return (
    <Card className="w-full max-w-lg mx-auto shadow-2xl shadow-primary/10">
      <CardHeader className="text-center bg-primary text-primary-foreground rounded-t-lg">
        <CardTitle className="text-3xl font-bold flex items-center justify-center gap-3">
          <ShoppingCart className="h-8 w-8" /> Smart-shopper
        </CardTitle>
        <CardDescription className="text-primary-foreground/80 pt-2">
          <span>{total} productos</span> &bull; <span>{completed} comprados</span>
          <div className="text-lg font-bold mt-2 text-white">💰 Total: ${totalCost.toFixed(2)}</div>
        </CardDescription>
      </CardHeader>
      <CardContent className="p-4 sm:p-6">
        <div className="flex gap-2 mb-4">
          <Input
            type="text"
            placeholder="¿Qué necesitas comprar?"
            value={newItemName}
            onChange={(e) => setNewItemName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddItem()}
            className="flex-grow text-base"
            disabled={isAdding}
          />
          <Button onClick={handleAddItem} className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full" size="icon" disabled={isAdding}>
            {isAdding ? <Loader className="h-6 w-6 animate-spin" /> : <Plus className="h-6 w-6" />}
            <span className="sr-only">Añadir producto</span>
          </Button>
        </div>
        
        <div className="space-y-3 min-h-[200px]">
          <AnimatePresence>
          {sortedItems.map(item => (
              <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.3, type: "spring", stiffness: 100 }}
              >
                  <ShoppingListItem
                      item={item}
                      onUpdate={handleUpdateItem}
                      onDelete={handleDeleteItem}
                  />
              </motion.div>
          ))}
          </AnimatePresence>

          {items.length === 0 && !isAdding && (
            <div className="text-center text-muted-foreground py-10">
              <p className="text-5xl mb-4">📝</p>
              <p className="text-lg">Tu lista está vacía.</p>
              <p>¡Agrega algunos productos!</p>
            </div>
          )}
        </div>
      </CardContent>
      {items.length > 0 && (
          <>
            <div className="px-6 pb-6">
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive" className="w-full">
                      <Trash2 className="mr-2 h-4 w-4" /> Limpiar todo
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Esta acción no se puede deshacer. Se eliminarán permanentemente todos los productos de tu lista.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                    <AlertDialogAction onClick={handleClearAll}>Continuar</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
            <Separator />
            <CardContent className="p-4 sm:p-6">
                <h3 className="text-lg font-semibold text-center mb-4">Distribución por Categorías</h3>
                <div className="w-full">
                  <CategorySpendChart items={items} />
                </div>
            </CardContent>
          </>
      )}
    </Card>
  );
}
