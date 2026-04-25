
'use client';

import { useState } from 'react'
import { AIChatbot } from '@/components/citizen/AIChatbot'
import { QueueTracker } from '@/components/citizen/QueueTracker'
import { SmartPlanner } from '@/components/citizen/SmartPlanner'
import { Card } from '@/components/ui/card'
import { MapPin, Search, Filter, Bell, User, Star, Hospital, Building2, Zap, Navigation, BrainCircuit, ArrowRight } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Footer } from '@/components/layout/Footer'
import { Badge } from '@/components/ui/badge'

const NEARBY_CENTERS = [
  { id: 1, name: "Victoria Hospital", type: "Hospital", wait: "24m", rating: "4.2", color: "bg-destructive", icon: Hospital, coords: "top-[30%] left-[40%]" },
  { id: 2, name: "SBI MG Road", type: "Bank", wait: "12m", rating: "4.5", color: "bg-primary", icon: Building2, coords: "top-[65%] right-[30%]" },
  { id: 3, name: "Aadhaar Seva Kendra", type: "Identity", wait: "45m", rating: "3.9", color: "bg-google-yellow", icon: User, coords: "top-[50%] left-[55%]" },
  { id: 4, name: "Cauvery Bhavan", type: "Utilities", wait: "8m", rating: "4.1", color: "bg-accent", icon: Zap, coords: "top-[40%] right-[45%]" }
]

export default function CitizenDashboard() {
  const [selectedCenter, setSelectedCenter] = useState(NEARBY_CENTERS[0])

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 py-3 px-8 sticky top-0 z-40 shadow-sm">
        <div className="container mx-auto flex justify-between items-center max-w-[1400px]">
          <div className="flex items-center gap-4">
            <div className="flex gap-0.5">
               <div className="w-1.5 h-6 bg-primary rounded-full" />
               <div className="w-1.5 h-6 bg-destructive rounded-full" />
               <div className="w-1.5 h-6 bg-google-yellow rounded-full" />
               <div className="w-1.5 h-6 bg-accent rounded-full" />
            </div>
            <h1 className="text-xl font-black tracking-tighter text-slate-900 ml-1">QueueSmart</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative text-slate-400 hover:text-primary transition-all active:scale-95">
              <Bell className="w-4 h-4" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full border-2 border-white" />
            </Button>
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Citizen ID: BLR-42</p>
                <p className="text-xs font-black text-slate-800 leading-none">Arjun Sharma</p>
              </div>
              <div className="w-9 h-9 bg-slate-100 rounded-lg flex items-center justify-center border border-slate-200 shadow-sm">
                <User className="w-4 h-4 text-slate-400" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8 space-y-10 max-w-[1400px]">
        {/* AI Proactive Suggestion Banner */}
        <div className="bg-primary/5 border-2 border-primary/10 rounded-[2rem] p-6 flex flex-col md:flex-row items-center justify-between gap-6">
           <div className="flex items-center gap-5">
             <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
               <BrainCircuit className="w-7 h-7" />
             </div>
             <div>
               <h3 className="text-lg font-black text-slate-900">AI Load Balancer Alert</h3>
               <p className="text-xs text-slate-600 font-bold max-w-xl">"Victoria Hospital is currently experiencing a 40% surge. We suggest visiting the <b>Fort Health Clinic</b> (800m away) for immediate service."</p>
             </div>
           </div>
           <Button className="bg-primary text-white font-black rounded-xl h-12 px-6 hover:scale-105 transition-all shadow-lg shadow-primary/20 text-xs">
             Route Me Instead <ArrowRight className="w-4 h-4 ml-2" />
           </Button>
        </div>

        {/* Find & Tracker Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6 overflow-hidden">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-end justify-between">
              <div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                  <div className="p-1.5 bg-destructive/10 rounded-lg">
                    <MapPin className="w-5 h-5 text-destructive" />
                  </div>
                  Namma Bengaluru Map
                </h2>
                <p className="text-slate-500 font-bold mt-1 text-xs">Find live status of hospitals, banks & more.</p>
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-56">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                  <Input className="pl-9 h-10 rounded-lg bg-white border-slate-200 focus:ring-primary shadow-sm font-bold text-xs" placeholder="Area or service name..." />
                </div>
                <Button variant="outline" size="icon" className="h-10 w-10 rounded-lg bg-white border-slate-200 shadow-sm hover:bg-slate-50 active:scale-95 transition-transform">
                  <Filter className="w-4 h-4 text-slate-500" />
                </Button>
              </div>
            </div>

            {/* Map Card */}
            <Card className="google-card h-[450px] border-none relative overflow-hidden group shadow-xl rounded-[2rem] bg-slate-200">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1596402184320-417d7178b2cd?q=80&w=2070&auto=format&fit=crop')` }}
                data-ai-hint="Bangalore cityscape"
              />
              <div className="absolute inset-0 bg-white/10 pointer-events-none backdrop-blur-[1px]" />
              
              {/* Markers */}
              {NEARBY_CENTERS.map((center) => (
                <div 
                  key={center.id}
                  className={`absolute ${center.coords} transition-all duration-300 z-20`}
                >
                  <div 
                    onClick={() => setSelectedCenter(center)}
                    className={`w-9 h-9 ${center.color} rounded-full border-[2.5px] border-white shadow-xl flex items-center justify-center text-white cursor-pointer hover:scale-110 transition-transform group/marker animate-in zoom-in duration-300`}
                  >
                    <center.icon className="w-3.5 h-3.5" />
                    <div className="absolute -bottom-7 bg-white text-slate-900 px-2 py-0.5 rounded-full text-[8px] font-black shadow-lg opacity-0 group-hover/marker:opacity-100 transition-opacity whitespace-nowrap border border-slate-100">
                      {center.wait} wait
                    </div>
                  </div>
                </div>
              ))}

              <div className="absolute bottom-4 left-4 right-4">
                <Card className="glass p-4 flex flex-col md:flex-row justify-between items-center gap-4 shadow-2xl rounded-[1.5rem] border-white/50 border animate-in slide-in-from-bottom-6 duration-500">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 ${selectedCenter.color} rounded-xl text-white shadow-lg shrink-0`}>
                      <selectedCenter.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-black text-slate-900 text-base tracking-tight leading-none truncate max-w-[150px] sm:max-w-none">{selectedCenter.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="secondary" className="bg-slate-100 text-slate-500 font-black px-1.5 py-0 rounded-md border-none text-[8px]">{selectedCenter.type}</Badge>
                        <p className="text-[10px] text-slate-500 font-bold flex items-center gap-1">
                          <Star className="w-3 h-3 text-google-yellow fill-google-yellow" />
                          {selectedCenter.rating}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 w-full md:w-auto">
                    <Button variant="outline" className="flex-1 md:flex-none h-10 rounded-lg border-slate-200 font-black text-slate-600 bg-white hover:bg-slate-50 active:scale-95 transition-all text-[10px] px-3">
                      <Navigation className="w-3.5 h-3.5 mr-1 text-primary" /> Directions
                    </Button>
                    <Button className="flex-[2] md:flex-none bg-primary hover:bg-primary/90 text-white font-black px-5 h-10 rounded-lg shadow-lg shadow-primary/30 text-[11px] active:scale-95 transition-all">
                      Join Queue
                    </Button>
                  </div>
                </Card>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-5 h-full">
             <QueueTracker position={5} total={42} />
          </div>
        </div>

        {/* AI Features */}
        <section id="planner" className="space-y-6 scroll-mt-24">
           <h2 className="text-2xl font-black text-slate-900 tracking-tight">AI Ecosystem</h2>
           <SmartPlanner />
        </section>

        {/* History */}
        <section id="tokens" className="space-y-6 scroll-mt-24">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Booking History</h2>
              <p className="text-slate-500 font-bold mt-1 text-xs">Records of your previous visits and digital receipts.</p>
            </div>
            <Button variant="link" className="font-black text-primary text-xs active:scale-95 transition-transform">View Activity</Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { center: "Cauvery Bhavan", date: "Oct 12, 2024", service: "Aadhaar Update", status: "Done", color: "bg-accent/10 text-accent" },
              { center: "SBI MG Road", date: "Sep 28, 2024", service: "KYC Verification", status: "Done", color: "bg-accent/10 text-accent" },
              { center: "Victoria Hospital", date: "Sep 05, 2024", service: "OPD Visit", status: "Cancelled", color: "bg-destructive/10 text-destructive" }
            ].map((item, i) => (
              <Card key={i} className="p-5 google-card border-none shadow-md rounded-[1.5rem] hover:shadow-lg transition-all duration-300">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-black text-slate-800 text-base">{item.center}</h4>
                    <p className="text-[9px] uppercase font-black text-slate-400 tracking-[0.1em] mt-1">{item.service}</p>
                  </div>
                  <Badge className={`${item.color} border-none font-black px-2 py-1 rounded-md text-[8px]`}>{item.status}</Badge>
                </div>
                <div className="flex justify-between items-center text-[10px]">
                  <span className="font-black text-slate-500">{item.date}</span>
                  <span className="font-black text-slate-300 text-[8px]">TOKEN: #BLR-00{i+1}</span>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <AIChatbot />
      <Footer />
    </div>
  )
}
