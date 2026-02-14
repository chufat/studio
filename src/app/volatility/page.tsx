"use client"

import { VolatilityChart } from '@/components/dashboard/VolatilityChart';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Info } from 'lucide-react';

export default function VolatilityPage() {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
      <div>
        <h2 className="text-3xl font-headline font-bold mb-1">Volatility Engine</h2>
        <p className="text-muted-foreground">Advanced analysis of your freelance income stability</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <VolatilityChart />
        </div>
        
        <Card className="bg-card/40 backdrop-blur-xl border-border">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Info className="w-5 h-5 text-accent" />
              <CardTitle className="text-lg">Risk Assessment</CardTitle>
            </div>
            <CardDescription>How volatility affects your planning</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 rounded-lg bg-secondary/30 border border-white/5">
              <p className="text-sm leading-relaxed">
                Your current score of <span className="text-accent font-bold">35/100</span> indicates 
                moderate volatility. This is typical for freelancers with 2-3 recurring clients.
              </p>
            </div>
            <div className="text-xs text-muted-foreground space-y-2">
              <p>• 0-20: Stable (Employee-like)</p>
              <p>• 21-50: Moderate (Standard Freelance)</p>
              <p>• 51-100: High (Project-based/Cyclical)</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
