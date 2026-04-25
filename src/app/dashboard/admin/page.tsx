
'use client';

import { AnalyticsDashboard } from '@/components/admin/AnalyticsDashboard'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '@/components/ui/table'
import { Play, SkipForward, UserPlus, Settings, LayoutDashboard, History, LogOut } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-slate-50/50">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-72 bg-white border-r border-slate-200 h-screen sticky top-0 hidden lg:flex flex-col p-6">
          <div className="flex items-center gap-3 mb-10 px-2">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary/20">Q</div>
            <span className="font-black text-xl tracking-tight text-slate-900">Staff Portal</span>
          </div>

          <nav className="flex-1 space-y-1">
            {[
              { icon: LayoutDashboard, label: "Live Queue", color: "text-blue-500" },
              { icon: UserPlus, label: "Assisted Booking", color: "text-green-500" },
              { icon: History, label: "Analytics", color: "text-red-500" },
              { icon: Settings, label: "Center Settings", color: "text-orange-500" },
            ].map((item, i) => (
              <Button 
                key={i} 
                variant={i === 0 ? "secondary" : "ghost"} 
                className={`w-full justify-start font-bold py-6 rounded-2xl transition-all ${i === 0 ? 'bg-primary/10 text-primary hover:bg-primary/20' : 'text-slate-500 hover:bg-slate-50'}`}
              >
                <item.icon className={`w-5 h-5 mr-3 ${i === 0 ? 'text-primary' : item.color}`} /> {item.label}
              </Button>
            ))}
          </nav>

          <div className="mt-auto space-y-4">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <p className="text-[10px] font-black text-slate-400 mb-1 uppercase tracking-widest">Logged in as Staff</p>
              <p className="text-sm font-bold text-slate-800">Victoria Hospital</p>
              <p className="text-xs text-slate-500">Counter 04</p>
            </div>
            <Button variant="ghost" className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50 font-bold">
              <LogOut className="w-5 h-5 mr-3" /> Sign Out
            </Button>
          </div>
        </aside>

        <main className="flex-1 p-8 lg:p-12 max-w-[1600px] mx-auto w-full">
          <Tabs defaultValue="live" className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <h1 className="text-3xl font-black text-slate-900 tracking-tight">Dashboard Overview</h1>
                <p className="text-slate-500 font-medium">Manage live tokens and monitor center performance.</p>
              </div>
              
              <TabsList className="bg-white border border-slate-200 h-14 p-1 rounded-2xl shadow-sm">
                <TabsTrigger value="live" className="rounded-xl px-8 font-bold h-full data-[state=active]:bg-primary data-[state=active]:text-white">Live Operations</TabsTrigger>
                <TabsTrigger value="analytics" className="rounded-xl px-8 font-bold h-full data-[state=active]:bg-primary data-[state=active]:text-white">Analytics</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="live" className="space-y-8 m-0 animate-in fade-in duration-500">
              {/* Counter Panel */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <Card className="lg:col-span-5 border-none shadow-xl bg-primary text-white overflow-hidden relative rounded-3xl">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
                  <CardContent className="p-10 space-y-10 relative z-10">
                    <div>
                      <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white/70">Now Serving</h3>
                      <div className="text-[120px] font-black leading-none py-6 drop-shadow-2xl">038</div>
                      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 inline-flex items-center gap-3">
                         <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold">AS</div>
                         <div>
                           <p className="text-sm font-bold">Arjun Sharma</p>
                           <p className="text-xs text-white/60">OPD Consultation</p>
                         </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <Button size="lg" className="h-20 bg-white text-primary hover:bg-white/90 text-xl font-black rounded-2xl shadow-2xl transition-transform active:scale-95">
                        <Play className="w-6 h-6 mr-2 fill-primary" /> CALL NEXT
                      </Button>
                      <Button size="lg" variant="outline" className="h-20 border-white/30 hover:bg-white/10 text-xl font-black rounded-2xl text-white">
                        <SkipForward className="w-6 h-6 mr-2" /> NO SHOW
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="lg:col-span-7 border border-slate-100 shadow-xl shadow-slate-200/50 rounded-3xl overflow-hidden">
                  <CardHeader className="bg-white border-b border-slate-50 px-8 py-6">
                    <CardTitle className="flex justify-between items-center text-xl font-black">
                      Live Queue
                      <Badge className="bg-primary/10 text-primary border-none font-bold px-4 py-1">24 Waiting</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader className="bg-slate-50/50">
                        <TableRow className="hover:bg-transparent">
                          <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest pl-8">Token</TableHead>
                          <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest">Citizen Name</TableHead>
                          <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest">Wait Time</TableHead>
                          <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest pr-8">Priority</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {[
                          { token: "039", name: "Sumanth Reddy", wait: "12m", priority: "Senior Citizen", pType: "default" },
                          { token: "040", name: "Leela Devi", wait: "18m", priority: "None", pType: "outline" },
                          { token: "041", name: "Vikram Raj", wait: "22m", priority: "None", pType: "outline" },
                          { token: "042", name: "Priya Singh", wait: "25m", priority: "None", pType: "outline" },
                          { token: "043", name: "Rahul Deshmukh", wait: "30m", priority: "Differently Abled", pType: "destructive" },
                        ].map((q) => (
                          <TableRow key={q.token} className="hover:bg-slate-50/50 transition-colors">
                            <TableCell className="font-black text-primary pl-8 text-lg">#{q.token}</TableCell>
                            <TableCell className="font-bold text-slate-700">{q.name}</TableCell>
                            <TableCell className="text-slate-500 font-bold">{q.wait}</TableCell>
                            <TableCell className="pr-8">
                              {q.priority !== 'None' ? (
                                <Badge variant={q.pType as any} className="font-bold">{q.priority}</Badge>
                              ) : (
                                <span className="text-slate-300">—</span>
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="analytics" className="m-0">
              <AnalyticsDashboard />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
