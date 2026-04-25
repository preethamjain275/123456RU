
"use client"

import { useState, useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'
import { Clock, Users, ArrowUpRight, Bell, BellOff } from 'lucide-react'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'

export function QueueTracker({ position, total }: { position: number, total: number }) {
  const [isNotified, setIsNotified] = useState(true)
  const data = [
    { name: 'Ahead', value: position - 1 },
    { name: 'Total', value: total - (position - 1) },
  ]
  const COLORS = ['#7342F5', '#E2E8F0']

  return (
    <Card className="shadow-2xl border-none overflow-hidden glass">
      <CardContent className="p-8 space-y-8">
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-tighter text-red-500">Live Status</span>
            </div>
            <h2 className="text-3xl font-extrabold text-primary">Victoria Hospital</h2>
            <p className="text-muted-foreground text-sm font-medium">OPD Consultation • BLR-HOSP-2024-042</p>
          </div>
          <div className="flex items-center gap-3 bg-slate-50 p-2 rounded-xl border">
            <span className="text-xs font-bold text-slate-500">{isNotified ? <Bell className="w-4 h-4"/> : <BellOff className="w-4 h-4"/>}</span>
            <Switch checked={isNotified} onCheckedChange={setIsNotified} />
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-around gap-8">
          <div className="relative w-64 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl font-black text-primary">#{position}</span>
              <span className="text-[10px] font-bold uppercase text-slate-400">Position</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 w-full md:w-auto">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 space-y-1 flex flex-col items-center md:items-start min-w-[200px]">
              <div className="flex items-center gap-2 text-slate-400 font-bold text-[10px] uppercase">
                <Clock className="w-3 h-3" /> Estimated Wait
              </div>
              <div className="text-3xl font-black text-primary">~24 <span className="text-sm font-medium text-slate-400">min</span></div>
              <Badge variant="outline" className="text-[10px] bg-slate-50">Predicted by Gemini AI</Badge>
            </div>
            
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 space-y-1 flex flex-col items-center md:items-start min-w-[200px]">
              <div className="flex items-center gap-2 text-slate-400 font-bold text-[10px] uppercase">
                <Users className="w-3 h-3" /> Currently Serving
              </div>
              <div className="text-3xl font-black text-accent">#038</div>
              <div className="text-[10px] text-slate-400">Next update in 2 mins</div>
            </div>
          </div>
        </div>

        <div className="bg-primary/5 rounded-2xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary font-bold">
              <ArrowUpRight className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-bold text-primary">Your turn is arriving soon!</p>
              <p className="text-xs text-slate-500">We'll notify you when you are 3 positions away.</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
