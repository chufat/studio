"use client"

import { HistoryTable } from '@/components/dashboard/HistoryTable';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

export default function FinancePage() {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-headline font-bold mb-1">Income & Expenses</h2>
          <p className="text-muted-foreground">Manage your detailed financial transactions and revenue streams</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-white flex items-center gap-2">
          <PlusCircle className="w-4 h-4" />
          Log Transaction
        </Button>
      </div>
      
      <div className="space-y-8">
        <HistoryTable />
      </div>
    </div>
  );
}
