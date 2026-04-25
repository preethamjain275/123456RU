
'use client';

import { AIChatbot } from '@/components/citizen/AIChatbot'
import { QueueTracker } from '@/components/citizen/QueueTracker'
import { SmartPlanner } from '@/components/citizen/SmartPlanner'
import { Card, CardContent } from '@/components/ui/card'
import { MapPin, Search, Filter, Bell, User, Star } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Footer } from '@/components/layout/Footer'
import { Badge } from '@/components/ui/badge'

export default function CitizenDashboard() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 py-6 px-8 sticky top-0 z-40 shadow-sm">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="flex gap-0.5">
               <div className="w-2 h-7 bg-primary rounded-full" />
               <div className="w-2 h-7 bg-destructive rounded-full" />
               <div className="w-2 h-7 bg-google-yellow rounded-full" />
               <div className="w-2 h-7 bg-accent rounded-full" />
            </div>
            <h1 className="text-2xl font-black tracking-tighter text-slate-900 ml-2">QueueSmart</h1>
          </div>
          
          <div className="flex items-center gap-8">
            <Button variant="ghost" size="icon" className="relative text-slate-400 hover:text-primary transition-all">
              <Bell className="w-6 h-6" />
              <span className="absolute top-2 right-2 w-3 h-3 bg-destructive rounded-full border-2 border-white" />
            </Button>
            <div className="flex items-center gap-4 pl-8 border-l border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Citizen ID: BLR-42</p>
                <p className="text-base font-black text-slate-800">Arjun Sharma</p>
              </div>
              <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center border border-slate-200 shadow-sm">
                <User className="w-6 h-6 text-slate-400" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-8 py-12 space-y-16 max-w-7xl">
        {/* Find & Tracker Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-10">
            <div className="flex flex-col sm:flex-row gap-8 items-start sm:items-end justify-between">
              <div>
                <h2 className="text-4xl font-black text-slate-900 tracking-tight flex items-center gap-4">
                  <div className="p-3 bg-destructive/10 rounded-2xl">
                    <MapPin className="w-8 h-8 text-destructive" />
                  </div>
                  Namma Bengaluru Map
                </h2>
                <p className="text-slate-500 font-bold mt-2">Find live status of public service centers near you.</p>
              </div>
              <div className="flex gap-3 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-80">
                  <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <Input className="pl-14 h-14 rounded-2xl bg-white border-slate-200 focus:ring-primary shadow-sm font-bold" placeholder="Area or service name..." />
                </div>
                <Button variant="outline" size="icon" className="h-14 w-14 rounded-2xl bg-white border-slate-200 shadow-sm hover:bg-slate-50">
                  <Filter className="w-6 h-6 text-slate-500" />
                </Button>
              </div>
            </div>

            {/* Map Placeholder */}
            <Card className="google-card h-[550px] border-none relative overflow-hidden group shadow-2xl rounded-[3rem]">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1596402184320-417d7178b2cd?q=80&w=2070&auto=format&fit=crop')` }}
              />
              <div className="absolute inset-0 bg-white/5 pointer-events-none" />
              
              {/* Rainbow Markers */}
              <div className="absolute top-[30%] left-[40%] w-12 h-12 bg-primary rounded-full border-4 border-white shadow-2xl animate-bounce flex items-center justify-center text-xs font-black text-white cursor-pointer hover:scale-110 transition-transform">05</div>
              <div className="absolute top-[65%] right-[30%] w-12 h-12 bg-accent rounded-full border-4 border-white shadow-2xl animate-bounce [animation-delay:-0.5s] flex items-center justify-center text-xs font-black text-white cursor-pointer hover:scale-110 transition-transform">22</div>
              <div className="absolute top-[50%] left-[55%] w-12 h-12 bg-destructive rounded-full border-4 border-white shadow-2xl animate-bounce [animation-delay:-0.8s] flex items-center justify-center text-xs font-black text-white cursor-pointer hover:scale-110 transition-transform">45</div>
              <div className="absolute top-[40%] right-[45%] w-12 h-12 bg-google-yellow rounded-full border-4 border-white shadow-2xl animate-bounce [animation-delay:-1.2s] flex items-center justify-center text-xs font-black text-white cursor-pointer hover:scale-110 transition-transform">12</div>

              <div className="absolute bottom-10 left-10 right-10">
                <Card className="glass p-8 flex justify-between items-center shadow-[0_32px_64px_-16px_rgba(0,0,0,0.15)] rounded-[2.5rem] border-white/50 border">
                  <div>
                    <h3 className="font-black text-slate-900 text-2xl">Victoria Hospital, Fort</h3>
                    <p className="text-base text-slate-500 font-bold flex items-center gap-2 mt-1">
                      <Star className="w-4 h-4 text-google-yellow fill-google-yellow" />
                      4.2 (1.2k reviews) • Expected: 24 mins
                    </p>
                  </div>
                  <Button className="bg-primary hover:bg-primary/90 text-white font-black px-10 h-14 rounded-2xl shadow-xl shadow-primary/30 text-lg">Join Queue</Button>
                </Card>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-5 space-y-10">
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Active Tokens</h2>
            <QueueTracker position={5} total={42} />
          </div>
        </div>

        {/* AI Features */}
        <section className="space-y-10">
           <h2 className="text-4xl font-black text-slate-900 tracking-tight">AI Visit Planning</h2>
           <SmartPlanner />
        </section>

        {/* History */}
        <section id="tokens" className="space-y-10">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-4xl font-black text-slate-900 tracking-tight">Booking History</h2>
              <p className="text-slate-500 font-bold mt-2">Records of your previous visits and digital receipts.</p>
            </div>
            <Button variant="link" className="font-black text-primary text-lg">View Detailed Activity</Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              { center: "Cauvery Bhavan", date: "Oct 12, 2024", service: "Aadhaar Update", status: "Done", color: "bg-accent/10 text-accent" },
              { center: "SBI MG Road", date: "Sep 28, 2024", service: "KYC Verification", status: "Done", color: "bg-accent/10 text-accent" },
              { center: "Victoria Hospital", date: "Sep 05, 2024", service: "OPD Visit", status: "Cancelled", color: "bg-destructive/10 text-destructive" }
            ].map((item, i) => (
              <Card key={i} className="p-8 google-card border-none shadow-md rounded-[2.5rem] hover:shadow-2xl transition-all duration-300">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <h4 className="font-black text-slate-800 text-xl">{item.center}</h4>
                    <p className="text-[11px] uppercase font-black text-slate-400 tracking-[0.2em] mt-2">{item.service}</p>
                  </div>
                  <Badge className={`${item.color} border-none font-black px-4 py-2 rounded-xl`}>{item.status}</Badge>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="font-black text-slate-500">{item.date}</span>
                  <span className="font-black text-slate-300 text-xs">TOKEN: #BLR-00{i+1}</span>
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
