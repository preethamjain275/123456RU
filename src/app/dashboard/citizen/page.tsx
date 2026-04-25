
import { AIChatbot } from '@/components/citizen/AIChatbot'
import { QueueTracker } from '@/components/citizen/QueueTracker'
import { SmartPlanner } from '@/components/citizen/SmartPlanner'
import { Card, CardContent } from '@/components/ui/card'
import { MapPin, Search, Filter } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Footer } from '@/components/layout/Footer'

export default function CitizenDashboard() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary py-4 px-6 text-white sticky top-0 z-40 shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-primary font-bold">Q</div>
            <h1 className="text-xl font-bold tracking-tight">Citizen Dashboard</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold opacity-80">Welcome,</p>
              <p className="text-sm font-bold">Arjun Sharma</p>
            </div>
            <div className="w-10 h-10 bg-accent rounded-full border-2 border-white/20" />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8 space-y-12">
        {/* Quick Stats/Search Area */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-8">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <h2 className="text-2xl font-black text-slate-800 flex items-center gap-2">
                <MapPin className="w-6 h-6 text-accent" />
                Find Service Centers
              </h2>
              <div className="flex gap-2 w-full md:w-auto">
                <div className="relative flex-1 md:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input className="pl-10 bg-white" placeholder="Search areas or services..." />
                </div>
                <Button variant="outline" size="icon">
                  <Filter className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Mock Map Container */}
            <Card className="h-[450px] bg-slate-200 border-none shadow-inner relative overflow-hidden group">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1596402184320-417d7178b2cd?q=80&w=2070&auto=format&fit=crop')` }}
              />
              <div className="absolute inset-0 bg-slate-900/10 pointer-events-none" />
              
              {/* Fake Markers */}
              <div className="absolute top-1/4 left-1/3 w-8 h-8 bg-green-500 rounded-full border-4 border-white shadow-lg animate-bounce flex items-center justify-center text-[10px] font-bold text-white">05</div>
              <div className="absolute top-2/3 right-1/4 w-8 h-8 bg-orange-500 rounded-full border-4 border-white shadow-lg animate-bounce [animation-delay:-0.5s] flex items-center justify-center text-[10px] font-bold text-white">22</div>
              <div className="absolute top-1/2 left-1/2 w-8 h-8 bg-red-500 rounded-full border-4 border-white shadow-lg animate-bounce [animation-delay:-0.8s] flex items-center justify-center text-[10px] font-bold text-white">45</div>

              <div className="absolute bottom-6 left-6 right-6">
                <Card className="glass p-4 flex justify-between items-center shadow-2xl">
                  <div>
                    <h3 className="font-bold text-primary">Victoria Hospital</h3>
                    <p className="text-xs text-slate-500">2.4 km away • 12 mins travel</p>
                  </div>
                  <Button className="bg-accent hover:bg-accent/90">Join Queue</Button>
                </Card>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-4 space-y-8">
            <h2 className="text-2xl font-black text-slate-800">Your Active Tokens</h2>
            <QueueTracker position={5} total={42} />
          </div>
        </section>

        {/* Smart Planner */}
        <section id="planner">
          <SmartPlanner />
        </section>

        {/* Previous Tokens Mock List */}
        <section id="tokens" className="space-y-6">
          <h2 className="text-2xl font-black text-slate-800">Booking History</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { center: "Cauvery Bhavan", date: "Oct 12, 2024", service: "Aadhaar Update", status: "Done" },
              { center: "SBI MG Road", date: "Sep 28, 2024", service: "KYC Verification", status: "Done" },
              { center: "Victoria Hospital", date: "Sep 05, 2024", service: "OPD Visit", status: "Cancelled" }
            ].map((item, i) => (
              <Card key={i} className="p-4 shadow-sm border-slate-100 hover:shadow-md transition-all">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-bold text-primary">{item.center}</h4>
                    <p className="text-[10px] uppercase font-bold text-slate-400">{item.service}</p>
                  </div>
                  <Badge variant={item.status === 'Done' ? 'secondary' : 'outline'}>{item.status}</Badge>
                </div>
                <div className="flex justify-between items-center text-xs text-slate-500">
                  <span>{item.date}</span>
                  <span className="font-bold">#BLR-00{i+1}</span>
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
