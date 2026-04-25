
"use client"

import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Calendar, Clock, AlertTriangle, FileText, Loader2, Sparkles, ShieldCheck, CheckCircle2 } from 'lucide-react'
import { smartVisitPlanner, type SmartVisitPlannerOutput } from '@/ai/flows/smart-visit-planner-flow'
import { Badge } from '@/components/ui/badge'

const CENTERS = [
  "BBMP Office, Jayanagar",
  "Victoria Hospital, Fort",
  "Cauvery Bhavan, Majestic",
  "SBI Branch, MG Road",
  "Aadhaar Seva Kendra, Indiranagar"
]

export function SmartPlanner() {
  const [center, setCenter] = useState('')
  const [date, setDate] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<SmartVisitPlannerOutput | null>(null)

  const handlePlan = async () => {
    if (!center || !date) return
    setIsLoading(true)
    try {
      const data = await smartVisitPlanner({ centerName: center, date })
      setResult(data)
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="overflow-hidden shadow-xl border-none google-card rounded-3xl">
      <CardHeader className="bg-white border-b border-slate-50 flex flex-row items-center justify-between space-y-0 px-8 py-8">
        <div className="space-y-2">
          <CardTitle className="text-2xl font-black text-slate-900 flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-xl">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            Smart Visit Planner & Document Pre-Check
          </CardTitle>
          <p className="text-sm text-slate-500 font-bold">Gemini AI will analyze your request to ensure you have everything needed.</p>
        </div>
      </CardHeader>
      <CardContent className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Service Center</label>
            <Select value={center} onValueChange={setCenter}>
              <SelectTrigger className="h-12 rounded-2xl border-slate-200 font-bold">
                <SelectValue placeholder="Select center" />
              </SelectTrigger>
              <SelectContent>
                {CENTERS.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Visit Date</label>
            <Input type="date" className="h-12 rounded-2xl border-slate-200 font-bold" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div className="flex items-end">
            <Button 
              className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-black rounded-2xl shadow-lg shadow-primary/20 active:scale-95 transition-all" 
              onClick={handlePlan} 
              disabled={isLoading || !center || !date}
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Plan with AI Intelligence"}
            </Button>
          </div>
        </div>

        {result && (
          <div className="space-y-8 animate-in fade-in slide-in-from-top-6 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-blue-50/50 border-none p-8 space-y-4 rounded-3xl">
                <div className="flex items-center gap-3 text-sm font-black text-blue-600 uppercase tracking-widest">
                  <Clock className="w-5 h-5" />
                  Best Time
                </div>
                <div className="text-3xl font-black text-blue-900">{result.bestTimeToVisit}</div>
                <p className="text-xs text-blue-700/70 font-bold">Recommended window for minimum footfall.</p>
              </Card>
              <Card className="bg-green-50/50 border-none p-8 space-y-4 rounded-3xl">
                <div className="flex items-center gap-3 text-sm font-black text-green-600 uppercase tracking-widest">
                  <AlertTriangle className="w-5 h-5" />
                  AI Prediction
                </div>
                <div>
                  <Badge className={`text-xl font-black px-6 py-2 rounded-2xl border-none ${
                    result.expectedCrowdLevel.toLowerCase().includes('low') ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                  }`}>
                    {result.expectedCrowdLevel}
                  </Badge>
                </div>
                <p className="text-xs text-green-700/70 font-bold">Live crowd intelligence for this date.</p>
              </Card>
            </div>
            
            <Card className="border-primary/10 p-8 space-y-6 rounded-[2.5rem] bg-white shadow-xl">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex items-center gap-3 text-sm font-black text-slate-800 uppercase tracking-widest">
                  <ShieldCheck className="w-6 h-6 text-accent" />
                  AI-Generated Document Checklist
                </div>
                <Badge className="bg-accent/10 text-accent border-none font-black px-4 py-1.5 rounded-xl">Verified by Gemini</Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {result.documentsNeeded.map((doc, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-4 bg-slate-50 p-6 rounded-2xl border border-slate-100 group hover:border-accent transition-all animate-in slide-in-from-left duration-300" style={{ animationDelay: `${idx * 100}ms` }}>
                    <div className="flex items-center gap-4">
                      <div className="w-3 h-3 rounded-full bg-accent" />
                      <span className="font-bold text-slate-700">{doc}</span>
                    </div>
                    <CheckCircle2 className="w-5 h-5 text-slate-200 group-hover:text-accent transition-colors" />
                  </div>
                ))}
              </div>
              
              <div className="p-6 bg-slate-900 text-white rounded-3xl flex items-center justify-between">
                <div>
                  <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">QueueSmart Protip</p>
                  <p className="text-sm font-bold">"Bring your original Aadhaar Card and a mobile number linked to it for OTP verification."</p>
                </div>
                <Sparkles className="w-8 h-8 text-google-yellow fill-google-yellow" />
              </div>
            </Card>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
