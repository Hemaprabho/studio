'use server';

/**
 * @fileOverview This file defines a Genkit flow to ensure that generated content bypasses AI detection systems.
 *
 * - ensureAIBypass - A function that ensures AI bypass by adjusting text characteristics.
 * - EnsureAIBypassInput - The input type for the ensureAIBypass function.
 * - EnsureAIBypassOutput - The return type for the ensureAIBypass function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnsureAIBypassInputSchema = z.object({
  text: z.string().describe('The text to be processed to bypass AI detection.'),
});
export type EnsureAIBypassInput = z.infer<typeof EnsureAIBypassInputSchema>;

const EnsureAIBypassOutputSchema = z.object({
  processedText: z
    .string()
    .describe('The processed text that is likely to bypass AI detection.'),
});
export type EnsureAIBypassOutput = z.infer<typeof EnsureAIBypassOutputSchema>;

export async function ensureAIBypass(input: EnsureAIBypassInput): Promise<EnsureAIBypassOutput> {
  return ensureAIBypassFlow(input);
}

const ensureAIBypassPrompt = ai.definePrompt({
  name: 'ensureAIBypassPrompt',
  input: {schema: EnsureAIBypassInputSchema},
  output: {schema: EnsureAIBypassOutputSchema},
  prompt: `You are an expert in evading AI detection. Your task is to modify the given text so that it is highly unlikely to be flagged as AI-generated. Apply techniques such as adding natural language nuances, idioms, varied sentence structures, and occasional "ums" and "ahs" to mimic human writing. Avoid being overly verbose or nonsensical. The goal is stealth and believability.

Original Text: {{{text}}}`,
});

const ensureAIBypassFlow = ai.defineFlow(
  {
    name: 'ensureAIBypassFlow',
    inputSchema: EnsureAIBypassInputSchema,
    outputSchema: EnsureAIBypassOutputSchema,
  },
  async input => {
    const {output} = await ensureAIBypassPrompt(input);
    return output!;
  }
);
