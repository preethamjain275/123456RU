
"use client"

import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Clock, AlertTriangle, Loader2, Sparkles, ShieldCheck, CheckCircle2 } from 'lucide-react'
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
    <Card className="overflow-hidden shadow-lg border-none google-card rounded-2xl">
      <CardHeader className="bg-white border-b border-slate-50 flex flex-row items-center justify-between space-y-0 px-5 py-4">
        <div className="space-y-0.5">
          <CardTitle className="text-base font-black text-slate-900 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            Smart Planner
          </CardTitle>
          <p className="text-[8px] text-slate-500 font-bold leading-tight">Gemini AI pre-checks documents & predicts crowd.</p>
        </div>
      </CardHeader>
      <CardContent className="p-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-5">
          <div className="space-y-1">
            <label className="text-[7px] font-black uppercase tracking-widest text-slate-400">Center</label>
            <Select value={center} onValueChange={setCenter}>
              <SelectTrigger className="h-8 rounded-lg border-slate-200 font-bold text-[8px]">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {CENTERS.map(c => <SelectItem key={c} value={c} className="text-[8px]">{c}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <label className="text-[7px] font-black uppercase tracking-widest text-slate-400">Date</label>
            <Input type="date" className="h-8 rounded-lg border-slate-200 font-bold text-[8px]" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div className="flex items-end">
            <Button 
              className="w-full h-8 bg-primary text-white font-black rounded-lg text-[8px] active:scale-95 transition-all" 
              onClick={handlePlan} 
              disabled={isLoading || !center || !date}
            >
              {isLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : "Plan with AI"}
            </Button>
          </div>
        </div>

        {result && (
          <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="grid grid-cols-2 gap-3">
              <Card className="bg-blue-50/50 border-none p-3 space-y-1 rounded-xl">
                <div className="flex items-center gap-1.5 text-[7px] font-black text-blue-600 uppercase tracking-widest">
                  <Clock className="w-3 h-3" />
                  Best Time
                </div>
                <div className="text-sm font-black text-blue-900">{result.bestTimeToVisit}</div>
              </Card>
              <Card className="bg-green-50/50 border-none p-3 space-y-1 rounded-xl">
                <div className="flex items-center gap-1.5 text-[7px] font-black text-green-600 uppercase tracking-widest">
                  <AlertTriangle className="w-3 h-3" />
                  Crowd
                </div>
                <Badge className={`text-[9px] font-black px-2 py-0.5 rounded-lg border-none ${
                    result.expectedCrowdLevel.toLowerCase().includes('low') ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                  }`}>
                    {result.expectedCrowdLevel}
                </Badge>
              </Card>
            </div>
            
            <Card className="border-primary/10 p-4 space-y-3 rounded-xl bg-white shadow-sm">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-1.5 text-[8px] font-black text-slate-800 uppercase tracking-widest">
                  <ShieldCheck className="w-3.5 h-3.5 text-accent" />
                  AI Checklist
                </div>
                <Badge className="bg-accent/10 text-accent border-none font-black px-2 py-0.5 rounded-md text-[7px]">Verified</Badge>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {result.documentsNeeded.map((doc, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-2 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100">
                    <span className="font-bold text-[8px] text-slate-700 truncate">{doc}</span>
                    <CheckCircle2 className="w-2.5 h-2.5 text-accent" />
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
