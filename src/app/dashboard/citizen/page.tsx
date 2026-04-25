
'use client';

import { AIChatbot } from '@/components/citizen/AIChatbot'
import { QueueTracker } from '@/components/citizen/QueueTracker'
import { SmartPlanner } from '@/components/citizen/SmartPlanner'
import { Card, CardContent } from '@/components/ui/card'
import { MapPin, Search, Filter, Bell, User } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Footer } from '@/components/layout/Footer'
import { Badge } from '@/components/ui/badge'

export default function CitizenDashboard() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 py-4 px-6 sticky top-0 z-40">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary/20">Q</div>
            <h1 className="text-xl font-black tracking-tight text-slate-900 hidden sm:block">QueueSmart</h1>
          </div>
          
          <div className="flex items-center gap-6">
            <Button variant="ghost" size="icon" className="relative text-slate-400 hover:text-primary transition-colors">
              <Bell className="w-6 h-6" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </Button>
            <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Namma Citizen</p>
                <p className="text-sm font-black text-slate-800">Arjun Sharma</p>
              </div>
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center border-2 border-slate-200">
                <User className="w-5 h-5 text-slate-400" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-10 space-y-12 max-w-7xl">
        {/* Find & Tracker Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-8">
            <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between">
              <div>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
                  <MapPin className="w-8 h-8 text-red-500" />
                  Service Map
                </h2>
                <p className="text-slate-500 font-medium mt-1">Real-time status of centers in Bengaluru.</p>
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-72">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input className="pl-12 h-12 rounded-2xl bg-white border-slate-200 focus:ring-primary shadow-sm" placeholder="Search areas or services..." />
                </div>
                <Button variant="outline" size="icon" className="h-12 w-12 rounded-2xl bg-white border-slate-200">
                  <Filter className="w-5 h-5 text-slate-500" />
                </Button>
              </div>
            </div>

            {/* Map Placeholder */}
            <Card className="google-card h-[500px] border-none relative overflow-hidden group shadow-2xl">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1596402184320-417d7178b2cd?q=80&w=2070&auto=format&fit=crop')` }}
              />
              <div className="absolute inset-0 bg-white/5 pointer-events-none" />
              
              {/* Fake Markers with Google Colors */}
              <div className="absolute top-[30%] left-[40%] w-10 h-10 bg-primary rounded-full border-4 border-white shadow-2xl animate-bounce flex items-center justify-center text-xs font-black text-white cursor-pointer">05</div>
              <div className="absolute top-[65%] right-[30%] w-10 h-10 bg-accent rounded-full border-4 border-white shadow-2xl animate-bounce [animation-delay:-0.5s] flex items-center justify-center text-xs font-black text-white cursor-pointer">22</div>
              <div className="absolute top-[50%] left-[55%] w-10 h-10 bg-destructive rounded-full border-4 border-white shadow-2xl animate-bounce [animation-delay:-0.8s] flex items-center justify-center text-xs font-black text-white cursor-pointer">45</div>

              <div className="absolute bottom-8 left-8 right-8">
                <Card className="glass p-6 flex justify-between items-center shadow-2xl rounded-3xl border-none">
                  <div>
                    <h3 className="font-black text-slate-900 text-lg">Victoria Hospital, Fort</h3>
                    <p className="text-sm text-slate-500 font-medium">2.4 km • Expected wait: 24 mins</p>
                  </div>
                  <Button className="bg-primary hover:bg-primary/90 text-white font-black px-8 h-12 rounded-2xl shadow-lg shadow-primary/30">Join Queue</Button>
                </Card>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-5 space-y-8">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Active Status</h2>
            <QueueTracker position={5} total={42} />
          </div>
        </div>

        {/* AI Features */}
        <section className="space-y-8">
           <h2 className="text-3xl font-black text-slate-900 tracking-tight">AI Assistance</h2>
           <SmartPlanner />
        </section>

        {/* History */}
        <section id="tokens" className="space-y-8">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Booking History</h2>
              <p className="text-slate-500 font-medium mt-1">Your past visits and current records.</p>
            </div>
            <Button variant="link" className="font-bold text-primary">View All Activities</Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { center: "Cauvery Bhavan", date: "Oct 12, 2024", service: "Aadhaar Update", status: "Done", color: "bg-green-50 text-green-600" },
              { center: "SBI MG Road", date: "Sep 28, 2024", service: "KYC Verification", status: "Done", color: "bg-green-50 text-green-600" },
              { center: "Victoria Hospital", date: "Sep 05, 2024", service: "OPD Visit", status: "Cancelled", color: "bg-red-50 text-red-600" }
            ].map((item, i) => (
              <Card key={i} className="p-6 google-card border-none shadow-md">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h4 className="font-black text-slate-800 text-lg">{item.center}</h4>
                    <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest mt-1">{item.service}</p>
                  </div>
                  <Badge className={`${item.color} border-none font-bold px-3 py-1`}>{item.status}</Badge>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="font-bold text-slate-500">{item.date}</span>
                  <span className="font-black text-slate-400 text-xs">#BLR-00{i+1}</span>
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
