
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
    <Card className="border-none shadow-2xl rounded-[2.5rem] overflow-hidden bg-white h-full">
      <CardContent className="p-8 space-y-8">
        <div className="flex justify-between items-start">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
              </span>
              <span className="text-[9px] font-black uppercase tracking-widest text-red-500">Live Queue Status</span>
            </div>
            <h2 className="text-xl font-black text-slate-900 tracking-tight leading-none">Victoria Hospital</h2>
            <p className="text-slate-500 text-xs font-bold">OPD Consultation • #BLR-42</p>
          </div>
          <div className="flex items-center gap-3 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
            {isNotified ? <Bell className="w-4 h-4 text-primary fill-primary/10"/> : <BellOff className="w-4 h-4 text-slate-300"/>}
            <Switch checked={isNotified} onCheckedChange={setIsNotified} className="data-[state=checked]:bg-primary h-5 w-9 [&_span]:h-4 [&_span]:w-4 [&_span]:data-[state=checked]:translate-x-4" />
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-6">
          <div className="relative w-60 h-60">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={85}
                  outerRadius={110}
                  paddingAngle={6}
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
              <span className="text-6xl font-black text-primary drop-shadow-sm">#{position}</span>
              <span className="text-[9px] font-black uppercase text-slate-400 tracking-[0.2em] mt-1">Position</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
            <div className="bg-slate-50 rounded-[2rem] p-6 space-y-2 flex flex-col items-center border border-slate-100 shadow-inner">
              <div className="flex items-center gap-2 text-slate-400 font-black text-[9px] uppercase tracking-widest">
                <Clock className="w-3.5 h-3.5 text-primary" /> Estimated Wait
              </div>
              <div className="text-3xl font-black text-slate-800">~24 <span className="text-xs font-bold text-slate-400">min</span></div>
              <Badge className="bg-primary/10 text-primary border-none font-bold py-0.5 px-3 flex items-center gap-1 text-[10px]">
                <Sparkles className="w-3 h-3" /> AI Predicted
              </Badge>
            </div>
            
            <div className="bg-slate-50 rounded-[2rem] p-6 space-y-2 flex flex-col items-center border border-slate-100 shadow-inner">
              <div className="flex items-center gap-2 text-slate-400 font-black text-[9px] uppercase tracking-widest">
                <Users className="w-3.5 h-3.5 text-accent" /> Currently Serving
              </div>
              <div className="text-3xl font-black text-slate-800">#038</div>
              <div className="text-[9px] text-slate-400 font-bold">Refreshing in 2 mins...</div>
            </div>
          </div>
        </div>

        <div className="bg-primary/5 rounded-2xl p-5 flex items-center justify-between border border-primary/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary font-black border border-primary/10">
              <ArrowUpRight className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-black text-slate-800">Your turn is arriving soon!</p>
              <p className="text-[10px] text-slate-500 font-bold leading-tight">Stay near counter 04. You are next but four.</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
