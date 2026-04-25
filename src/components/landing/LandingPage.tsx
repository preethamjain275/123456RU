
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
        {/* Background Video Mockup (using an image overlay for performance, simulating video) */}
        <div className="absolute inset-0 bg-black">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-60 scale-105"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1596402184320-417d7178b2cd?q=80&w=2070&auto=format&fit=crop')` }}
          />
          <div className="absolute inset-0 bg-black/55" />
        </div>

        {/* Floating Navigation */}
        <nav className="absolute top-0 left-0 right-0 p-6 z-50 flex justify-between items-center container mx-auto">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">Q</div>
            <span className="text-white text-2xl font-bold tracking-tight">QueueSmart</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-white/90 text-sm font-medium">
            <Link href="/" className="hover:text-accent transition-colors">Home</Link>
            <Link href="/dashboard/citizen" className="hover:text-accent transition-colors">Find Centers</Link>
            <Link href="/dashboard/citizen" className="hover:text-accent transition-colors">My Tokens</Link>
            <Link href="/auth/admin" className="hover:text-accent transition-colors">Admin Login</Link>
          </div>
        </nav>

        {/* Hero Card */}
        <div className="container mx-auto px-6 relative z-10 flex justify-center">
          <Card className="max-w-3xl w-full dark-glass p-8 md:p-12 text-center text-white space-y-8 animate-in fade-in zoom-in duration-700">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter">QueueSmart</h1>
              <p className="text-xl md:text-2xl font-medium text-white/80">
                Book your slot. Skip the wait. <span className="text-accent underline underline-offset-8">Built for Bharat.</span>
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-6 border-y border-white/10">
              <div className="space-y-1">
                <div className="text-3xl font-bold text-accent">20,000+</div>
                <div className="text-xs text-white/60 uppercase tracking-widest font-semibold">Tokens Issued</div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-bold text-accent">500+</div>
                <div className="text-xs text-white/60 uppercase tracking-widest font-semibold">Centers</div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-bold text-accent">2 hrs</div>
                <div className="text-xs text-white/60 uppercase tracking-widest font-semibold">Average Time Saved</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" className="bg-white text-black hover:bg-white/90 font-bold px-8 h-14 text-lg" asChild>
                <Link href="/dashboard/citizen">
                  <LogIn className="w-5 h-5 mr-2" /> Citizen Login
                </Link>
              </Button>
              <Button size="lg" className="bg-transparent border-2 border-white/40 hover:bg-white/10 text-white font-bold px-8 h-14 text-lg">
                How it works
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-24 container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: MapPin, title: "Find Centers", desc: "Interactive map with live queue status colors." },
            { icon: Ticket, title: "Virtual Token", desc: "Get an Aadhaar-style token with unique QR." },
            { icon: Clock, title: "AI Predictions", desc: "Wait times predicted by Gemini AI models." },
            { icon: CheckCircle2, title: "Live Tracking", desc: "Track your position in real-time on your phone." }
          ].map((feature, i) => (
            <Card key={i} className="p-8 border-none shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 group">
              <div className="w-14 h-14 bg-muted rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
