"use client"

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'
import { TrendingUp, Users, Clock, CheckCircle, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'

const PEAK_DATA = [
  { hour: '9 AM', tokens: 12 },
  { hour: '10 AM', tokens: 45 },
  { hour: '11 AM', tokens: 88 },
  { hour: '12 PM', tokens: 72 },
  { hour: '1 PM', tokens: 30 },
  { hour: '2 PM', tokens: 55 },
  { hour: '3 PM', tokens: 94 },
  { hour: '4 PM', tokens: 40 },
]

const TREND_DATA = [
  { day: 'Mon', avg: 45 },
  { day: 'Tue', avg: 52 },
  { day: 'Wed', avg: 38 },
  { day: 'Thu', avg: 65 },
  { day: 'Fri', avg: 48 },
  { day: 'Sat', avg: 22 },
  { day: 'Sun', avg: 15 },
]

export function AnalyticsDashboard() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-black text-slate-800">Operational Insights</h2>
        <Button variant="outline" className="gap-2 font-bold rounded-xl text-xs h-9">
          <Download className="w-3.5 h-3.5" /> Export Report
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Tokens Issued", value: "342", icon: Users, color: "text-blue-500", bg: "bg-blue-50" },
          { label: "Avg. Wait Time", value: "18m", icon: Clock, color: "text-green-500", bg: "bg-green-50" },
          { label: "Completion", value: "94%", icon: CheckCircle, color: "text-red-500", bg: "bg-red-50" },
          { label: "Peak Status", value: "Moderate", icon: TrendingUp, color: "text-orange-500", bg: "bg-orange-50" },
        ].map((stat, i) => (
          <Card key={i} className="border-none shadow-sm google-card">
            <CardContent className="p-4 flex items-center gap-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5">{stat.label}</p>
                <p className="text-xl font-black text-slate-800">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-none shadow-sm google-card overflow-hidden">
          <CardHeader className="bg-slate-50/50 border-b border-slate-100 px-6 py-4">
            <CardTitle className="text-sm font-black text-slate-800">Peak Hour Distribution</CardTitle>
          </CardHeader>
          <CardContent className="p-6 h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={PEAK_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="hour" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#64748b', fontWeight: 600}} dy={10} />
                <YAxis hide />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}} 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', fontSize: '10px'}}
                />
                <Bar dataKey="tokens" fill="#4285F4" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm google-card overflow-hidden">
          <CardHeader className="bg-slate-50/50 border-b border-slate-100 px-6 py-4">
            <CardTitle className="text-sm font-black text-slate-800">Weekly Wait Time Trend</CardTitle>
          </CardHeader>
          <CardContent className="p-6 h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={TREND_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#64748b', fontWeight: 600}} dy={10} />
                <YAxis hide />
                <Tooltip 
                   contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', fontSize: '10px'}}
                />
                <Line type="monotone" dataKey="avg" stroke="#34A853" strokeWidth={3} dot={{r: 4, fill: '#34A853', strokeWidth: 2, stroke: '#fff'}} activeDot={{r: 6, strokeWidth: 0}} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}