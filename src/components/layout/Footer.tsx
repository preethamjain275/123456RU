
"use client"

import Link from 'next/link'
import { MapPin, Github, Mail, Shield, UserCircle, Briefcase } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Footer() {
  return (
    <footer className="relative mt-20 bg-[#0f172a] text-slate-300 rounded-t-[4rem] overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-[#1e1b4b] to-transparent opacity-50 pointer-events-none" />
      <div className="container mx-auto px-8 py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Branding */}
          <div className="space-y-6">
            <h3 className="text-3xl font-black text-white tracking-tight">QueueSmart</h3>
            <p className="text-slate-400 text-base leading-relaxed font-medium">
              Built for Bharat. Powered by Google Cloud & AI. 
              Making public services accessible to every citizen through digital efficiency.
            </p>
            <div className="flex items-center gap-3 text-sm text-accent font-black uppercase tracking-wider">
              <MapPin className="w-5 h-5" />
              <span>Developed in Bengaluru 🇮🇳</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-white font-black uppercase tracking-widest text-xs">Quick Links</h4>
            <ul className="space-y-4 text-base font-bold">
              <li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li>
              <li><Link href="/dashboard/citizen" className="hover:text-accent transition-colors">Find Centers</Link></li>
              <li><Link href="/dashboard/citizen#tokens" className="hover:text-accent transition-colors">My Tokens</Link></li>
              <li><Link href="/dashboard/citizen#planner" className="hover:text-accent transition-colors">Smart Planner</Link></li>
            </ul>
          </div>

          {/* Portals */}
          <div className="space-y-6">
            <h4 className="text-white font-black uppercase tracking-widest text-xs">Portals</h4>
            <div className="flex flex-col gap-4">
              <Button variant="ghost" className="justify-start h-10 p-0 text-slate-400 hover:text-white font-bold text-base" asChild>
                <Link href="/dashboard/admin">
                  <Shield className="w-5 h-5 mr-3" /> Staff Dashboard
                </Link>
              </Button>
              <Button variant="ghost" className="justify-start h-10 p-0 text-slate-400 hover:text-white font-bold text-base" asChild>
                <Link href="/auth/staff">
                  <Briefcase className="w-5 h-5 mr-3" /> Admin Login
                </Link>
              </Button>
            </div>
          </div>

          {/* Team Info */}
          <div className="space-y-6">
            <h4 className="text-white font-black uppercase tracking-widest text-xs">Built by DecryptMP3</h4>
            <div className="space-y-4 text-base font-bold">
              <p className="text-xs text-slate-500 mb-2 italic font-medium uppercase tracking-widest">Official submission for Google Cloud Hackathon 2026</p>
              <Link href="mailto:contact@decryptmp3.io" className="flex items-center gap-3 hover:text-accent transition-colors">
                <Mail className="w-5 h-5" /> contact@decryptmp3.io
              </Link>
              <Link href="#" className="flex items-center gap-3 hover:text-accent transition-colors">
                <Github className="w-5 h-5" /> View Project
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-12 flex flex-col md:flex-row justify-between items-center gap-8 text-sm text-slate-500 font-bold uppercase tracking-widest">
          <p>© 2026 QueueSmart. Dedicated to Digital India.</p>
          <div className="flex gap-4">
             <div className="w-3 h-3 rounded-full bg-primary" />
             <div className="w-3 h-3 rounded-full bg-destructive" />
             <div className="w-3 h-3 rounded-full bg-google-yellow" />
             <div className="w-3 h-3 rounded-full bg-accent" />
          </div>
          <p className="font-black text-slate-400">Team DecryptMP3 • Bengaluru</p>
        </div>
      </div>
    </footer>
  )
}
