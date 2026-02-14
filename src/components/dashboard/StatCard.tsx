"use client"

import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string;
  subValue: string;
  trend?: 'up' | 'down';
  trendValue?: string;
  icon: LucideIcon;
  variant?: 'default' | 'accent' | 'primary';
}

export function StatCard({ title, value, subValue, trend, trendValue, icon: Icon, variant = 'default' }: StatCardProps) {
  return (
    <Card className={cn(
      "border-none overflow-hidden group transition-all duration-300 hover:scale-[1.02]",
      variant === 'default' && "bg-card/40 backdrop-blur-xl shadow-2xl",
      variant === 'accent' && "bg-accent/10 border border-accent/20",
      variant === 'primary' && "bg-primary/10 border border-primary/20"
    )}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{title}</p>
            <h3 className="text-3xl font-headline font-bold">{value}</h3>
            <p className="text-xs text-muted-foreground font-medium">{subValue}</p>
          </div>
          <div className={cn(
            "p-3 rounded-2xl transition-all duration-500",
            variant === 'default' ? "bg-secondary text-accent group-hover:bg-accent group-hover:text-background" : "bg-background/50 text-accent"
          )}>
            <Icon className="w-6 h-6" />
          </div>
        </div>
        
        {trendValue && (
          <div className="mt-4 flex items-center gap-2">
            <div className={cn(
              "flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold",
              trend === 'up' ? "bg-emerald-500/20 text-emerald-400" : "bg-rose-500/20 text-rose-400"
            )}>
              {trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {trendValue}
            </div>
            <span className="text-[10px] text-muted-foreground">vs. last month</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}