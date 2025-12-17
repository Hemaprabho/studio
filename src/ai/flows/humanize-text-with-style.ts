'use server';
/**
 * @fileOverview An AI agent that humanizes text while adopting a specific writing style.
 *
 * - humanizeTextWithStyle - A function that handles the text humanization process with style imitation.
 * - HumanizeTextWithStyleInput - The input type for the humanizeTextWithStyle function.
 * - HumanizeTextWithStyleOutput - The return type for the humanizeTextWithStyle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HumanizeTextWithStyleInputSchema = z.object({
  inputText: z
    .string()
    .describe('The input text to be humanized.'),
  styleReferenceText: z
    .string()
    .describe('Reference text demonstrating the desired writing style to emulate.'),
});
export type HumanizeTextWithStyleInput = z.infer<typeof HumanizeTextWithStyleInputSchema>;

const HumanizeTextWithStyleOutputSchema = z.object({
  humanizedText: z.string().describe('The humanized text with the adopted writing style.'),
});
export type HumanizeTextWithStyleOutput = z.infer<typeof HumanizeTextWithStyleOutputSchema>;

export async function humanizeTextWithStyle(input: HumanizeTextWithStyleInput): Promise<HumanizeTextWithStyleOutput> {
  return humanizeTextWithStyleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'humanizeTextWithStylePrompt',
  input: {schema: HumanizeTextWithStyleInputSchema},
  output: {schema: HumanizeTextWithStyleOutputSchema},
  prompt: `You are an expert AI text transformer, adept at humanizing robotic text while adopting a specific writing style.

  Your goal is to rewrite the input text to sound more natural and authentic, mimicking the style of the provided reference text.

  Input Text: {{{inputText}}}

  Reference Text (Style Guide): {{{styleReferenceText}}}

  Rewrite the input text in the style of the reference text. Ensure the output sounds human and authentic.
  `, // Ensure valid Handlebars.
});

const humanizeTextWithStyleFlow = ai.defineFlow(
  {
    name: 'humanizeTextWithStyleFlow',
    inputSchema: HumanizeTextWithStyleInputSchema,
    outputSchema: HumanizeTextWithStyleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
