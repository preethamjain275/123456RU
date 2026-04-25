
"use client"

import Link from 'next/link'
import { MapPin, Github, Mail, Shield, UserCircle, Briefcase } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Footer() {
  return (
    <footer className="relative mt-20 bg-[#0f172a] text-slate-300">
      <div className="absolute inset-0 bg-gradient-to-t from-[#1e1b4b] to-transparent opacity-50 pointer-events-none" />
      <div className="container mx-auto px-6 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Branding */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white tracking-tight">QueueSmart</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Built for Bharat. Powered by Google. 
              Making public services accessible to every citizen of India through digital inclusion.
            </p>
            <div className="flex items-center gap-2 text-xs text-accent font-medium">
              <MapPin className="w-4 h-4" />
              <span>Designed & Developed in Bangalore 🇮🇳</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li>
              <li><Link href="/dashboard/citizen" className="hover:text-accent transition-colors">Find Centers</Link></li>
              <li><Link href="/dashboard/citizen#tokens" className="hover:text-accent transition-colors">My Tokens</Link></li>
              <li><Link href="/dashboard/citizen#planner" className="hover:text-accent transition-colors">Smart Planner</Link></li>
            </ul>
          </div>

          {/* Admin Access (Privileged) */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold">Portals</h4>
            <div className="flex flex-col gap-2">
              <Button variant="ghost" className="justify-start h-8 p-0 text-slate-400 hover:text-white" asChild>
                <Link href="/auth/admin">
                  <Shield className="w-4 h-4 mr-2" /> Admin Login
                </Link>
              </Button>
              <Button variant="ghost" className="justify-start h-8 p-0 text-slate-400 hover:text-white" asChild>
                <Link href="/auth/staff">
                  <Briefcase className="w-4 h-4 mr-2" /> Staff Login
                </Link>
              </Button>
              <Button variant="ghost" className="justify-start h-8 p-0 text-slate-400 hover:text-white" asChild>
                <Link href="/auth/super">
                  <UserCircle className="w-4 h-4 mr-2" /> Super Admin
                </Link>
              </Button>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold">Contact & Team</h4>
            <div className="space-y-2 text-sm">
              <p className="text-xs text-slate-500 mb-2 italic">Built by Team Silicon Valley of India for Google Developer Hackathon</p>
              <Link href="mailto:support@queuesmart.in" className="flex items-center gap-2 hover:text-accent transition-colors">
                <Mail className="w-4 h-4" /> support@queuesmart.in
              </Link>
              <Link href="#" className="flex items-center gap-2 hover:text-accent transition-colors">
                <Github className="w-4 h-4" /> View Source
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© 2026 QueueSmart. All rights reserved.</p>
          <p className="font-medium">SDG 11 & 16 Compliant Architecture</p>
        </div>
      </div>
    </footer>
  )
}
