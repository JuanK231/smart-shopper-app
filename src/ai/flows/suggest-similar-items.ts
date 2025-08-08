// This file is machine-generated - edit at your own risk.

'use server';

/**
 * @fileOverview Provides suggestions for similar items based on a given item description.
 *
 * - suggestSimilarItems - A function that suggests similar items or alternative brands.
 * - SuggestSimilarItemsInput - The input type for the suggestSimilarItems function.
 * - SuggestSimilarItemsOutput - The return type for the suggestSimilarItems function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestSimilarItemsInputSchema = z.object({
  itemDescription: z
    .string()
    .describe('The description of the item for which to find similar suggestions.'),
});
export type SuggestSimilarItemsInput = z.infer<typeof SuggestSimilarItemsInputSchema>;

const SuggestSimilarItemsOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('A list of similar items or alternative brands.'),
});
export type SuggestSimilarItemsOutput = z.infer<typeof SuggestSimilarItemsOutputSchema>;

export async function suggestSimilarItems(input: SuggestSimilarItemsInput): Promise<SuggestSimilarItemsOutput> {
  return suggestSimilarItemsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestSimilarItemsPrompt',
  input: {schema: SuggestSimilarItemsInputSchema},
  output: {schema: SuggestSimilarItemsOutputSchema},
  prompt: `Suggest similar items or alternative brands for the following item description:

{{{itemDescription}}}

Return a list of suggestions.`,
});

const suggestSimilarItemsFlow = ai.defineFlow(
  {
    name: 'suggestSimilarItemsFlow',
    inputSchema: SuggestSimilarItemsInputSchema,
    outputSchema: SuggestSimilarItemsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
