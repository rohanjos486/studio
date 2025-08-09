'use server';

/**
 * @fileOverview Generates a motivational quote with its author and motivational aspects.
 *
 * - generateMotivationalQuote - A function that generates a motivational quote.
 * - MotivationalQuoteInput - The input type for the generateMotivationalQuote function.
 * - MotivationalQuoteOutput - The return type for the generateMotivationalQuote function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MotivationalQuoteInputSchema = z.object({
  seed: z.number().describe('A random number seed to ensure unique quotes.'),
});
export type MotivationalQuoteInput = z.infer<typeof MotivationalQuoteInputSchema>;

const MotivationalQuoteOutputSchema = z.object({
  quote: z.string().describe('The motivational quote.'),
  author: z.string().describe('The author of the quote.'),
  aspects: z.array(z.string()).describe('Motivational aspects of the quote (e.g., overcoming obstacles, achieving goals).'),
});
export type MotivationalQuoteOutput = z.infer<typeof MotivationalQuoteOutputSchema>;

export async function generateMotivationalQuote(input: MotivationalQuoteInput): Promise<MotivationalQuoteOutput> {
  return generateMotivationalQuoteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'motivationalQuotePrompt',
  input: {schema: MotivationalQuoteInputSchema},
  output: {schema: MotivationalQuoteOutputSchema},
  prompt: `You are a motivational quote generator. Your task is to generate a unique motivational quote, along with the author's name and motivational aspects.  The aspects must be one or more of the following categories: overcoming obstacles, achieving goals, building self-confidence, perseverance, or positive thinking.  Use the seed value to create a different quote each time.

Seed: {{{seed}}}

Output the response as a JSON object with the following structure:
{
  "quote": "The motivational quote",
  "author": "The author of the quote",
  "aspects": ["motivational aspect 1", "motivational aspect 2"]
}
`,
});

const generateMotivationalQuoteFlow = ai.defineFlow(
  {
    name: 'generateMotivationalQuoteFlow',
    inputSchema: MotivationalQuoteInputSchema,
    outputSchema: MotivationalQuoteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
