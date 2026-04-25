
"use client"

import Link from 'next/link'
import { MapPin, Github, Mail, Shield, UserCircle, Briefcase } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Footer() {
  return (
    <footer className="relative mt-16 bg-[#0f172a] text-slate-300 rounded-t-[3rem] overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-[#1e1b4b] to-transparent opacity-50 pointer-events-none" />
      <div className="container mx-auto px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Branding */}
          <div className="space-y-4">
            <h3 className="text-2xl font-black text-white tracking-tight">QueueSmart</h3>
            <p className="text-slate-400 text-sm leading-relaxed font-medium">
              Built for Bharat. Powered by Google Cloud & AI. 
              Making public services accessible to every citizen through digital efficiency.
            </p>
            <div className="flex items-center gap-2 text-[10px] text-accent font-black uppercase tracking-wider">
              <MapPin className="w-4 h-4" />
              <span>Developed in Bengaluru 🇮🇳</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white font-black uppercase tracking-widest text-[10px]">Quick Links</h4>
            <ul className="space-y-3 text-sm font-bold">
              <li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li>
              <li><Link href="/dashboard/citizen" className="hover:text-accent transition-colors">Find Centers</Link></li>
              <li><Link href="/dashboard/citizen#tokens" className="hover:text-accent transition-colors">My Tokens</Link></li>
              <li><Link href="/dashboard/citizen#planner" className="hover:text-accent transition-colors">Smart Planner</Link></li>
            </ul>
          </div>

          {/* Portals */}
          <div className="space-y-4">
            <h4 className="text-white font-black uppercase tracking-widest text-[10px]">Portals</h4>
            <div className="flex flex-col gap-2">
              <Button variant="ghost" className="justify-start h-8 p-0 text-slate-400 hover:text-white font-bold text-sm" asChild>
                <Link href="/dashboard/admin">
                  <Shield className="w-4 h-4 mr-2" /> Staff Dashboard
                </Link>
              </Button>
              <Button variant="ghost" className="justify-start h-8 p-0 text-slate-400 hover:text-white font-bold text-sm" asChild>
                <Link href="/auth/staff">
                  <Briefcase className="w-4 h-4 mr-2" /> Admin Login
                </Link>
              </Button>
            </div>
          </div>

          {/* Team Info */}
          <div className="space-y-4">
            <h4 className="text-white font-black uppercase tracking-widest text-[10px]">Built by Team DecryptMP3</h4>
            <div className="space-y-3 text-sm font-bold">
              <p className="text-[10px] text-slate-500 mb-1 italic font-medium uppercase tracking-widest">Official submission for Google Cloud Hackathon 2026</p>
              <Link href="mailto:contact@decryptmp3.io" className="flex items-center gap-2 hover:text-accent transition-colors">
                <Mail className="w-4 h-4" /> contact@decryptmp3.io
              </Link>
              <Link href="#" className="flex items-center gap-2 hover:text-accent transition-colors">
                <Github className="w-4 h-4" /> View Project
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
          <p>© 2026 QueueSmart. Dedicated to Digital India.</p>
          <div className="flex gap-3">
             <div className="w-2.5 h-2.5 rounded-full bg-primary" />
             <div className="w-2.5 h-2.5 rounded-full bg-destructive" />
             <div className="w-2.5 h-2.5 rounded-full bg-google-yellow" />
             <div className="w-2.5 h-2.5 rounded-full bg-accent" />
          </div>
          <p className="font-black text-slate-400">Team DecryptMP3 • Bengaluru</p>
        </div>
      </div>
    </footer>
  )
}
