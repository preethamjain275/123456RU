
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
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-black text-slate-800">Analytics Insights</h2>
        <Button variant="outline" className="gap-2">
          <Download className="w-4 h-4" /> Export PDF Report
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Tokens Today", value: "342", icon: Users, color: "text-blue-600" },
          { label: "Avg. Wait Time", value: "18m", icon: Clock, color: "text-orange-600" },
          { label: "Completion Rate", value: "94%", icon: CheckCircle, color: "text-green-600" },
          { label: "Peak Load", value: "High", icon: TrendingUp, color: "text-red-600" },
        ].map((stat, i) => (
          <Card key={i} className="border-none shadow-md">
            <CardContent className="p-6 flex items-center gap-4">
              <div className={`p-3 rounded-2xl bg-slate-50 ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
                <p className="text-2xl font-black text-slate-800">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-md overflow-hidden">
          <CardHeader className="bg-slate-50 border-b">
            <CardTitle className="text-lg">Peak Hour Load</CardTitle>
          </CardHeader>
          <CardContent className="p-6 h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={PEAK_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="hour" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                <YAxis hide />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}} 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="tokens" fill="#7342F5" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md overflow-hidden">
          <CardHeader className="bg-slate-50 border-b">
            <CardTitle className="text-lg">Wait Time Trend (7 Days)</CardTitle>
          </CardHeader>
          <CardContent className="p-6 h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={TREND_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                <YAxis hide />
                <Tooltip 
                   contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Line type="monotone" dataKey="avg" stroke="#324A75" strokeWidth={4} dot={{r: 4, fill: '#324A75'}} activeDot={{r: 6}} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
