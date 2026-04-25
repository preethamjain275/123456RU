
"use client"

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'
import { Clock, Users, ArrowUpRight, Bell, BellOff, Sparkles } from 'lucide-react'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'

export function QueueTracker({ position, total }: { position: number, total: number }) {
  const [isNotified, setIsNotified] = useState(true)
  const data = [
    { name: 'Ahead', value: position - 1 },
    { name: 'Total', value: total - (position - 1) },
  ]
  const COLORS = ['#4285F4', '#F1F5F9']

  return (
    <Card className="border-none shadow-xl rounded-2xl overflow-hidden bg-white h-full">
      <CardContent className="p-5 space-y-6">
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              <span className="text-[8px] font-black uppercase tracking-widest text-red-500">Live Status</span>
            </div>
            <h2 className="text-sm font-black text-slate-900 tracking-tight leading-none">Victoria Hospital</h2>
            <p className="text-slate-500 text-[9px] font-bold">OPD • #BLR-42</p>
          </div>
          <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-lg border border-slate-100">
            {isNotified ? <Bell className="w-3.5 h-3.5 text-primary fill-primary/10"/> : <BellOff className="w-3.5 h-3.5 text-slate-300"/>}
            <Switch checked={isNotified} onCheckedChange={setIsNotified} className="h-4 w-8 [&_span]:h-3 [&_span]:w-3" />
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-4">
          <div className="relative w-48 h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={85}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                  startAngle={90}
                  endAngle={450}
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-black text-primary drop-shadow-sm">#{position}</span>
              <span className="text-[8px] font-black uppercase text-slate-400 tracking-widest mt-1">Position</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 w-full">
            <div className="bg-slate-50 rounded-xl p-3.5 space-y-1 flex flex-col items-center border border-slate-100">
              <div className="flex items-center gap-1.5 text-slate-400 font-black text-[8px] uppercase tracking-widest">
                <Clock className="w-3 h-3 text-primary" /> Est. Wait
              </div>
              <div className="text-xl font-black text-slate-800">24 <span className="text-[10px] font-bold text-slate-400">min</span></div>
              <Badge className="bg-primary/10 text-primary border-none font-bold py-0 px-2 text-[7px] h-4">
                AI Predicted
              </Badge>
            </div>
            
            <div className="bg-slate-50 rounded-xl p-3.5 space-y-1 flex flex-col items-center border border-slate-100">
              <div className="flex items-center gap-1.5 text-slate-400 font-black text-[8px] uppercase tracking-widest">
                <Users className="w-3 h-3 text-accent" /> Serving
              </div>
              <div className="text-xl font-black text-slate-800">#038</div>
              <div className="text-[7px] text-slate-400 font-bold uppercase">Refreshing...</div>
            </div>
          </div>
        </div>

        <div className="bg-primary/5 rounded-xl p-3 flex items-center justify-between border border-primary/10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-white rounded-lg shadow-sm flex items-center justify-center text-primary font-black border border-primary/10">
              <ArrowUpRight className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-800">Your turn soon!</p>
              <p className="text-[8px] text-slate-500 font-bold leading-tight">Stay near counter 04.</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
