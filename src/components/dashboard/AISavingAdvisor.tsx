"use client"

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Sparkles, TrendingUp, Info } from 'lucide-react';
import { personalizedFinancialInsight, PersonalizedFinancialInsightOutput } from '@/ai/flows/personalized-financial-insight-flow';
import { Skeleton } from '@/components/ui/skeleton';
import { formatTND } from '@/lib/finance-utils';

export function AISavingAdvisor() {
  const [insight, setInsight] = useState<PersonalizedFinancialInsightOutput | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchInsight() {
      try {
        const result = await personalizedFinancialInsight({
          volatilityScore: 35,
          totalSavings: 12000,
          averageMonthlyExpenses: 2500,
          currentMonthIncome: 5000
        });
        setInsight(result);
      } catch (error) {
        console.error("Failed to fetch AI insight", error);
      } finally {
        setLoading(false);
      }
    }
    fetchInsight();
  }, []);

  return (
    <Card className="border-none bg-primary/10 backdrop-blur-xl border border-primary/20 shadow-xl overflow-hidden relative">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Sparkles className="w-24 h-24 text-accent" />
      </div>
      
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-accent animate-pulse" />
          <CardTitle className="text-lg font-headline">AI Financial Advisor</CardTitle>
        </div>
        <CardDescription>Hyper-personalized saving strategy</CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider font-bold">Suggested Saving Rate</p>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-headline font-bold text-accent">
                {loading ? <Skeleton className="h-10 w-20" /> : `${insight?.suggestedSavingPercentage}%`}
              </span>
              <span className="text-sm text-muted-foreground">of this month's income</span>
            </div>
          </div>
          <div className="bg-accent/10 p-2 rounded-lg">
            <TrendingUp className="w-6 h-6 text-accent" />
          </div>
        </div>

        <div className="bg-background/40 p-4 rounded-xl border border-white/5 space-y-3 relative z-10">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-accent shrink-0 mt-0.5" />
            <div className="text-sm leading-relaxed text-foreground/90 italic">
              {loading ? (
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-[90%]" />
                  <Skeleton className="h-4 w-[80%]" />
                </div>
              ) : (
                insight?.aiInsight
              )}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
            <span className="text-muted-foreground">Progress towards goal</span>
            <span className="text-accent">65%</span>
          </div>
          <Progress value={65} className="h-2 bg-secondary/50" />
          <p className="text-[10px] text-muted-foreground text-center">Recommended: Save {formatTND(1750)} DT to hit your safety target.</p>
        </div>
      </CardContent>
    </Card>
  );
}