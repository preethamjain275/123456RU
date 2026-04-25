
"use client"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { LogIn, MapPin, Ticket, Clock, CheckCircle2, Sparkles, Menu, ShieldCheck, Zap, BrainCircuit } from 'lucide-react'
import Link from 'next/link'
import { Footer } from '@/components/layout/Footer'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { useLanguage } from '@/components/providers/LanguageProvider'
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher'
import { PlaceHolderImages } from '@/lib/placeholder-images'

export function LandingPage() {
  const [mounted, setMounted] = useState(false)
  const { t } = useLanguage()

  const queueImage = PlaceHolderImages.find(img => img.id === 'people-queue')?.imageUrl || 'https://images.unsplash.com/photo-1541178735423-479332dfa93b?q=80&w=2070&auto=format&fit=crop'

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const NavItems = () => (
    <>
      <Link href="/" className="hover:text-primary transition-colors">Home</Link>
      <Link href="/dashboard/citizen" className="hover:text-primary transition-colors">{t('findCenters')}</Link>
      <Link href="/dashboard/admin" className="text-slate-400 hover:text-primary transition-colors">{t('staffDashboard')}</Link>
    </>
  )

  const Logo = () => (
    <div className="flex items-center gap-3">
      <div className="flex gap-1">
         <div className="w-1.5 h-6 bg-primary rounded-full" />
         <div className="w-1.5 h-6 bg-destructive rounded-full" />
         <div className="w-1.5 h-6 bg-google-yellow rounded-full" />
         <div className="w-1.5 h-6 bg-accent rounded-full" />
      </div>
      <span className="text-slate-900 text-xl font-black tracking-tighter ml-1">QueueSmart</span>
    </div>
  )

  return (
    <div className="min-h-screen flex flex-col bg-white selection:bg-google-yellow selection:text-slate-900">
      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-10 scale-105 pointer-events-none transition-opacity duration-1000"
            style={{ backgroundImage: `url('${queueImage}')` }}
            data-ai-hint="People Queue"
          />
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/95 via-white/40 to-white" />
          <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-accent/10 blur-[120px] rounded-full" />
        </div>

        {/* Navigation */}
        <nav className="absolute top-0 left-0 right-0 p-6 z-50">
          <div className="container mx-auto flex justify-between items-center max-w-[1400px]">
            <Logo />
            
            <div className="hidden md:flex items-center gap-8 text-slate-600 text-[11px] font-black">
              <NavItems />
              <LanguageSwitcher />
            </div>

            <div className="md:hidden flex items-center gap-4">
              <LanguageSwitcher />
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl bg-slate-50 border border-slate-100 shadow-sm">
                    <Menu className="w-5 h-5 text-slate-600" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] rounded-l-[2.5rem] p-10 border-none bg-white/95 backdrop-blur-xl">
                  <div className="flex flex-col gap-6 mt-12 text-xl font-black text-slate-800">
                    <NavItems />
                    <Button className="mt-4 bg-primary text-white h-14 rounded-xl font-black" asChild>
                      <Link href="/dashboard/citizen">{t('getToken')}</Link>
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6 animate-in fade-in zoom-in duration-1000">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 rounded-full text-[10px] font-black text-primary uppercase tracking-widest mb-2">
              <BrainCircuit className="w-3.5 h-3.5" />
              AI-First Queue Intelligence
            </div>
            
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter leading-tight text-slate-900">
              {t('heroTitle')}
            </h1>

            <p className="text-sm md:text-base font-bold text-slate-500 max-w-2xl mx-auto leading-relaxed">
              {t('heroSubtitle')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-black px-8 h-14 text-sm rounded-2xl shadow-xl shadow-primary/20 transition-all hover:scale-105 active:scale-95" asChild>
                <Link href="/dashboard/citizen">
                  <Zap className="w-4 h-4 mr-2 fill-white" /> {t('getToken')}
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-black px-8 h-14 text-sm rounded-2xl shadow-sm transition-all hover:scale-105 active:scale-95" asChild>
                <Link href="/dashboard/citizen#planner">
                  {t('howItWorks')}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Unique AI Features Section */}
      <section className="py-24 bg-slate-50/50">
        <div className="container mx-auto px-6 max-w-[1400px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-10">
              <div>
                <h2 className="text-3xl font-black text-slate-900 tracking-tighter leading-tight">What makes us <span className="text-primary">Unique?</span></h2>
                <p className="text-slate-500 font-bold text-base mt-3">We solve the "Last-Mile" frustration of public services with Gemini AI.</p>
              </div>

              <div className="space-y-6">
                {[
                  { 
                    icon: ShieldCheck, 
                    title: "AI Document Pre-Check", 
                    desc: "Gemini analyzes your service type and pre-verifies your documents so you never reach the counter with missing papers.",
                    color: "text-accent",
                    bg: "bg-accent/10"
                  },
                  { 
                    icon: Zap, 
                    title: "Proactive Load Balancing", 
                    desc: "If Victoria Hospital is full, QueueSmart AI automatically suggests nearby centers with zero wait time.",
                    color: "text-destructive",
                    bg: "bg-destructive/10"
                  },
                  { 
                    icon: BrainCircuit, 
                    title: "Behavioral Analytics", 
                    desc: "We predict peak hours based on local events, festivals, and weather to give you the absolute best visit window.",
                    color: "text-primary",
                    bg: "bg-primary/10"
                  }
                ].map((item, i) => (
                  <div key={i} className="flex gap-5 group">
                    <div className={`w-12 h-12 shrink-0 ${item.bg} ${item.color} rounded-2xl flex items-center justify-center transition-all group-hover:scale-110`}>
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-lg font-black text-slate-900 mb-1">{item.title}</h4>
                      <p className="text-xs text-slate-500 font-bold leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Card className="relative h-[450px] border-none rounded-[3rem] overflow-hidden shadow-2xl group">
               <div 
                 className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                 style={{ backgroundImage: `url('https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=2069&auto=format&fit=crop')` }}
                 data-ai-hint="Smart City"
               />
               <div className="absolute inset-0 bg-primary/20 backdrop-blur-[2px]" />
               <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-xl p-6 rounded-[2rem] border border-white/50 shadow-2xl">
                 <div className="flex items-center gap-3 mb-3">
                   <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center text-white">
                     <BrainCircuit className="w-5 h-5" />
                   </div>
                   <h3 className="text-lg font-black text-slate-900">AI Live Prediction</h3>
                 </div>
                 <p className="text-xs text-slate-600 font-bold">"Wait time at MG Road Branch has increased. I suggest moving your slot to Indiranagar Branch (4km away) for instant service."</p>
                 <Button className="w-full mt-5 h-11 bg-primary text-white rounded-xl font-black shadow-lg shadow-primary/20 text-xs active:scale-95 transition-transform" asChild>
                   <Link href="/dashboard/citizen">Accept Suggestion</Link>
                 </Button>
               </div>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
