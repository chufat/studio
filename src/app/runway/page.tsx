"use client"

import { RunwayMonitor } from '@/components/dashboard/RunwayMonitor';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck } from 'lucide-react';

export default function RunwayPage() {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
      <div>
        <h2 className="text-3xl font-headline font-bold mb-1">Runway Monitor</h2>
        <p className="text-muted-foreground">Track your financial survival capacity and safety buffers</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <RunwayMonitor />
        
        <div className="space-y-8">
          <Card className="bg-card/40 border-border">
            <CardHeader>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-accent" />
                <CardTitle>Survival Scenarios</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Minimal Expenses (Survival)</span>
                  <span className="font-bold text-accent">6.2 Months</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-accent w-[60%]" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Standard Lifestyle</span>
                  <span className="font-bold text-primary">4.8 Months</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-[48%]" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
