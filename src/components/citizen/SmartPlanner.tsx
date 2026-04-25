
"use client"

import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Calendar, Clock, AlertTriangle, FileText, Loader2, Sparkles } from 'lucide-react'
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
            Smart Visit Planner
          </CardTitle>
          <p className="text-sm text-slate-500 font-medium">Predict crowd levels and required documents with AI.</p>
        </div>
      </CardHeader>
      <CardContent className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Service Center</label>
            <Select value={center} onValueChange={setCenter}>
              <SelectTrigger className="h-12 rounded-2xl border-slate-200">
                <SelectValue placeholder="Select center" />
              </SelectTrigger>
              <SelectContent>
                {CENTERS.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Visit Date</label>
            <Input type="date" className="h-12 rounded-2xl border-slate-200" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div className="flex items-end">
            <Button 
              className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-black rounded-2xl shadow-lg shadow-primary/20 active:scale-95 transition-all" 
              onClick={handlePlan} 
              disabled={isLoading || !center || !date}
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Plan My Visit"}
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
                <p className="text-xs text-blue-700/70 font-bold">Recommended for minimum wait time.</p>
              </Card>
              <Card className="bg-green-50/50 border-none p-8 space-y-4 rounded-3xl">
                <div className="flex items-center gap-3 text-sm font-black text-green-600 uppercase tracking-widest">
                  <AlertTriangle className="w-5 h-5" />
                  Crowd Level
                </div>
                <div>
                  <Badge className={`text-xl font-black px-6 py-2 rounded-2xl border-none ${
                    result.expectedCrowdLevel.toLowerCase().includes('low') ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                  }`}>
                    {result.expectedCrowdLevel}
                  </Badge>
                </div>
                <p className="text-xs text-green-700/70 font-bold">Based on historical data for this date.</p>
              </Card>
            </div>
            
            <Card className="border-slate-100 p-8 space-y-6 rounded-3xl bg-slate-50/50">
              <div className="flex items-center gap-3 text-sm font-black text-slate-800 uppercase tracking-widest">
                <FileText className="w-5 h-5 text-red-500" />
                Required Documents Checklist
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {result.documentsNeeded.map((doc, idx) => (
                  <li key={idx} className="flex items-center gap-4 text-sm font-bold text-slate-700 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm animate-in slide-in-from-left duration-300" style={{ animationDelay: `${idx * 100}ms` }}>
                    <div className="w-3 h-3 rounded-full bg-primary" />
                    {doc}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
