"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function SettingsPage() {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
      <div>
        <h2 className="text-3xl font-headline font-bold mb-1">Settings</h2>
        <p className="text-muted-foreground">Configure your account and financial parameters</p>
      </div>
      
      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="bg-secondary/30 mb-8">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="financial">Financial Configuration</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>
        
        <TabsContent value="profile" className="space-y-8">
          <Card className="bg-card/40 border-border max-w-2xl">
            <CardHeader>
              <CardTitle>Business Identity</CardTitle>
              <CardDescription>Personal and professional information for reports</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" defaultValue="Ahmed" className="bg-secondary/30 border-none" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" defaultValue="Freelancer" className="bg-secondary/30 border-none" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" defaultValue="ahmed@flexiflow.tn" className="bg-secondary/30 border-none" />
              </div>
              <Button className="bg-primary text-white">Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="financial" className="space-y-8">
          <Card className="bg-card/40 border-border max-w-2xl">
            <CardHeader>
              <CardTitle>Tax & CNSS Parameters</CardTitle>
              <CardDescription>Adjust rates used for automated provisioning estimates</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="space-y-1 flex-1">
                    <Label>Income Tax Rate (%)</Label>
                    <p className="text-xs text-muted-foreground">Standard for Regime Reel in Tunisia</p>
                  </div>
                  <Input type="number" defaultValue="15" className="bg-secondary/30 border-none w-24 text-right" />
                </div>
                <div className="flex items-center justify-between gap-4">
                  <div className="space-y-1 flex-1">
                    <Label>CNSS Rate (%)</Label>
                    <p className="text-xs text-muted-foreground">Social security contribution percentage</p>
                  </div>
                  <Input type="number" defaultValue="7" className="bg-secondary/30 border-none w-24 text-right" />
                </div>
              </div>
              <Button className="bg-primary text-white">Update Rates</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
