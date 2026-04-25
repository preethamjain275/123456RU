
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { User, ShieldCheck, ArrowRight, PlayCircle } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from '@/hooks/use-toast';

export default function CitizenLogin() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      router.push('/dashboard/citizen');
      toast({ title: "Welcome back!", description: "Logged in as Arjun Sharma." });
    }, 800);
  };

  const handleDemoMode = () => {
    setIsLoading(true);
    setTimeout(() => {
      router.push('/dashboard/citizen');
      toast({ title: "Demo Mode Active", description: "Exploring as a guest citizen." });
    }, 500);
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
          <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mx-auto mb-6">
            <User className="w-8 h-8" />
          </div>
          <CardTitle className="text-3xl font-black text-slate-900 tracking-tight">Citizen Portal</CardTitle>
          <CardDescription className="font-bold text-slate-500 mt-2">
            Access smart queueing and AI service tools.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-10 pt-6 space-y-4">
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Phone Number / Aadhar ID</Label>
              <Input 
                required
                placeholder="+91 XXXXX XXXXX" 
                className="h-14 rounded-2xl border-slate-200 focus:ring-primary font-bold"
              />
            </div>
            <Button 
              type="submit"
              disabled={isLoading}
              className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-black rounded-2xl shadow-xl shadow-primary/20 active:scale-95 transition-all text-lg"
            >
              {isLoading ? "Signing in..." : <div className="flex items-center gap-2">Get OTP <ArrowRight className="w-5 h-5" /></div>}
            </Button>
          </form>
          
          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-slate-100" /></div>
            <div className="relative flex justify-center text-[10px] uppercase font-black text-slate-300 bg-white px-4">or</div>
          </div>

          <Button 
            variant="outline"
            onClick={handleDemoMode}
            className="w-full h-14 border-2 border-slate-100 hover:bg-slate-50 text-slate-600 font-black rounded-2xl active:scale-95 transition-all flex items-center gap-2"
          >
            <PlayCircle className="w-5 h-5 text-accent" /> Try Demo Mode
          </Button>
          
          <div className="pt-6 text-center">
            <Link href="/auth/staff" className="text-xs font-black text-slate-400 hover:text-primary transition-colors flex items-center justify-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Staff Member? Login here
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
