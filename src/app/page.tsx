"use client"

import { Sidebar } from '@/components/dashboard/Sidebar';
import { TopBar } from '@/components/dashboard/TopBar';
import { StatCard } from '@/components/dashboard/StatCard';
import { VolatilityChart } from '@/components/dashboard/VolatilityChart';
import { RunwayMonitor } from '@/components/dashboard/RunwayMonitor';
import { AISavingAdvisor } from '@/components/dashboard/AISavingAdvisor';
import { ProvisioningWidget } from '@/components/dashboard/ProvisioningWidget';
import { HistoryTable } from '@/components/dashboard/HistoryTable';
import { Wallet, LineChart, ShieldCheck, PieChart, PlusCircle } from 'lucide-react';
import { formatTND } from '@/lib/finance-utils';
import { Button } from '@/components/ui/button';

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-background selection:bg-accent selection:text-background">
      <Sidebar />
      
      <main className="flex-1 flex flex-col">
        <TopBar />
        
        <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
          {/* Header Action Section */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-headline font-bold mb-1">Financial Overview</h2>
              <p className="text-muted-foreground">Smart monitoring for your Tunisian freelance business</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" className="border-border hover:bg-secondary">
                Export BI Report
              </Button>
              <Button className="bg-primary hover:bg-primary/90 text-white flex items-center gap-2">
                <PlusCircle className="w-4 h-4" />
                Add Income / Expense
              </Button>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard 
              title="Total Balance" 
              value={formatTND(15420.500)} 
              subValue="Available across 3 accounts"
              icon={Wallet}
              trend="up"
              trendValue="12.5%"
            />
            <StatCard 
              title="Volatility Score" 
              value="35/100" 
              subValue="Moderate Income Variation"
              icon={LineChart}
              trend="down"
              trendValue="4.2%"
              variant="primary"
            />
            <StatCard 
              title="Survival Buffer" 
              value="4.8 Months" 
              subValue="Runway until April 2024"
              icon={ShieldCheck}
              variant="accent"
            />
            <StatCard 
              title="Monthly Reserves" 
              value={formatTND(945.000)} 
              subValue="Social & Tax Provisioning"
              icon={PieChart}
            />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <VolatilityChart />
              <HistoryTable />
            </div>
            
            <div className="space-y-8">
              <RunwayMonitor />
              <AISavingAdvisor />
              <ProvisioningWidget />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}