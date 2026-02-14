"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Landmark, Calculator, ArrowRight, Wallet } from 'lucide-react';
import { formatTND } from "@/lib/finance-utils";

export function ProvisioningWidget() {
  const currentIncome = 5000;
  const cnssRate = 0.07; // Approx for some regimes
  const taxRate = 0.15; // Placeholder
  const provisioningTotal = currentIncome * (cnssRate + taxRate);

  return (
    <Card className="border-none bg-card/40 backdrop-blur-xl shadow-2xl">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Landmark className="w-5 h-5 text-accent" />
          <CardTitle className="text-lg font-headline">Tunisian Tax Provisioning</CardTitle>
        </div>
        <CardDescription>Monthly estimated social & tax reserves</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="p-4 bg-secondary/30 rounded-xl border border-white/5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Est. CNSS Provision (7%)</span>
            <span className="font-bold">{formatTND(currentIncome * cnssRate)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Income Tax Reserve (15%)</span>
            <span className="font-bold">{formatTND(currentIncome * taxRate)}</span>
          </div>
          <div className="h-px bg-border my-3"></div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-accent">Total Monthly Reserve</span>
            <span className="text-xl font-bold text-accent">{formatTND(provisioningTotal)}</span>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <button className="flex items-center justify-between p-3 rounded-lg bg-primary hover:bg-primary/80 transition-all text-white font-medium group text-sm">
            <div className="flex items-center gap-2">
              <Wallet className="w-4 h-4" />
              <span>Transfer to Reserve Account</span>
            </div>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
          <button className="flex items-center justify-center gap-2 p-3 rounded-lg border border-border hover:bg-secondary transition-all text-sm font-medium">
            <Calculator className="w-4 h-4" />
            <span>Recalculate for Régime Forfaitaire</span>
          </button>
        </div>

        <p className="text-[10px] text-center text-muted-foreground italic">
          Disclaimer: This is an estimation. Consult a Tunisian chartered accountant for official declarations.
        </p>
      </CardContent>
    </Card>
  );
}