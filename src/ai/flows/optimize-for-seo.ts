'use server';

/**
 * @fileOverview Rewrites content in a human-like style while preserving SEO keywords.
 *
 * - optimizeForSeo - A function that optimizes content for SEO.
 * - OptimizeForSeoInput - The input type for the optimizeForSeo function.
 * - OptimizeForSeoOutput - The return type for the optimizeForSeo function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeForSeoInputSchema = z.object({
  content: z.string().describe('The content to be optimized for SEO.'),
  keywords: z.string().describe('The SEO keywords to preserve in the content.'),
});
export type OptimizeForSeoInput = z.infer<typeof OptimizeForSeoInputSchema>;

const OptimizeForSeoOutputSchema = z.object({
  optimizedContent: z
    .string() // Changed from z.string()
    .describe('The content optimized for SEO with preserved keywords.'),
});
export type OptimizeForSeoOutput = z.infer<typeof OptimizeForSeoOutputSchema>;

export async function optimizeForSeo(input: OptimizeForSeoInput): Promise<OptimizeForSeoOutput> {
  return optimizeForSeoFlow(input);
}

const optimizeForSeoPrompt = ai.definePrompt({
  name: 'optimizeForSeoPrompt',
  input: {schema: OptimizeForSeoInputSchema},
  output: {schema: OptimizeForSeoOutputSchema},
  prompt: `Rewrite the following content in a human-like style, while preserving the following SEO keywords: {{{keywords}}}.\n\nContent: {{{content}}}`,
});

const optimizeForSeoFlow = ai.defineFlow(
  {
    name: 'optimizeForSeoFlow',
    inputSchema: OptimizeForSeoInputSchema,
    outputSchema: OptimizeForSeoOutputSchema,
  },
  async input => {
    const {output} = await optimizeForSeoPrompt(input);
    return output!;
  }
);
