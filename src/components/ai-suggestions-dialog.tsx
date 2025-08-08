'use client';

import { useState, useEffect } from 'react';
import { suggestSimilarItems } from '@/ai/flows/suggest-similar-items';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Skeleton } from './ui/skeleton';
import { Badge } from './ui/badge';

interface AiSuggestionsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  itemName: string;
}

export function AiSuggestionsDialog({ open, onOpenChange, itemName }: AiSuggestionsDialogProps) {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open && itemName) {
      const fetchSuggestions = async () => {
        setLoading(true);
        setError(null);
        setSuggestions([]);
        try {
          const result = await suggestSimilarItems({ itemDescription: itemName });
          setSuggestions(result.suggestions);
        } catch (e) {
          setError('Could not fetch suggestions. Please try again.');
          console.error(e);
        } finally {
          setLoading(false);
        }
      };
      fetchSuggestions();
    }
  }, [open, itemName]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>AI Suggestions for "{itemName}"</DialogTitle>
          <DialogDescription>
            Here are some similar items or alternative brands you might consider.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          {loading && (
            <div className="space-y-2">
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-4/5" />
              <Skeleton className="h-8 w-full" />
            </div>
          )}
          {error && <p className="text-destructive">{error}</p>}
          {!loading && !error && suggestions.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion, index) => (
                <Badge key={index} variant="secondary" className="text-base px-3 py-1">
                  {suggestion}
                </Badge>
              ))}
            </div>
          )}
           {!loading && !error && suggestions.length === 0 && (
             <p className="text-muted-foreground text-center">No suggestions found.</p>
           )}
        </div>
        <DialogFooter>
          <Button onClick={() => onOpenChange(false)}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
