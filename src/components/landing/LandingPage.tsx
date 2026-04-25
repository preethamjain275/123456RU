
"use client"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { LogIn, MapPin, Ticket, Clock, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'
import { Footer } from '@/components/layout/Footer'

export function LandingPage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Patterns & Image */}
        <div className="absolute inset-0 bg-slate-50">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-10 scale-105"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1596402184320-417d7178b2cd?q=80&w=2070&auto=format&fit=crop')` }}
            data-ai-hint="Bangalore cityscape"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-white" />
          
          {/* Decorative Blobs */}
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/10 blur-[120px] rounded-full" />
        </div>

        {/* Floating Navigation */}
        <nav className="absolute top-0 left-0 right-0 p-6 z-50 flex justify-between items-center container mx-auto">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">Q</div>
            <span className="text-primary text-2xl font-bold tracking-tight">QueueSmart</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-slate-600 text-sm font-semibold">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <Link href="/dashboard/citizen" className="hover:text-primary transition-colors">Find Centers</Link>
            <Link href="/dashboard/citizen" className="hover:text-primary transition-colors">My Tokens</Link>
            <Link href="/auth/admin" className="hover:text-primary transition-colors text-slate-400">Admin Login</Link>
          </div>
        </nav>

        {/* Hero Card */}
        <div className="container mx-auto px-6 relative z-10 flex justify-center">
          <Card className="max-w-3xl w-full glass p-8 md:p-12 text-center text-slate-900 border-white/50 shadow-2xl animate-in fade-in zoom-in duration-700">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-slate-900">
                Queue<span className="text-primary">Smart</span>
              </h1>
              <p className="text-xl md:text-2xl font-medium text-slate-600">
                Book your slot. Skip the wait. <span className="text-accent underline underline-offset-8 decoration-2">Built for Bharat.</span>
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8 border-y border-slate-200/60 my-8">
              <div className="space-y-1">
                <div className="text-4xl font-black text-primary">20k+</div>
                <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Tokens Issued</div>
              </div>
              <div className="space-y-1">
                <div className="text-4xl font-black text-accent">500+</div>
                <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Centers</div>
              </div>
              <div className="space-y-1">
                <div className="text-4xl font-black text-primary">2 hrs</div>
                <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Time Saved</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
              <Button size="lg" className="bg-primary text-white hover:bg-primary/90 font-bold px-10 h-14 text-lg shadow-xl shadow-primary/20" asChild>
                <Link href="/dashboard/citizen">
                  <LogIn className="w-5 h-5 mr-2" /> Citizen Login
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-slate-300 hover:bg-slate-50 text-slate-700 font-bold px-10 h-14 text-lg">
                How it works
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-24 container mx-auto px-6 bg-white">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">Everything you need to skip the line</h2>
          <p className="text-slate-500 max-w-2xl mx-auto font-medium">We've digitized the queue experience to ensure you spend less time waiting and more time doing what matters.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: MapPin, title: "Find Centers", desc: "Interactive map with live queue status colors and real-time updates." },
            { icon: Ticket, title: "Virtual Token", desc: "Get an Aadhaar-linked token with a secure QR code on your phone." },
            { icon: Clock, title: "AI Predictions", desc: "Wait times predicted accurately using Google's Gemini AI models." },
            { icon: CheckCircle2, title: "Live Tracking", desc: "Track your precise position and receive alerts as your turn nears." }
          ].map((feature, i) => (
            <Card key={i} className="p-8 border-none shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 group bg-slate-50/50">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">{feature.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">{feature.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
