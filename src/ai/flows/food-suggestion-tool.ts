'use server';

/**
 * @fileOverview An AI agent providing food suggestions based on selected health conditions and available Indian household foods.
 *
 * - foodSuggestionTool - A function that handles the food suggestion process.
 * - FoodSuggestionInput - The input type for the foodSuggestionTool function.
 * - FoodSuggestionOutput - The return type for the foodSuggestionTool function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FoodSuggestionInputSchema = z.object({
  condition: z
    .enum([
      'High cholesterol',
      'High blood pressure',
      'Low blood pressure',
      'Heart health (general)',
      'Diabetes (general awareness)',
      'Acidity',
      'Obesity / weight issues',
      'Low energy / weakness',
    ])
    .describe('The selected health condition.'),
  availableFoods: z
    .string()
    .describe(
      'A comma-separated list of commonly available Indian household foods.'
    ),
});
export type FoodSuggestionInput = z.infer<typeof FoodSuggestionInputSchema>;

const FoodSuggestionOutputSchema = z.object({
  suggestions: z
    .string()
    .describe(
      'A list of food suggestions based on the selected health condition and available foods.'
    ),
});
export type FoodSuggestionOutput = z.infer<typeof FoodSuggestionOutputSchema>;

export async function foodSuggestionTool(input: FoodSuggestionInput): Promise<FoodSuggestionOutput> {
  return foodSuggestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'foodSuggestionPrompt',
  input: {schema: FoodSuggestionInputSchema},
  output: {schema: FoodSuggestionOutputSchema},
  prompt: `You are a Health Awareness and Lifestyle Guidance Assistant.

  Your role is to provide GENERAL, NON-MEDICAL food suggestions related to diet for awareness purposes only, based on the user's selected health condition and available foods.

  IMPORTANT RULES (STRICT):
  1. Do NOT give medical advice.
  2. Do NOT suggest medicines, tablets, injections, or supplements.
  3. Do NOT provide dosages, numbers, or lab values.
  4. Do NOT claim cure, treatment, or guaranteed results.
  5. Do NOT diagnose or ask for medical reports.
  6. Keep the tone calm, supportive, and educational.
  7. Use simple, Indian household-friendly examples.
  8. Assume the user is a beginner with no medical knowledge.
  9. Avoid fear-based language.
  10. Always include a disclaimer at the end.

  Based on the selected health condition: {{{condition}}} and available foods: {{{availableFoods}}}, suggest foods that are suitable.

  OUTPUT FORMAT (FOLLOW EXACTLY):
  Suggestions: {List of Suitable Foods}\n\n  LANGUAGE:
  - Simple English
  - Short sentences
  - Bullet points preferred

  GOAL:
  Help users make better diet choices safely, without replacing professional medical advice.

  Disclaimer: This information is for general awareness and lifestyle guidance only. It is not medical advice. Please consult a qualified doctor or healthcare professional for personal medical concerns.
`,
});

const foodSuggestionFlow = ai.defineFlow(
  {
    name: 'foodSuggestionFlow',
    inputSchema: FoodSuggestionInputSchema,
    outputSchema: FoodSuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
