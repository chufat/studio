export type IncomeEntry = {
  id: string;
  amount: number;
  date: string;
  source: string;
};

export type ExpenseEntry = {
  id: string;
  amount: number;
  category: 'Professional' | 'Personal';
  date: string;
};

/**
 * Calculates a volatility score (0-100) based on the standard deviation of monthly income.
 */
export function calculateVolatilityScore(incomes: IncomeEntry[]): number {
  if (incomes.length < 2) return 0;
  
  const amounts = incomes.map(i => i.amount);
  const mean = amounts.reduce((a, b) => a + b, 0) / amounts.length;
  const variance = amounts.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / amounts.length;
  const stdDev = Math.sqrt(variance);
  
  // Normalize score: if stdDev is equal to mean, it's very volatile (100)
  // This is a simplified heuristic for freelancers
  const coefficientOfVariation = mean === 0 ? 0 : stdDev / mean;
  const score = Math.min(Math.round(coefficientOfVariation * 100), 100);
  
  return score;
}

/**
 * Calculates financial survival months.
 */
export function calculateSurvivalMonths(totalSavings: number, avgMonthlyExpenses: number): number {
  if (avgMonthlyExpenses <= 0) return 99; // Essentially safe
  return parseFloat((totalSavings / avgMonthlyExpenses).toFixed(1));
}

/**
 * Categorize survival status.
 */
export function getSurvivalStatus(months: number): { label: string; color: string; variant: 'safe' | 'medium' | 'high' } {
  if (months >= 6) return { label: 'Safe', color: 'text-emerald-400', variant: 'safe' };
  if (months >= 3) return { label: 'Medium Risk', color: 'text-amber-400', variant: 'medium' };
  return { label: 'High Risk', color: 'text-rose-400', variant: 'high' };
}

export const formatTND = (amount: number) => {
  return new Intl.NumberFormat('fr-TN', {
    style: 'currency',
    currency: 'TND',
    minimumFractionDigits: 3,
  }).format(amount);
};
