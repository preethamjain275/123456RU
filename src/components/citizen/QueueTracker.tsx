
"use client"

import { useState } from 'react'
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
  const COLORS = ['#4285F4', '#F1F5F9']

  return (
    <Card className="border-none shadow-lg rounded-2xl overflow-hidden bg-white h-full">
      <CardContent className="p-4 space-y-4">
        <div className="flex justify-between items-start">
          <div className="space-y-0.5">
            <div className="flex items-center gap-1">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-500"></span>
              </span>
              <span className="text-[7px] font-black uppercase tracking-widest text-red-500">Active</span>
            </div>
            <h2 className="text-xs font-black text-slate-900 tracking-tight leading-none">Victoria Hospital</h2>
            <p className="text-slate-400 text-[8px] font-bold">#BLR-42</p>
          </div>
          <div className="flex items-center gap-1.5 bg-slate-50 p-1 rounded-lg border border-slate-100">
            {isNotified ? <Bell className="w-3 h-3 text-primary"/> : <BellOff className="w-3 h-3 text-slate-300"/>}
            <Switch checked={isNotified} onCheckedChange={setIsNotified} className="h-3 w-6 [&_span]:h-2 [&_span]:w-2" />
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-3">
          <div className="relative w-36 h-36">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={65}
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
              <span className="text-2xl font-black text-primary">#{position}</span>
              <span className="text-[7px] font-black uppercase text-slate-400 tracking-widest">Position</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 w-full">
            <div className="bg-slate-50 rounded-xl p-2.5 flex flex-col items-center border border-slate-100">
              <div className="flex items-center gap-1 text-slate-400 font-black text-[7px] uppercase tracking-widest">
                <Clock className="w-2.5 h-2.5 text-primary" /> Wait
              </div>
              <div className="text-base font-black text-slate-800">24 <span className="text-[8px] font-bold text-slate-400">m</span></div>
              <Badge className="bg-primary/10 text-primary border-none font-bold h-3 text-[6px] px-1.5 mt-1">
                AI
              </Badge>
            </div>
            
            <div className="bg-slate-50 rounded-xl p-2.5 flex flex-col items-center border border-slate-100">
              <div className="flex items-center gap-1 text-slate-400 font-black text-[7px] uppercase tracking-widest">
                <Users className="w-2.5 h-2.5 text-accent" /> Active
              </div>
              <div className="text-base font-black text-slate-800">#038</div>
              <div className="text-[6px] text-slate-400 font-bold uppercase mt-1">Live</div>
            </div>
          </div>
        </div>

        <div className="bg-primary/5 rounded-lg p-2 flex items-center gap-2 border border-primary/10">
          <div className="w-6 h-6 bg-white rounded-md shadow-sm flex items-center justify-center text-primary font-black border border-primary/10">
            <ArrowUpRight className="w-3 h-3" />
          </div>
          <div>
            <p className="text-[8px] font-black text-slate-800">Almost there!</p>
            <p className="text-[7px] text-slate-500 font-bold">Head to counter 04.</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
