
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
    <Card className="overflow-hidden shadow-lg border-none">
      <CardHeader className="bg-slate-900 text-white flex flex-row items-center justify-between space-y-0">
        <div className="space-y-1">
          <CardTitle className="text-xl flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent" />
            Smart Visit Planner
          </CardTitle>
          <p className="text-xs text-slate-400">AI-powered scheduling for Bangalore centers</p>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Service Center</label>
            <Select value={center} onValueChange={setCenter}>
              <SelectTrigger>
                <SelectValue placeholder="Select center" />
              </SelectTrigger>
              <SelectContent>
                {CENTERS.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Visit Date</label>
            <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div className="flex items-end">
            <Button className="w-full h-10 bg-accent hover:bg-accent/90" onClick={handlePlan} disabled={isLoading || !center || !date}>
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Plan My Visit"}
            </Button>
          </div>
        </div>

        {result && (
          <div className="space-y-4 animate-in fade-in slide-in-from-top-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="bg-slate-50 border-none p-4 space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                  <Clock className="w-4 h-4 text-primary" />
                  Best Time to Visit
                </div>
                <div className="text-2xl font-bold text-primary">{result.bestTimeToVisit}</div>
              </Card>
              <Card className="bg-slate-50 border-none p-4 space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                  <AlertTriangle className="w-4 h-4 text-orange-500" />
                  Expected Crowd Level
                </div>
                <Badge variant={result.expectedCrowdLevel.toLowerCase().includes('low') ? 'secondary' : 'destructive'} className="text-lg px-4 py-1">
                  {result.expectedCrowdLevel}
                </Badge>
              </Card>
            </div>
            
            <Card className="border-slate-100 p-4 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                <FileText className="w-4 h-4 text-primary" />
                Required Documents Checklist
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {result.documentsNeeded.map((doc, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-slate-600 bg-white p-2 rounded-lg border border-slate-50">
                    <div className="w-2 h-2 rounded-full bg-accent" />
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
