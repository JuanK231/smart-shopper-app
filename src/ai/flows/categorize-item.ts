// This file is machine-generated - edit at your own risk.

'use server';

/**
 * @fileOverview Provides a function to categorize a shopping list item based on its description.
 *
 * - categorizeItem - A function that determines the category of an item.
 * - CategorizeItemInput - The input type for the categorizeItem function.
 * - CategorizeItemOutput - The return type for the categorizeItem function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { CATEGORIES } from '@/lib/constants';


const CategorizeItemInputSchema = z.object({
  itemDescription: z
    .string()
    .describe('The description of the item to categorize.'),
});
export type CategorizeItemInput = z.infer<typeof CategorizeItemInputSchema>;

const CategorizeItemOutputSchema = z.object({
  category: z.enum(CATEGORIES).describe('The most appropriate category for the item.'),
});
export type CategorizeItemOutput = z.infer<typeof CategorizeItemOutputSchema>;

export async function categorizeItem(input: CategorizeItemInput): Promise<CategorizeItemOutput> {
  return categorizeItemFlow(input);
}

const prompt = ai.definePrompt({
  name: 'categorizeItemPrompt',
  input: {schema: CategorizeItemInputSchema},
  output: {schema: CategorizeItemOutputSchema},
  prompt: `You are an expert at categorizing shopping list items. Based on the item description, choose the most appropriate category from the available options.

Item: {{{itemDescription}}}

Categories:
{{#each @item.output.schema.shape.category.options}}
- {{{this}}}
{{/each}}

Choose the best category for the item.`,
});

const categorizeItemFlow = ai.defineFlow(
  {
    name: 'categorizeItemFlow',
    inputSchema: CategorizeItemInputSchema,
    outputSchema: CategorizeItemOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
