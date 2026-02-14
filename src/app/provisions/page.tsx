"use client"

import { ProvisioningWidget } from '@/components/dashboard/ProvisioningWidget';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Landmark } from 'lucide-react';

export default function ProvisionsPage() {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
      <div>
        <h2 className="text-3xl font-headline font-bold mb-1">Provisions & Taxes</h2>
        <p className="text-muted-foreground">Estimated fiscal responsibilities for your Tunisian business</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ProvisioningWidget />
        
        <Card className="bg-card/40 border-border">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Landmark className="w-5 h-5 text-accent" />
              <CardTitle>Fiscal Calendar</CardTitle>
            </div>
            <CardDescription>Upcoming Tunisian declarations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/20">
              <div>
                <p className="text-sm font-bold">CNSS Declaration</p>
                <p className="text-xs text-muted-foreground">Q4 2023</p>
              </div>
              <p className="text-xs font-bold text-rose-400">Due Jan 15</p>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/20">
              <div>
                <p className="text-sm font-bold">Income Tax (Acomptes)</p>
                <p className="text-xs text-muted-foreground">Annual 2023</p>
              </div>
              <p className="text-xs font-bold text-emerald-400">Paid</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
