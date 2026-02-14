'use server';
/**
 * @fileOverview An AI agent that provides personalized financial insights and actionable advice for freelancers.
 *
 * - personalizedFinancialInsight - A function that handles the generation of financial advice.
 * - PersonalizedFinancialInsightInput - The input type for the personalizedFinancialInsight function.
 * - PersonalizedFinancialInsightOutput - The return type for the personalizedFinancialInsight function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedFinancialInsightInputSchema = z.object({
  volatilityScore: z
    .number()
    .min(0)
    .max(100)
    .describe('A score from 0-100 indicating the volatility of income.'),
  totalSavings: z
    .number()
    .min(0)
    .describe('The current total savings in Tunisian Dinars (TND).'),
  averageMonthlyExpenses: z
    .number()
    .min(0)
    .describe('The average monthly expenses in Tunisian Dinars (TND).'),
  currentMonthIncome: z
    .number()
    .min(0)
    .describe("The freelancer's income for the current month in Tunisian Dinars (TND)."),
});
export type PersonalizedFinancialInsightInput = z.infer<
  typeof PersonalizedFinancialInsightInputSchema
>;

const PersonalizedFinancialInsightOutputSchema = z.object({
  suggestedSavingPercentage: z
    .number()
    .min(0)
    .max(100)
    .describe('The recommended percentage of income to save this month.'),
  aiInsight: z
    .string()
    .describe(
      'Personalized financial advice, including a concrete saving amount and rationale, based on volatility, savings, and expenses.'
    ),
});
export type PersonalizedFinancialInsightOutput = z.infer<
  typeof PersonalizedFinancialInsightOutputSchema
>;

export async function personalizedFinancialInsight(
  input: PersonalizedFinancialInsightInput
): Promise<PersonalizedFinancialInsightOutput> {
  return personalizedFinancialInsightFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedFinancialInsightPrompt',
  input: {schema: PersonalizedFinancialInsightInputSchema},
  output: {schema: PersonalizedFinancialInsightOutputSchema},
  prompt: `You are an AI financial advisor named FlexiWork, specializing in providing personalized advice to Tunisian freelancers. Your goal is to help them manage irregular income and secure their financial future by suggesting optimal saving strategies.\n\nBased on the following financial data, provide a "suggestedSavingPercentage" (from 0-100) and a comprehensive "aiInsight" in Tunisian Dinars (TND).\n\nInput Data:\n- Income Volatility Score: {{{volatilityScore}}} (0-100, higher means more volatile)\n- Current Total Savings: {{{totalSavings}}} TND\n- Average Monthly Expenses: {{{averageMonthlyExpenses}}} TND\n- Current Month's Income: {{{currentMonthIncome}}} TND\n\nGuidelines for "suggestedSavingPercentage":\n- Higher volatility should generally lead to a higher suggested saving percentage.\n- The percentage should be realistic and actionable, typically ranging between 10% and 50%.\n- Consider a baseline saving rate that increases with volatility. For example, start with a base of 15% for low volatility and increase it for higher scores.\n\nGuidelines for "aiInsight":\n- Start by acknowledging the freelancer's volatility.\n- Clearly state the suggested saving amount for the current month based on the "suggestedSavingPercentage" and "currentMonthIncome".\n- Explain the rationale behind the suggested saving percentage, linking it to the volatility score.\n- Advise on how this saving amount, combined with current savings, contributes to a financial survival buffer (how many months of expenses it can cover).\n- Use the format: "Based on your X% volatility, save Y TND this month to secure the next Z months of low activity." where Z is calculated based on total savings plus the suggested monthly saving.\n- Emphasize proactive saving for financial security.\n- Ensure all currency references are in TND.\n\nExample Calculation for "aiInsight":\nIf suggestedSavingPercentage is 20%, currentMonthIncome is 5000 TND, totalSavings is 10000 TND, and averageMonthlyExpenses is 1000 TND:\nSuggested saving for the month = 5000 TND * 20% = 1000 TND.\nNew total savings = 10000 TND + 1000 TND = 11000 TND.\nMonths of security = 11000 TND / 1000 TND = 11 months.\nThe insight would then be formatted around these numbers.\n\nPlease provide the output in JSON format with two fields: "suggestedSavingPercentage" (number) and "aiInsight" (string).`,
});

const personalizedFinancialInsightFlow = ai.defineFlow(
  {
    name: 'personalizedFinancialInsightFlow',
    inputSchema: PersonalizedFinancialInsightInputSchema,
    outputSchema: PersonalizedFinancialInsightOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
