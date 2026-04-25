
"use client"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { LogIn, MapPin, Ticket, Clock, CheckCircle2, Sparkles, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { Footer } from '@/components/layout/Footer'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'

export function LandingPage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const NavItems = () => (
    <>
      <Link href="/" className="hover:text-primary transition-colors">Home</Link>
      <Link href="/dashboard/citizen" className="hover:text-primary transition-colors">Find Centers</Link>
      <Link href="/dashboard/admin" className="text-slate-400 hover:text-primary transition-colors">Staff Dashboard</Link>
    </>
  )

  const Logo = () => (
    <div className="flex items-center gap-3">
      <div className="flex gap-1">
         <div className="w-2.5 h-8 bg-primary rounded-full" />
         <div className="w-2.5 h-8 bg-destructive rounded-full" />
         <div className="w-2.5 h-8 bg-google-yellow rounded-full" />
         <div className="w-2.5 h-8 bg-accent rounded-full" />
      </div>
      <span className="text-slate-900 text-3xl font-black tracking-tighter ml-1">QueueSmart</span>
    </div>
  )

  return (
    <div className="min-h-screen flex flex-col bg-white selection:bg-google-yellow selection:text-slate-900">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-5 scale-105 pointer-events-none"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1596402184320-417d7178b2cd?q=80&w=2070&auto=format&fit=crop')` }}
            data-ai-hint="Bangalore cityscape"
          />
          <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-accent/5 blur-[120px] rounded-full" />
        </div>

        {/* Navigation */}
        <nav className="absolute top-0 left-0 right-0 p-6 z-50">
          <div className="container mx-auto flex justify-between items-center">
            <Logo />
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-10 text-slate-600 text-sm font-black">
              <NavItems />
            </div>

            {/* Mobile Nav (Hamburger) */}
            <div className="md:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-12 w-12 rounded-2xl bg-slate-50 border border-slate-100 shadow-sm">
                    <Menu className="w-6 h-6 text-slate-600" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] sm:w-[400px] rounded-l-[3rem] p-10 border-none bg-white/95 backdrop-blur-xl">
                  <div className="flex flex-col gap-8 mt-12 text-2xl font-black text-slate-800">
                    <NavItems />
                    <Button className="mt-4 bg-primary text-white h-16 rounded-2xl font-black" asChild>
                      <Link href="/dashboard/citizen">Get Started</Link>
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-in fade-in zoom-in duration-1000">
            <div className="inline-flex items-center gap-2 px-5 py-2 bg-slate-100 rounded-full text-xs font-black text-slate-500 uppercase tracking-widest mb-4">
              <Sparkles className="w-4 h-4 text-google-yellow fill-google-yellow" />
              Empowering Bengaluru Citizens
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-tight text-slate-900">
              Skip the <span className="text-primary">Wait.</span><br />
              Book <span className="text-destructive">Smart.</span>
            </h1>

            <p className="text-lg md:text-2xl font-bold text-slate-500 max-w-2xl mx-auto leading-relaxed">
              Real-time queue management for public services. Built with <span className="text-primary font-black">Google</span> Cloud for the heart of <span className="text-accent font-black">Bharat.</span>
            </p>

            {/* Statistics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto pt-8">
              {[
                { label: "Tokens Issued", value: "24k+", color: "text-primary" },
                { label: "Centers Active", value: "480", color: "text-destructive" },
                { label: "Wait Reduction", value: "-45%", color: "text-google-yellow" },
                { label: "User Satisfaction", value: "98%", color: "text-accent" }
              ].map((stat, i) => (
                <div key={i} className="space-y-1">
                  <div className={`text-3xl md:text-4xl font-black tracking-tighter ${stat.color}`}>{stat.value}</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-widest font-black">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Button size="lg" className="bg-primary text-white hover:bg-primary/90 font-black px-10 h-16 text-lg rounded-2xl shadow-xl shadow-primary/20 transition-all hover:scale-105" asChild>
                <Link href="/dashboard/citizen">
                  <LogIn className="w-5 h-5 mr-2" /> Join the Queue
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-black px-10 h-16 text-lg rounded-2xl shadow-sm transition-all hover:scale-105">
                How it works
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-24 bg-slate-50/50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl space-y-4">
               <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter leading-tight">Smart Services for a Smart City.</h2>
               <p className="text-slate-500 font-bold text-lg">Digitizing the physical queue experience across Karnataka.</p>
            </div>
            <div className="flex gap-2 mb-2">
               <div className="w-12 h-1.5 bg-primary rounded-full" />
               <div className="w-12 h-1.5 bg-destructive rounded-full" />
               <div className="w-12 h-1.5 bg-google-yellow rounded-full" />
               <div className="w-12 h-1.5 bg-accent rounded-full" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: MapPin, title: "Center Finder", desc: "Live map with real-time crowd indicators.", color: "text-primary", bg: "bg-primary/10" },
              { icon: Ticket, title: "QR Tokens", desc: "Aadhaar verified secure digital tokens.", color: "text-destructive", bg: "bg-destructive/10" },
              { icon: Clock, title: "AI Estimates", desc: "Gemini-powered precise wait time predictions.", color: "text-google-yellow", bg: "bg-google-yellow/10" },
              { icon: CheckCircle2, title: "Turn Alerts", desc: "Real-time alerts directly on your device.", color: "text-accent", bg: "bg-accent/10" }
            ].map((feature, i) => (
              <Card key={i} className="p-8 border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group bg-white rounded-[2.5rem]">
                <div className={`w-16 h-16 ${feature.bg} rounded-2xl flex items-center justify-center ${feature.color} mb-6 transition-transform duration-500 group-hover:scale-110`}>
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black mb-4 text-slate-900 tracking-tight">{feature.title}</h3>
                <p className="text-slate-500 text-base leading-relaxed font-bold">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
