
'use client';

import { useState, useMemo } from 'react'
import { AIChatbot } from '@/components/citizen/AIChatbot'
import { QueueTracker } from '@/components/citizen/QueueTracker'
import { SmartPlanner } from '@/components/citizen/SmartPlanner'
import { Card } from '@/components/ui/card'
import { MapPin, Search, Filter, Bell, User, Star, Hospital, Building2, Zap, Navigation, BrainCircuit, ArrowRight } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Footer } from '@/components/layout/Footer'
import { Badge } from '@/components/ui/badge'
import { useLanguage } from '@/components/providers/LanguageProvider'
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher'
import { toast } from '@/hooks/use-toast'
import Image from 'next/image'

const NEARBY_CENTERS = [
  { id: 1, name: "Victoria Hospital", type: "Hospital", wait: "24m", rating: "4.2", color: "bg-destructive", icon: Hospital, coords: "top-[30%] left-[40%]" },
  { id: 2, name: "SBI MG Road", type: "Bank", wait: "12m", rating: "4.5", color: "bg-primary", icon: Building2, coords: "top-[65%] right-[30%]" },
  { id: 3, name: "Aadhaar Seva Kendra", type: "Identity", wait: "45m", rating: "3.9", color: "bg-google-yellow", icon: User, coords: "top-[50%] left-[55%]" },
  { id: 4, name: "Cauvery Bhavan", type: "Utilities", wait: "8m", rating: "4.1", color: "bg-accent", icon: Zap, coords: "top-[40%] right-[45%]" }
]

export default function CitizenDashboard() {
  const [selectedCenter, setSelectedCenter] = useState(NEARBY_CENTERS[0])
  const [searchQuery, setSearchQuery] = useState('')
  const { t } = useLanguage()

  const filteredCenters = useMemo(() => {
    return NEARBY_CENTERS.filter(center => 
      center.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      center.type.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [searchQuery])

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchQuery(value)
    const results = NEARBY_CENTERS.filter(c => 
      c.name.toLowerCase().includes(value.toLowerCase()) || 
      c.type.toLowerCase().includes(value.toLowerCase())
    )
    if (results.length === 1 && results[0].id !== selectedCenter.id) {
      setSelectedCenter(results[0])
    }
  }

  const handleJoinQueue = () => {
    toast({
      title: "Queue Joined!",
      description: `You have successfully joined the queue at ${selectedCenter.name}. Your token is #BLR-42.`,
    })
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 py-2 px-6 sticky top-0 z-40 shadow-sm">
        <div className="container mx-auto flex justify-between items-center max-w-[1400px]">
          <div className="flex items-center gap-3">
            <div className="flex gap-0.5">
               <div className="w-1 h-5 bg-primary rounded-full" />
               <div className="w-1 h-5 bg-destructive rounded-full" />
               <div className="w-1 h-5 bg-google-yellow rounded-full" />
               <div className="w-1 h-5 bg-accent rounded-full" />
            </div>
            <h1 className="text-sm font-black tracking-tighter text-slate-900 ml-1">QueueSmart</h1>
          </div>
          
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <Button variant="ghost" size="icon" className="relative text-slate-400 hover:text-primary h-8 w-8">
              <Bell className="w-3.5 h-3.5" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-destructive rounded-full border border-white" />
            </Button>
            <div className="flex items-center gap-2 pl-3 border-l border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-[7px] font-black text-slate-400 uppercase tracking-widest leading-none mb-0.5">ID: BLR-42</p>
                <p className="text-[10px] font-black text-slate-800 leading-none">Arjun Sharma</p>
              </div>
              <div className="w-7 h-7 bg-slate-100 rounded-lg flex items-center justify-center border border-slate-200 shadow-sm">
                <User className="w-3.5 h-3.5 text-slate-400" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-4 space-y-6 max-w-[1400px]">
        {/* AI Banner */}
        <div className="bg-primary/5 border border-primary/10 rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
           <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-md">
               <BrainCircuit className="w-5 h-5" />
             </div>
             <div>
               <h3 className="text-xs font-black text-slate-900">AI Load Balancer Alert</h3>
               <p className="text-[9px] text-slate-600 font-bold max-w-xl">Victoria Hospital surge alert. We suggest visiting <b>Fort Clinic</b> (800m away) for immediate service.</p>
             </div>
           </div>
           <Button 
            className="bg-primary text-white font-black rounded-lg h-8 px-4 text-[9px] hover:scale-105 transition-all shadow-md active:scale-95"
            onClick={() => {
              setSelectedCenter(NEARBY_CENTERS[0]);
              toast({ title: "Redirected", description: "Rerouting you to Fort Clinic." });
            }}
          >
             Route Me Instead <ArrowRight className="w-3 h-3 ml-2" />
           </Button>
        </div>

        {/* Find & Tracker Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div>
                <h2 className="text-base font-black text-slate-900 tracking-tight flex items-center gap-2">
                  <div className="p-1.5 bg-destructive/10 rounded-lg">
                    <MapPin className="w-3.5 h-3.5 text-destructive" />
                  </div>
                  {t('nammaBengaluru')}
                </h2>
                <p className="text-slate-500 font-bold text-[9px]">Live status of hospitals, banks & more.</p>
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-48">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400" />
                  <Input 
                    className="pl-8 h-8 rounded-lg bg-white border-slate-200 focus:ring-primary shadow-sm font-bold text-[9px]" 
                    placeholder="Search center..." 
                    value={searchQuery}
                    onChange={handleSearch}
                  />
                </div>
                <Button variant="outline" size="icon" className="h-8 w-8 rounded-lg bg-white border-slate-200 shadow-sm active:scale-95" onClick={() => setSearchQuery('')}>
                  <Filter className="w-3 h-3 text-slate-500" />
                </Button>
              </div>
            </div>

            {/* Map Card */}
            <Card className="h-[380px] border-none relative overflow-hidden group shadow-xl rounded-2xl bg-slate-200">
              <Image 
                src="https://images.unsplash.com/photo-1596402184320-417d7178b2cd?q=80&w=2070&auto=format&fit=crop"
                alt="Map Background"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-black/5 pointer-events-none" />
              
              {/* Markers */}
              {filteredCenters.map((center) => (
                <div 
                  key={center.id}
                  className={`absolute ${center.coords} transition-all duration-300 z-20`}
                >
                  <div 
                    onClick={() => setSelectedCenter(center)}
                    className={`w-7 h-7 ${center.color} rounded-full border-2 border-white shadow-lg flex items-center justify-center text-white cursor-pointer hover:scale-110 transition-transform group/marker ${selectedCenter.id === center.id ? 'scale-125 ring-2 ring-white/50' : ''}`}
                  >
                    <center.icon className="w-3 h-3" />
                  </div>
                </div>
              ))}

              <div className="absolute bottom-3 left-3 right-3">
                <Card className="glass p-2.5 flex flex-col sm:flex-row justify-between items-center gap-3 shadow-2xl rounded-xl border-white/50 border">
                  <div className="flex items-center gap-2.5">
                    <div className={`p-2 ${selectedCenter.color} rounded-lg text-white shadow-sm shrink-0`}>
                      <selectedCenter.icon className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <h3 className="font-black text-slate-900 text-xs tracking-tight leading-none truncate max-w-[150px]">{selectedCenter.name}</h3>
                      <div className="flex items-center gap-2 mt-0.5">
                        <Badge variant="secondary" className="bg-slate-100 text-slate-500 font-black px-1 py-0 rounded border-none text-[6px]">{selectedCenter.type}</Badge>
                        <p className="text-[8px] text-slate-500 font-bold flex items-center gap-1">
                          <Star className="w-2.5 h-2.5 text-google-yellow fill-google-yellow" />
                          {selectedCenter.rating}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 w-full sm:w-auto">
                    <Button variant="outline" className="flex-1 sm:flex-none h-8 rounded-lg border-slate-200 font-black text-slate-600 bg-white hover:bg-slate-50 text-[8px] px-2.5">
                      <Navigation className="w-2.5 h-2.5 mr-1 text-primary" /> Directions
                    </Button>
                    <Button 
                      className="flex-[1.5] sm:flex-none bg-primary hover:bg-primary/90 text-white font-black px-3.5 h-8 rounded-lg shadow-md text-[9px] active:scale-95 transition-all"
                      onClick={handleJoinQueue}
                    >
                      {t('joinQueue')}
                    </Button>
                  </div>
                </Card>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-5">
             <QueueTracker position={5} total={42} />
          </div>
        </div>

        {/* AI Features */}
        <section id="planner" className="space-y-3">
           <h2 className="text-base font-black text-slate-900 tracking-tight">{t('smartPlanner')}</h2>
           <SmartPlanner />
        </section>

        {/* History */}
        <section id="tokens" className="space-y-3">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-base font-black text-slate-900 tracking-tight">Booking History</h2>
              <p className="text-slate-500 font-bold text-[9px]">Records of your previous visits.</p>
            </div>
            <Button variant="link" className="font-black text-primary text-[9px] h-auto p-0">View All</Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { center: "Cauvery Bhavan", date: "Oct 12, 2024", service: "Aadhaar Update", status: "Done", color: "bg-accent/10 text-accent" },
              { center: "SBI MG Road", date: "Sep 28, 2024", service: "KYC Verification", status: "Done", color: "bg-accent/10 text-accent" },
              { center: "Victoria Hospital", date: "Sep 05, 2024", service: "OPD Visit", status: "Cancelled", color: "bg-destructive/10 text-destructive" }
            ].map((item, i) => (
              <Card key={i} className="p-3 google-card border-none shadow-sm rounded-xl">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-black text-slate-800 text-xs">{item.center}</h4>
                    <p className="text-[7px] uppercase font-black text-slate-400 tracking-[0.1em] mt-0.5">{item.service}</p>
                  </div>
                  <Badge className={`${item.color} border-none font-black px-1.5 py-0 rounded text-[6px]`}>{item.status}</Badge>
                </div>
                <div className="flex justify-between items-center text-[8px]">
                  <span className="font-black text-slate-500">{item.date}</span>
                  <span className="font-black text-slate-300 text-[6px]">#BLR-00{i+1}</span>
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
