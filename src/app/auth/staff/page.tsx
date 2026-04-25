
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Briefcase, Lock, User, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function StaffLogin() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulated login delay
    setTimeout(() => {
      router.push('/dashboard/admin');
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="absolute top-10 left-10">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex gap-0.5">
            <div className="w-2 h-7 bg-primary rounded-full" />
            <div className="w-2 h-7 bg-destructive rounded-full" />
            <div className="w-2 h-7 bg-google-yellow rounded-full" />
            <div className="w-2 h-7 bg-accent rounded-full" />
          </div>
          <span className="text-xl font-black tracking-tighter text-slate-900 ml-1">QueueSmart</span>
        </Link>
      </div>

      <Card className="w-full max-w-md border-none shadow-2xl rounded-[2.5rem] overflow-hidden bg-white">
        <CardHeader className="p-10 pb-2 text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mx-auto mb-6">
            <Briefcase className="w-8 h-8" />
          </div>
          <CardTitle className="text-3xl font-black text-slate-900 tracking-tight">Staff Portal</CardTitle>
          <CardDescription className="font-bold text-slate-500 mt-2">
            Enter your credentials to manage center operations.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-10 pt-6">
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Username / Email</Label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input 
                  required
                  placeholder="admin_victoria" 
                  className="pl-10 h-14 rounded-2xl border-slate-200 focus:ring-primary font-bold"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Password</Label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input 
                  required
                  type="password" 
                  placeholder="••••••••" 
                  className="pl-10 h-14 rounded-2xl border-slate-200 focus:ring-primary font-bold"
                />
              </div>
            </div>
            <Button 
              type="submit"
              disabled={isLoading}
              className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-black rounded-2xl shadow-xl shadow-primary/20 active:scale-95 transition-all text-lg"
            >
              {isLoading ? "Authenticating..." : <div className="flex items-center gap-2">Sign In <ArrowRight className="w-5 h-5" /></div>}
            </Button>
          </form>
          
          <div className="mt-8 text-center">
            <Link href="/" className="text-xs font-black text-slate-400 hover:text-primary transition-colors">
              Return to Citizen Portal
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
