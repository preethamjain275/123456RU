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
    }, 600)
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
        <aside className="w-64 bg-white border-r border-slate-200 h-screen sticky top-0 hidden lg:flex flex-col p-5">
          <div className="flex items-center gap-2 mb-8 px-2">
            <div className="flex gap-0.5">
               <div className="w-1.5 h-5 bg-primary rounded-full" />
               <div className="w-1.5 h-5 bg-destructive rounded-full" />
               <div className="w-1.5 h-5 bg-google-yellow rounded-full" />
               <div className="w-1.5 h-5 bg-accent rounded-full" />
            </div>
            <span className="font-black text-lg tracking-tight text-slate-900 ml-1">Staff Portal</span>
          </div>

          <nav className="flex-1 space-y-1">
            {[
              { icon: LayoutDashboard, label: "Live Queue", color: "text-primary", bg: "bg-primary/10" },
              { icon: UserPlus, label: "Manual Entry", color: "text-destructive", bg: "bg-destructive/10" },
              { icon: History, label: "Insights", color: "text-google-yellow", bg: "bg-google-yellow/10" },
              { icon: Settings, label: "Settings", color: "text-accent", bg: "bg-accent/10" },
            ].map((item, i) => (
              <Button 
                key={i} 
                variant="ghost" 
                className={`w-full justify-start font-black py-5 rounded-xl transition-all active:scale-95 text-xs ${i === 0 ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:bg-slate-50'}`}
              >
                <div className={`p-1.5 rounded-lg ${item.bg} ${item.color} mr-3`}>
                  <item.icon className="w-4 h-4" />
                </div>
                {item.label}
              </Button>
            ))}
          </nav>

          <div className="mt-auto space-y-3">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 shadow-inner">
              <p className="text-[9px] font-black text-slate-400 mb-1 uppercase tracking-widest">Logged in as Staff</p>
              <p className="text-xs font-black text-slate-800">Victoria Hospital</p>
              <p className="text-[10px] text-slate-500 font-bold">Counter 04 • Bengaluru</p>
            </div>
            <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/5 font-black h-11 rounded-xl active:scale-95 transition-all text-xs">
              <LogOut className="w-4 h-4 mr-3" /> Sign Out
            </Button>
          </div>
        </aside>

        <main className="flex-1 p-6 lg:p-10 max-w-[1400px] mx-auto w-full">
          <Tabs defaultValue="live" className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">Center Dashboard</h1>
                <p className="text-xs text-slate-500 font-bold mt-0.5">Real-time control for Victoria Hospital OPD.</p>
              </div>
              
              <TabsList className="bg-white border border-slate-200 h-12 p-1 rounded-xl shadow-sm">
                <TabsTrigger value="live" className="rounded-lg px-6 font-black h-full text-xs data-[state=active]:bg-primary data-[state=active]:text-white transition-all">Operations</TabsTrigger>
                <TabsTrigger value="analytics" className="rounded-lg px-6 font-black h-full text-xs data-[state=active]:bg-primary data-[state=active]:text-white transition-all">Analytics</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="live" className="space-y-8 m-0 animate-in fade-in duration-500">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <Card className="lg:col-span-5 border-none shadow-xl bg-primary text-white overflow-hidden relative rounded-[2rem]">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-[80px]" />
                  <CardContent className="p-8 space-y-8 relative z-10">
                    <div>
                      <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-white/20 rounded-full text-[9px] font-black uppercase tracking-widest text-white/90 mb-4">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                        Counter 04 Active
                      </div>
                      <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60">Now Serving</h3>
                      <div className={`text-7xl font-black leading-none py-6 drop-shadow-[0_8px_8px_rgba(0,0,0,0.2)] transition-all ${isCalling ? 'scale-90 opacity-50 blur-sm' : 'scale-100 opacity-100'}`}>#{nowServing}</div>
                      
                      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 flex items-center gap-3 border border-white/10">
                         <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center font-black text-lg">AS</div>
                         <div>
                           <p className="text-sm font-black">Arjun Sharma</p>
                           <p className="text-[10px] text-white/60 font-bold">OPD Consultation • A-124</p>
                         </div>
                         <CheckCircle2 className="w-5 h-5 ml-auto text-accent" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <Button 
                        size="lg" 
                        onClick={handleCallNext} 
                        disabled={isCalling}
                        className="h-16 bg-white text-primary hover:bg-white/90 text-sm font-black rounded-2xl shadow-lg transition-all active:scale-95 disabled:opacity-50"
                      >
                        {isCalling ? <RefreshCw className="w-6 h-6 animate-spin" /> : <><Play className="w-5 h-5 mr-2 fill-primary" /> CALL NEXT</>}
                      </Button>
                      <Button 
                        size="lg" 
                        variant="ghost" 
                        onClick={handleNoShow} 
                        className="h-16 border-2 border-white/30 hover:bg-white/10 text-xs font-black rounded-2xl text-white active:scale-95 transition-all"
                      >
                        <SkipForward className="w-5 h-5 mr-2" /> NO SHOW
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="lg:col-span-7 border border-slate-100 shadow-xl rounded-[2rem] overflow-hidden bg-white">
                  <CardHeader className="bg-white border-b border-slate-50 px-8 py-5">
                    <CardTitle className="flex justify-between items-center text-lg font-black">
                      Live Queue
                      <Badge className="bg-primary/10 text-primary border-none font-black px-4 py-1 rounded-xl text-[10px]">{waitingCount} Waiting</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader className="bg-slate-50/50">
                        <TableRow className="hover:bg-transparent border-none">
                          <TableHead className="font-black text-slate-400 uppercase text-[9px] tracking-widest pl-8 h-12">Token</TableHead>
                          <TableHead className="font-black text-slate-400 uppercase text-[9px] tracking-widest h-12">Citizen Name</TableHead>
                          <TableHead className="font-black text-slate-400 uppercase text-[9px] tracking-widest h-12">Wait</TableHead>
                          <TableHead className="font-black text-slate-400 uppercase text-[9px] tracking-widest pr-8 h-12">Priority</TableHead>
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
                            <TableCell className={`font-black pl-8 text-lg ${q.color}`}>#{q.token}</TableCell>
                            <TableCell className="font-black text-slate-700 text-xs">{q.name}</TableCell>
                            <TableCell className="text-slate-500 font-black text-[10px]">{q.wait}</TableCell>
                            <TableCell className="pr-8">
                              <Badge className={`${q.badge} border-none font-black px-3 py-1 rounded-lg text-[9px]`}>{q.priority}</Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                    <div className="p-6 text-center bg-slate-50/30">
                       <Button variant="link" className="font-black text-primary text-xs active:scale-95 transition-transform">View all 24 tokens</Button>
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