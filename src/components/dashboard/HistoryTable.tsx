"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { formatTND } from "@/lib/finance-utils";
import { MoreVertical, ExternalLink } from 'lucide-react';

const history = [
  { id: '1', amount: 4500, date: '2023-11-20', source: 'Upwork Project', status: 'Completed' },
  { id: '2', amount: 1200, date: '2023-11-15', source: 'Local Client A', status: 'Completed' },
  { id: '3', amount: 500, date: '2023-11-10', source: 'Consultation Fee', status: 'Completed' },
  { id: '4', amount: 2800, date: '2023-10-28', source: 'Direct Contract', status: 'Completed' },
];

export function HistoryTable() {
  return (
    <Card className="border-none bg-card/40 backdrop-blur-xl shadow-2xl col-span-3">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-lg font-headline">Recent Income Streams</CardTitle>
          <CardDescription>Manage your latest payouts and revenue sources</CardDescription>
        </div>
        <button className="text-xs font-bold text-accent uppercase tracking-widest hover:underline flex items-center gap-2">
          View All Transactions <ExternalLink className="w-3 h-3" />
        </button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-border">
              <TableHead className="text-muted-foreground font-bold uppercase text-[10px] tracking-widest">Date</TableHead>
              <TableHead className="text-muted-foreground font-bold uppercase text-[10px] tracking-widest">Source</TableHead>
              <TableHead className="text-muted-foreground font-bold uppercase text-[10px] tracking-widest">Status</TableHead>
              <TableHead className="text-right text-muted-foreground font-bold uppercase text-[10px] tracking-widest">Amount</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {history.map((item) => (
              <TableRow key={item.id} className="border-border hover:bg-secondary/20 transition-colors">
                <TableCell className="font-medium text-muted-foreground">{new Date(item.date).toLocaleDateString()}</TableCell>
                <TableCell className="font-semibold">{item.source}</TableCell>
                <TableCell>
                  <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-400 border-none font-bold text-[10px]">
                    {item.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right font-bold text-accent">{formatTND(item.amount)}</TableCell>
                <TableCell>
                  <button className="text-muted-foreground hover:text-foreground">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}