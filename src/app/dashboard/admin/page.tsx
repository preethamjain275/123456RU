
import { AnalyticsDashboard } from '@/components/admin/AnalyticsDashboard'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '@/components/ui/table'
import { Play, SkipForward, UserPlus, Settings, LayoutDashboard, History } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-primary text-white h-screen sticky top-0 hidden lg:flex flex-col p-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-primary font-bold text-xl">Q</div>
            <span className="font-black text-xl tracking-tight">Staff Portal</span>
          </div>

          <nav className="flex-1 space-y-2">
            {[
              { icon: LayoutDashboard, label: "Live Queue" },
              { icon: UserPlus, label: "Assisted Booking" },
              { icon: History, label: "Analytics" },
              { icon: Settings, label: "Center Settings" },
            ].map((item, i) => (
              <Button key={i} variant={i === 0 ? "secondary" : "ghost"} className="w-full justify-start font-bold py-6">
                <item.icon className="w-5 h-5 mr-3" /> {item.label}
              </Button>
            ))}
          </nav>

          <div className="mt-auto p-4 bg-white/10 rounded-2xl">
            <p className="text-xs font-bold text-white/60 mb-1 uppercase">Logged in as Staff</p>
            <p className="text-sm font-black">Victoria Hospital Counter 04</p>
          </div>
        </aside>

        <main className="flex-1 p-8 lg:p-12">
          <Tabs defaultValue="live">
            <div className="flex justify-between items-center mb-10">
              <TabsList className="bg-white shadow-sm h-14 p-1 rounded-2xl">
                <TabsTrigger value="live" className="rounded-xl px-8 font-bold h-full data-[state=active]:bg-primary data-[state=active]:text-white">Live Operations</TabsTrigger>
                <TabsTrigger value="analytics" className="rounded-xl px-8 font-bold h-full data-[state=active]:bg-primary data-[state=active]:text-white">Analytics</TabsTrigger>
              </TabsList>
              
              <div className="flex gap-4">
                <div className="text-right">
                  <p className="text-xs font-bold text-slate-400">COUNTER STATUS</p>
                  <Badge className="bg-green-500">ACTIVE</Badge>
                </div>
              </div>
            </div>

            <TabsContent value="live" className="space-y-12">
              {/* Counter Panel */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <Card className="lg:col-span-5 border-none shadow-xl bg-primary text-white overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-accent rounded-full -mr-16 -mt-16 opacity-20 blur-2xl" />
                  <CardContent className="p-8 space-y-8 relative z-10">
                    <div>
                      <h3 className="text-xl font-black uppercase tracking-widest text-white/60">Now Serving</h3>
                      <div className="text-[120px] font-black leading-none py-4">038</div>
                      <p className="text-white/80 font-bold flex items-center gap-2">
                         Arjun Sharma • OPD Consultation
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <Button size="lg" className="h-20 bg-accent hover:bg-accent/90 text-xl font-black shadow-lg">
                        <Play className="w-6 h-6 mr-2" /> CALL NEXT
                      </Button>
                      <Button size="lg" variant="outline" className="h-20 border-white/20 hover:bg-white/10 text-xl font-black">
                        <SkipForward className="w-6 h-6 mr-2" /> NO SHOW
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="lg:col-span-7 border-none shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex justify-between items-center">
                      Queue Overview
                      <Badge variant="outline" className="text-primary border-primary">24 Waiting</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader className="bg-slate-50">
                        <TableRow>
                          <TableHead className="font-bold">Token</TableHead>
                          <TableHead className="font-bold">Patient Name</TableHead>
                          <TableHead className="font-bold">Wait Time</TableHead>
                          <TableHead className="font-bold">Priority</TableHead>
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
                          <TableRow key={q.token} className="hover:bg-slate-50">
                            <TableCell className="font-black text-primary">#{q.token}</TableCell>
                            <TableCell className="font-bold">{q.name}</TableCell>
                            <TableCell className="text-slate-500 font-medium">{q.wait}</TableCell>
                            <TableCell>
                              {q.priority !== 'None' && <Badge variant={q.pType as any}>{q.priority}</Badge>}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="analytics">
              <AnalyticsDashboard />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}
