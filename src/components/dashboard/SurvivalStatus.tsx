"use client"

import { Shield, AlertCircle, CheckCircle2 } from 'lucide-react';
import { getSurvivalStatus } from '@/lib/finance-utils';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export function SurvivalStatus({ months }: { months: number }) {
  const status = getSurvivalStatus(months);
  
  const Icon = status.variant === 'safe' ? CheckCircle2 : status.variant === 'medium' ? Shield : AlertCircle;

  return (
    <div className="flex items-center gap-3 px-4 py-1.5 rounded-full bg-secondary/50 border border-border">
      <div className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Survival Buffer</div>
      <Badge variant="outline" className={cn("flex items-center gap-2 py-1 px-3 border-none text-sm font-semibold", status.color)}>
        <Icon className="w-4 h-4" />
        {months} Months ({status.label})
      </Badge>
    </div>
  );
}