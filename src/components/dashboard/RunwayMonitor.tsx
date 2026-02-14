"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Shield, AlertTriangle, CheckCircle2, MoreHorizontal } from 'lucide-react';
import { formatTND } from "@/lib/finance-utils";

export function RunwayMonitor() {
  const survivalMonths = 4.8;
  const percentage = (survivalMonths / 12) * 100; // Assuming 12 months is the "Perfect" goal
  
  return (
    <Card className="border-none bg-card/40 backdrop-blur-xl shadow-2xl overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="space-y-1">
          <CardTitle className="text-lg font-headline">Financial Runway</CardTitle>
          <CardDescription>Your business survival capacity</CardDescription>
        </div>
        <MoreHorizontal className="w-5 h-5 text-muted-foreground cursor-pointer" />
      </CardHeader>
      
      <CardContent className="pt-6">
        <div className="flex flex-col items-center justify-center relative py-4">
          {/* Custom SVG Gauge */}
          <svg className="w-48 h-48 -rotate-90">
            <circle
              cx="96"
              cy="96"
              r="80"
              stroke="currentColor"
              strokeWidth="12"
              fill="transparent"
              className="text-secondary"
            />
            <circle
              cx="96"
              cy="96"
              r="80"
              stroke="currentColor"
              strokeWidth="12"
              fill="transparent"
              strokeDasharray={502.4}
              strokeDashoffset={502.4 * (1 - Math.min(percentage, 100) / 100)}
              strokeLinecap="round"
              className="text-primary transition-all duration-1000 ease-out"
            />
            <circle
              cx="96"
              cy="96"
              r="80"
              stroke="currentColor"
              strokeWidth="12"
              fill="transparent"
              strokeDasharray={502.4}
              strokeDashoffset={502.4 * (1 - Math.min(percentage, 100) / 100)}
              strokeLinecap="round"
              className="text-accent/40 blur-sm"
            />
          </svg>
          
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-5xl font-headline font-bold">{survivalMonths}</span>
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-widest">Months</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-8">
          <div className="bg-secondary/30 p-4 rounded-xl">
            <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider mb-1">Total Savings</p>
            <p className="text-lg font-bold">{formatTND(12450)}</p>
          </div>
          <div className="bg-secondary/30 p-4 rounded-xl">
            <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider mb-1">Avg. Expenses</p>
            <p className="text-lg font-bold">{formatTND(2600)}</p>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-3 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
          <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
          <p className="text-xs leading-tight text-amber-200">
            Your runway is in the "Medium Risk" zone. Save at least <span className="font-bold">5,000 DT</span> more to reach "Safe" zone (6+ months).
          </p>
        </div>
      </CardContent>
    </Card>
  );
}