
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
import { PlaceHolderImages } from '@/lib/placeholder-images'

const NEARBY_CENTERS = [
  { id: 1, name: "Victoria Hospital", type: "Hospital", wait: "24m", rating: "4.2", color: "bg-destructive", icon: Hospital, coords: "top-[25%] left-[35%]" },
  { id: 2, name: "SBI MG Road", type: "Bank", wait: "12m", rating: "4.5", color: "bg-primary", icon: Building2, coords: "top-[60%] right-[25%]" },
  { id: 3, name: "Aadhaar Seva Kendra", type: "Identity", wait: "45m", rating: "3.9", color: "bg-google-yellow", icon: User, coords: "top-[45%] left-[50%]" },
  { id: 4, name: "Cauvery Bhavan", type: "Utilities", wait: "8m", rating: "4.1", color: "bg-accent", icon: Zap, coords: "top-[35%] right-[40%]" }
]

export default function CitizenDashboard() {
  const [selectedCenter, setSelectedCenter] = useState(NEARBY_CENTERS[0])
  const [searchQuery, setSearchQuery] = useState('')
  const { t } = useLanguage()

  const mapImage = PlaceHolderImages.find(img => img.id === 'bangalore-city')?.imageUrl || 'https://images.unsplash.com/photo-1596402184320-417d7178b2cd?q=80&w=2070&auto=format&fit=crop'

  const filteredCenters = useMemo(() => {
    return NEARBY_CENTERS.filter(center => 
      center.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      center.type.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [searchQuery])

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value)
  }

  const handleJoinQueue = () => {
    toast({
      title: "Queue Joined!",
      description: `You have successfully joined the queue at ${selectedCenter.name}. Your token is #BLR-42.`,
    })
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 py-2 px-6 sticky top-0 z-40 shadow-sm shrink-0">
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
                <p className="text-[9px] font-black text-slate-800 leading-none">Arjun Sharma</p>
              </div>
              <div className="w-7 h-7 bg-slate-100 rounded-lg flex items-center justify-center border border-slate-200 shadow-sm">
                <User className="w-3.5 h-3.5 text-slate-400" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-3 space-y-4 max-w-[1400px] overflow-auto">
        {/* AI Banner - More Compact */}
        <div className="bg-primary/5 border border-primary/10 rounded-xl p-2.5 flex flex-col md:flex-row items-center justify-between gap-3 shrink-0">
           <div className="flex items-center gap-2.5">
             <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white shadow-sm">
               <BrainCircuit className="w-4 h-4" />
             </div>
             <div>
               <h3 className="text-[10px] font-black text-slate-900">AI Load Balancer</h3>
               <p className="text-[8px] text-slate-600 font-bold max-w-xl leading-tight">Victoria surge alert. Suggesting <b>Fort Clinic</b> (800m away) for 0 min wait.</p>
             </div>
           </div>
           <Button 
            className="bg-primary text-white font-black rounded-lg h-7 px-3 text-[8px] hover:scale-105 transition-all shadow-md active:scale-95 whitespace-nowrap"
            onClick={() => toast({ title: "Redirected", description: "Rerouting to Fort Clinic." })}
          >
             Route Me <ArrowRight className="w-2.5 h-2.5 ml-1.5" />
           </Button>
        </div>

        {/* Main Dashboard Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Left Column: Map & Search */}
          <div className="lg:col-span-8 space-y-3">
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
              <div>
                <h2 className="text-sm font-black text-slate-900 tracking-tight flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-destructive" />
                  {t('nammaBengaluru')}
                </h2>
                <p className="text-slate-500 font-bold text-[8px]">Live status of nearby centers.</p>
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-40">
                  <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400" />
                  <Input 
                    className="pl-7 h-7 rounded-lg bg-white border-slate-200 focus:ring-primary shadow-sm font-bold text-[8px]" 
                    placeholder="Search place..." 
                    value={searchQuery}
                    onChange={handleSearch}
                  />
                </div>
                <Button variant="outline" size="icon" className="h-7 w-7 rounded-lg bg-white border-slate-200 shadow-sm active:scale-95" onClick={() => setSearchQuery('')}>
                  <Filter className="w-3 h-3 text-slate-500" />
                </Button>
              </div>
            </div>

            {/* Map Card - Optimized for Visibility */}
            <Card className="h-[320px] border-none relative overflow-hidden group shadow-lg rounded-2xl bg-slate-200">
              <Image 
                src={mapImage}
                alt="Map Background"
                fill
                className="object-cover opacity-80"
                priority
                data-ai-hint="Bangalore cityscape"
              />
              <div className="absolute inset-0 bg-white/10 pointer-events-none" />
              
              {/* Markers */}
              {filteredCenters.map((center) => (
                <div 
                  key={center.id}
                  className={`absolute ${center.coords} transition-all duration-300 z-20`}
                >
                  <div 
                    onClick={() => setSelectedCenter(center)}
                    className={`w-6 h-6 ${center.color} rounded-full border-2 border-white shadow-lg flex items-center justify-center text-white cursor-pointer hover:scale-110 transition-transform ${selectedCenter.id === center.id ? 'scale-125 ring-2 ring-white/50' : ''}`}
                  >
                    <center.icon className="w-3 h-3" />
                  </div>
                </div>
              ))}

              <div className="absolute bottom-3 left-3 right-3">
                <Card className="glass p-2 flex flex-col sm:flex-row justify-between items-center gap-3 shadow-xl rounded-xl border-white/50 border">
                  <div className="flex items-center gap-2">
                    <div className={`p-1.5 ${selectedCenter.color} rounded-lg text-white shadow-sm`}>
                      <selectedCenter.icon className="w-3 h-3" />
                    </div>
                    <div>
                      <h3 className="font-black text-slate-900 text-[10px] tracking-tight leading-none truncate max-w-[120px]">{selectedCenter.name}</h3>
                      <p className="text-[7px] text-slate-500 font-bold flex items-center gap-1 mt-0.5">
                        <Star className="w-2 h-2 text-google-yellow fill-google-yellow" />
                        {selectedCenter.rating} • {selectedCenter.wait} wait
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2 w-full sm:w-auto">
                    <Button variant="outline" className="flex-1 sm:flex-none h-7 rounded-lg border-slate-200 font-black text-slate-600 bg-white text-[8px] px-2">
                      <Navigation className="w-2.5 h-2.5 mr-1 text-primary" /> Map
                    </Button>
                    <Button 
                      className="flex-[1.5] sm:flex-none bg-primary hover:bg-primary/90 text-white font-black px-3 h-7 rounded-lg shadow-md text-[8px] active:scale-95"
                      onClick={handleJoinQueue}
                    >
                      {t('joinQueue')}
                    </Button>
                  </div>
                </Card>
              </div>
            </Card>

            {/* Nearby List - Ensuring visibility of locations */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 overflow-x-auto pb-1">
              {filteredCenters.map(center => (
                <Card 
                  key={center.id} 
                  className={`p-2 cursor-pointer transition-all border-none ${selectedCenter.id === center.id ? 'bg-primary text-white' : 'bg-white text-slate-600'} shadow-sm hover:shadow-md rounded-xl shrink-0`}
                  onClick={() => setSelectedCenter(center)}
                >
                  <div className="flex items-center gap-2">
                    <div className={`p-1 rounded-md ${selectedCenter.id === center.id ? 'bg-white/20' : center.color + '/10 ' + center.color.replace('bg-', 'text-')}`}>
                      <center.icon className="w-3 h-3" />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-[8px] font-black truncate">{center.name}</p>
                      <p className="text-[7px] font-bold opacity-70">{center.wait}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Right Column: Tracker */}
          <div className="lg:col-span-4 h-full">
             <QueueTracker position={5} total={42} />
          </div>
        </div>

        {/* AI Features - Compact View */}
        <section id="planner" className="space-y-2 pb-6">
           <h2 className="text-sm font-black text-slate-900 tracking-tight">{t('smartPlanner')}</h2>
           <SmartPlanner />
        </section>
      </main>

      <AIChatbot />
      <Footer />
    </div>
  )
}
