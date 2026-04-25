
"use client"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { LogIn, MapPin, Ticket, Clock, CheckCircle2, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { Footer } from '@/components/layout/Footer'

export function LandingPage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="min-h-screen flex flex-col selection:bg-google-yellow selection:text-slate-900">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Patterns */}
        <div className="absolute inset-0 bg-white">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-5 scale-105 pointer-events-none"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1596402184320-417d7178b2cd?q=80&w=2070&auto=format&fit=crop')` }}
          />
          {/* Rainbow Gradient Blobs */}
          <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-accent/10 blur-[120px] rounded-full" />
          <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-destructive/10 blur-[120px] rounded-full" />
          <div className="absolute bottom-[20%] left-[10%] w-[30%] h-[30%] bg-google-yellow/10 blur-[120px] rounded-full" />
        </div>

        {/* Floating Navigation */}
        <nav className="absolute top-0 left-0 right-0 p-6 z-50 flex justify-between items-center container mx-auto">
          <div className="flex items-center gap-3">
            <div className="flex gap-0.5">
               <div className="w-2.5 h-8 bg-primary rounded-full" />
               <div className="w-2.5 h-8 bg-destructive rounded-full" />
               <div className="w-2.5 h-8 bg-google-yellow rounded-full" />
               <div className="w-2.5 h-8 bg-accent rounded-full" />
            </div>
            <span className="text-slate-900 text-2xl font-black tracking-tight ml-2">QueueSmart</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-slate-600 text-sm font-bold">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <Link href="/dashboard/citizen" className="hover:text-primary transition-colors">Find Centers</Link>
            <Link href="/dashboard/admin" className="text-slate-400 hover:text-primary transition-colors">Staff Dashboard</Link>
          </div>
        </nav>

        {/* Hero Card */}
        <div className="container mx-auto px-6 relative z-10 flex justify-center">
          <Card className="max-w-4xl w-full bg-white/80 backdrop-blur-xl p-8 md:p-16 text-center text-slate-900 border-white/50 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] rounded-[3rem] border animate-in fade-in zoom-in duration-700">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full text-xs font-black text-slate-500 uppercase tracking-widest mb-4">
                <Sparkles className="w-3 h-3 text-google-yellow" />
                Empowering Bengaluru Citizens
              </div>
              <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none text-slate-900">
                Skip the <span className="text-primary">Wait.</span><br />
                Book <span className="text-destructive">Smart.</span>
              </h1>
              <p className="text-xl md:text-2xl font-bold text-slate-500 max-w-2xl mx-auto">
                Real-time queue management for public services. Built with <span className="text-primary">Google</span> Cloud for the heart of <span className="text-accent">Bharat.</span>
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-10 my-10 border-y border-slate-100">
              {[
                { label: "Tokens", value: "24k+", color: "text-primary" },
                { label: "Centers", value: "480", color: "text-destructive" },
                { label: "Wait Time", value: "-45%", color: "text-google-yellow" },
                { label: "Satisfaction", value: "98%", color: "text-accent" }
              ].map((stat, i) => (
                <div key={i} className="space-y-1">
                  <div className={`text-4xl font-black ${stat.color}`}>{stat.value}</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-widest font-black">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
              <Button size="lg" className="bg-primary text-white hover:bg-primary/90 font-black px-12 h-16 text-xl rounded-2xl shadow-2xl shadow-primary/30" asChild>
                <Link href="/dashboard/citizen">
                  <LogIn className="w-6 h-6 mr-2" /> Join the Queue
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-slate-200 hover:bg-slate-50 text-slate-700 font-black px-12 h-16 text-xl rounded-2xl shadow-sm">
                How it works
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-32 container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl space-y-4">
             <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight leading-none">Smart Services for a Smart City.</h2>
             <p className="text-slate-500 font-bold text-lg">Digitizing the physical queue experience across Karnataka.</p>
          </div>
          <div className="flex gap-2">
             <div className="w-12 h-1 bg-primary rounded-full" />
             <div className="w-12 h-1 bg-destructive rounded-full" />
             <div className="w-12 h-1 bg-google-yellow rounded-full" />
             <div className="w-12 h-1 bg-accent rounded-full" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {[
            { icon: MapPin, title: "Center Finder", desc: "Live map with red/yellow/green crowd indicators.", color: "text-primary", bg: "bg-primary/5" },
            { icon: Ticket, title: "QR Tokens", desc: "Aadhaar verified secure digital tokens.", color: "text-destructive", bg: "bg-destructive/5" },
            { icon: Clock, title: "AI Estimates", desc: "Gemini-powered precise wait time predictions.", color: "text-google-yellow", bg: "bg-google-yellow/5" },
            { icon: CheckCircle2, title: "Turn Alerts", desc: "Real-time SMS and app alerts for your turn.", color: "text-accent", bg: "bg-accent/5" }
          ].map((feature, i) => (
            <Card key={i} className="p-10 border-none shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group bg-white rounded-[2.5rem]">
              <div className={`w-16 h-16 ${feature.bg} rounded-[1.5rem] flex items-center justify-center ${feature.color} mb-8 transition-transform duration-500 group-hover:rotate-[360deg]`}>
                <feature.icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-black mb-4 text-slate-900">{feature.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed font-bold">{feature.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
