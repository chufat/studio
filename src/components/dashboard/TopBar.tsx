"use client"

import { Search, Bell, User } from 'lucide-react';
import { SurvivalStatus } from './SurvivalStatus';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function TopBar() {
  return (
    <header className="h-20 border-b border-border flex items-center justify-between px-8 bg-background/50 backdrop-blur-md sticky top-0 z-30">
      <div className="flex items-center flex-1 max-w-xl">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input 
            placeholder="Search financial records..." 
            className="pl-10 bg-secondary/30 border-none w-full focus-visible:ring-primary h-10"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <SurvivalStatus months={4.5} />
        
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="w-5 h-5 text-muted-foreground" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-background"></span>
          </Button>
          
          <div className="h-8 w-px bg-border mx-2"></div>
          
          <div className="flex items-center gap-3 pl-2">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold">Ahmed Freelancer</p>
              <p className="text-xs text-muted-foreground">Pro Account</p>
            </div>
            <Avatar className="h-10 w-10 ring-2 ring-primary ring-offset-2 ring-offset-background cursor-pointer">
              <AvatarImage src="https://picsum.photos/seed/user/100/100" />
              <AvatarFallback>AF</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </header>
  );
}