'use client';

import { useState } from 'react'
import { AnalyticsDashboard } from '@/components/admin/AnalyticsDashboard'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '@/components/ui/table'
import { Play, SkipForward, UserPlus, Settings, LayoutDashboard, History, LogOut, CheckCircle2, RefreshCw } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { toast } from '@/hooks/use-toast'

export default function AdminDashboard() {
  const [nowServing, setNowServing] = useState("038")
  const [waitingCount, setWaitingCount] = useState(24)
  const [isCalling, setIsCalling] = useState(false)

  const handleCallNext = () => {
    setIsCalling(true)
    setTimeout(() => {
      const nextToken = (parseInt(nowServing) + 1).toString().padStart(3, '0')
      setNowServing(nextToken)
      setWaitingCount(prev => Math.max(0, prev - 1))
      setIsCalling(false)
      toast({
        title: "Success",
        description: `Calling Token #${nextToken} to Counter 04`,
      })
    }, 600) // Simulated snappy transition
  }

  const handleNoShow = () => {
    toast({
      variant: "destructive",
      title: "Token Marked",
      description: `Token #${nowServing} marked as No Show`,
    })
    handleCallNext()
  }

  return (
    <div className="min-h-screen bg-slate-50/50">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-72 bg-white border-r border-slate-200 h-screen sticky top-0 hidden lg:flex flex-col p-6">
          <div className="flex items-center gap-3 mb-10 px-2">
            <div className="flex gap-0.5">
               <div className="w-2 h-6 bg-primary rounded-full" />
               <div className="w-2 h-6 bg-destructive rounded-full" />
               <div className="w-2 h-6 bg-google-yellow rounded-full" />
               <div className="w-2 h-6 bg-accent rounded-full" />
            </div>
            <span className="font-black text-xl tracking-tight text-slate-900 ml-1">Staff Portal</span>
          </div>

          <nav className="flex-1 space-y-2">
            {[
              { icon: LayoutDashboard, label: "Live Queue", color: "text-primary", bg: "bg-primary/10" },
              { icon: UserPlus, label: "Manual Entry", color: "text-destructive", bg: "bg-destructive/10" },
              { icon: History, label: "Insights", color: "text-google-yellow", bg: "bg-google-yellow/10" },
              { icon: Settings, label: "Settings", color: "text-accent", bg: "bg-accent/10" },
            ].map((item, i) => (
              <Button 
                key={i} 
                variant="ghost" 
                className={`w-full justify-start font-black py-7 rounded-2xl transition-all active:scale-95 ${i === 0 ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:bg-slate-50'}`}
              >
                <div className={`p-2 rounded-xl ${item.bg} ${item.color} mr-3`}>
                  <item.icon className="w-5 h-5" />
                </div>
                {item.label}
              </Button>
            ))}
          </nav>

          <div className="mt-auto space-y-4">
            <div className="p-5 bg-slate-50 rounded-[2rem] border border-slate-100 shadow-inner">
              <p className="text-[10px] font-black text-slate-400 mb-1 uppercase tracking-widest">Logged in as Staff</p>
              <p className="text-sm font-black text-slate-800">Victoria Hospital</p>
              <p className="text-xs text-slate-500 font-bold">Counter 04 • Bengaluru</p>
            </div>
            <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/5 font-black h-14 rounded-2xl active:scale-95 transition-all">
              <LogOut className="w-5 h-5 mr-3" /> Sign Out
            </Button>
          </div>
        </aside>

        <main className="flex-1 p-8 lg:p-16 max-w-[1600px] mx-auto w-full">
          <Tabs defaultValue="live" className="space-y-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <h1 className="text-4xl font-black text-slate-900 tracking-tight">Center Dashboard</h1>
                <p className="text-slate-500 font-bold mt-1">Real-time control for Victoria Hospital OPD.</p>
              </div>
              
              <TabsList className="bg-white border border-slate-200 h-16 p-1.5 rounded-[1.5rem] shadow-sm">
                <TabsTrigger value="live" className="rounded-xl px-10 font-black h-full data-[state=active]:bg-primary data-[state=active]:text-white transition-all">Operations</TabsTrigger>
                <TabsTrigger value="analytics" className="rounded-xl px-10 font-black h-full data-[state=active]:bg-primary data-[state=active]:text-white transition-all">Analytics</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="live" className="space-y-12 m-0 animate-in fade-in duration-500">
              {/* Counter Panel */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <Card className="lg:col-span-5 border-none shadow-2xl bg-primary text-white overflow-hidden relative rounded-[3rem]">
                  <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -mr-40 -mt-40 blur-[100px]" />
                  <CardContent className="p-12 space-y-12 relative z-10">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 rounded-full text-[10px] font-black uppercase tracking-widest text-white/90 mb-4">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                        Counter 04 Active
                      </div>
                      <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white/60">Now Serving</h3>
                      <div className={`text-8xl font-black leading-none py-8 drop-shadow-[0_10px_10px_rgba(0,0,0,0.2)] transition-all ${isCalling ? 'scale-90 opacity-50 blur-sm' : 'scale-100 opacity-100'}`}>#{nowServing}</div>
                      
                      <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 flex items-center gap-4 border border-white/10">
                         <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center font-black text-xl">AS</div>
                         <div>
                           <p className="text-lg font-black">Arjun Sharma</p>
                           <p className="text-sm text-white/60 font-bold">OPD Consultation • A-124</p>
                         </div>
                         <CheckCircle2 className="w-6 h-6 ml-auto text-accent" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <Button 
                        size="lg" 
                        onClick={handleCallNext} 
                        disabled={isCalling}
                        className="h-24 bg-white text-primary hover:bg-white/90 text-xl font-black rounded-3xl shadow-2xl transition-all active:scale-95 disabled:opacity-50"
                      >
                        {isCalling ? <RefreshCw className="w-8 h-8 animate-spin" /> : <><Play className="w-7 h-7 mr-2 fill-primary" /> CALL NEXT</>}
                      </Button>
                      <Button 
                        size="lg" 
                        variant="ghost" 
                        onClick={handleNoShow} 
                        className="h-24 border-2 border-white/30 hover:bg-white/10 text-lg font-black rounded-3xl text-white active:scale-95 transition-all"
                      >
                        <SkipForward className="w-6 h-6 mr-2" /> NO SHOW
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="lg:col-span-7 border border-slate-100 shadow-2xl shadow-slate-200/50 rounded-[3rem] overflow-hidden bg-white">
                  <CardHeader className="bg-white border-b border-slate-50 px-10 py-8">
                    <CardTitle className="flex justify-between items-center text-2xl font-black">
                      Live Queue
                      <Badge className="bg-primary/10 text-primary border-none font-black px-6 py-2 rounded-2xl">{waitingCount} Waiting</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader className="bg-slate-50/50">
                        <TableRow className="hover:bg-transparent border-none">
                          <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest pl-10 h-14">Token</TableHead>
                          <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest h-14">Citizen Name</TableHead>
                          <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest h-14">Wait Time</TableHead>
                          <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest pr-10 h-14">Priority</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {[
                          { token: "039", name: "Sumanth Reddy", wait: "12m", priority: "Senior Citizen", color: "text-primary", badge: "bg-primary/5 text-primary" },
                          { token: "040", name: "Leela Devi", wait: "18m", priority: "Pregnancy", color: "text-destructive", badge: "bg-destructive/5 text-destructive" },
                          { token: "041", name: "Vikram Raj", wait: "22m", priority: "General", color: "text-google-yellow", badge: "bg-google-yellow/5 text-google-yellow" },
                          { token: "042", name: "Priya Singh", wait: "25m", priority: "General", color: "text-slate-400", badge: "bg-slate-50 text-slate-400" },
                          { token: "043", name: "Rahul Deshmukh", wait: "30m", priority: "Disabled", color: "text-accent", badge: "bg-accent/5 text-accent" },
                        ].map((q) => (
                          <TableRow key={q.token} className="hover:bg-slate-50/50 transition-colors border-slate-50">
                            <TableCell className={`font-black pl-10 text-xl ${q.color}`}>#{q.token}</TableCell>
                            <TableCell className="font-black text-slate-700">{q.name}</TableCell>
                            <TableCell className="text-slate-500 font-black">{q.wait}</TableCell>
                            <TableCell className="pr-10">
                              <Badge className={`${q.badge} border-none font-black px-4 py-1.5 rounded-xl`}>{q.priority}</Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                    <div className="p-8 text-center bg-slate-50/30">
                       <Button variant="link" className="font-black text-primary text-sm active:scale-95 transition-transform">View all 24 tokens</Button>
                    </div>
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
