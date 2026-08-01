import { useState } from 'react';
import {
    Search,
    Filter,
    MoreVertical,
    MapPin,
    Phone,
    Mail,
    Calendar,
    Clock,
    FileText,
    Brain,
    AlertTriangle,
    CheckCircle2,
    TrendingUp,
    ChevronRight,
    Plus,
    MessageSquare
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Mock Data for a selected client
const clientData = {
    id: 'cli_001',
    name: 'Anjali Gupta',
    age: 16,
    class: '10th Grade',
    type: 'Student',
    location: 'Mumbai, MH',
    email: 'anjali.g@example.com',
    phone: '+91 98765 43210',
    joined: 'Jan 15, 2026',
    tags: ['High Potential', 'Exam Anxiety', 'Science Stream'],
    riskScore: 65, // 0-100
    careerAlignment: 82, // %
    emotionalStability: 45, // % (Low means unstable)
    timeline: [
        { id: 1, type: 'session', title: 'Initial Discovery Call', date: 'Jan 15, 2026', desc: 'Discussed focus issues and math anxiety.' },
        { id: 2, type: 'assessment', title: 'Completed Career Profiler', date: 'Jan 18, 2026', desc: 'Showed strong inclination towards Architecture.' },
        { id: 3, type: 'alert', title: 'High Stress Detected', date: 'Jan 20, 2026', desc: 'AI flagged responses in "Exam Pressure" module.' },
        { id: 4, type: 'report', title: 'Generated Comprehensive Report', date: 'Jan 22, 2026', desc: 'Sent to parents via email.' },
        { id: 5, type: 'session', title: 'Follow-up Session', date: 'Feb 02, 2026', desc: 'Scheduled for next week.' }
    ],
    emotionalTrend: [
        { month: 'Sep', score: 60 },
        { month: 'Oct', score: 55 },
        { month: 'Nov', score: 40 },
        { month: 'Dec', score: 45 },
        { month: 'Jan', score: 35 }, // Lower is worse/more anxious in this context? Or low stability. Let's assume Low Score = Low Stability.
        { month: 'Feb', score: 48 },
    ]
};

const ClientsIntelligence = () => {
    const [selectedTab, setSelectedTab] = useState('timeline');

    return (
        <div className="flex h-[calc(100vh-8rem)] gap-6 animate-fade-in">
            {/* LEFT PANEL: Client List (Condensed for Elite View) */}
            <Card className="w-80 flex flex-col border-slate-200 shadow-sm h-full">
                <div className="p-4 border-b border-slate-100 space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="font-bold text-slate-800">Clients</h3>
                        <Button variant="ghost" size="icon" className="h-8 w-8"><Filter className="w-4 h-4" /></Button>
                    </div>
                    <div className="relative">
                        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <Input placeholder="Search..." className="pl-9 bg-slate-50 border-slate-200" />
                    </div>
                </div>
                <ScrollArea className="flex-1">
                    <div className="p-2 space-y-1">
                        {['Anjali Gupta', 'Rahul Mehta', 'Sana Khan', 'Arjun Reddy', 'Vihaan Shah'].map((name, i) => (
                            <button
                                key={i}
                                className={`w-full text-left p-3 rounded-xl flex items-center gap-3 transition-colors ${i === 0 ? 'bg-blue-50 border border-blue-100' : 'hover:bg-slate-50 border border-transparent'}`}
                            >
                                <Avatar className="h-10 w-10 border border-white shadow-sm">
                                    <AvatarFallback className={i === 0 ? 'bg-blue-200 text-blue-700' : 'bg-slate-200'}>
                                        {name.split(' ').map(n => n[0]).join('')}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-baseline mb-0.5">
                                        <p className={`text-sm font-semibold truncate ${i === 0 ? 'text-blue-900' : 'text-slate-900'}`}>{name}</p>
                                        <span className="text-[10px] text-slate-400">2h ago</span>
                                    </div>
                                    <p className="text-xs text-slate-500 truncate">Student • Class 10</p>
                                </div>
                                {i === 0 && <ChevronRight className="w-4 h-4 text-blue-500" />}
                            </button>
                        ))}
                    </div>
                </ScrollArea>
                <div className="p-4 border-t border-slate-100">
                    <Button className="w-full bg-slate-900 text-white hover:bg-slate-800 shadow-lg shadow-slate-900/10">
                        <Plus className="w-4 h-4 mr-2" /> Add New Client
                    </Button>
                </div>
            </Card>

            {/* CENTER & RIGHT: Client Profile Detail */}
            <div className="flex-1 flex gap-6 overflow-hidden">
                {/* CENTER: Timeline & Activity */}
                <div className="flex-1 flex flex-col gap-6 overflow-y-auto pr-2 custom-scrollbar">
                    {/* Profile Header Card */}
                    <Card className="border-slate-200 shadow-sm bg-white overflow-hidden">
                        <div className="h-24 bg-gradient-to-r from-blue-600 to-indigo-600 relative">
                            <div className="absolute top-4 right-4 flex gap-2">
                                <Button variant="secondary" size="sm" className="bg-white/10 text-white hover:bg-white/20 border-none backdrop-blur-sm">
                                    <FileText className="w-4 h-4 mr-2" /> View Logic
                                </Button>
                                <Button variant="secondary" size="icon" className="bg-white/10 text-white hover:bg-white/20 border-none backdrop-blur-sm">
                                    <MoreVertical className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                        <div className="px-8 pb-8">
                            <div className="flex justify-between items-end -mt-10 mb-6">
                                <div className="flex items-end gap-6">
                                    <Avatar className="h-24 w-24 border-4 border-white shadow-lg">
                                        <AvatarImage src="/placeholder-user.jpg" />
                                        <AvatarFallback className="text-2xl bg-slate-100 text-slate-600">AG</AvatarFallback>
                                    </Avatar>
                                    <div className="mb-1">
                                        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                                            {clientData.name}
                                            <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-none px-3 py-1 text-xs">{clientData.type}</Badge>
                                        </h1>
                                        <div className="flex items-center gap-4 text-sm text-slate-500 mt-1">
                                            <span className="flex items-center gap-1"><Brain className="w-3.5 h-3.5" /> {clientData.class}</span>
                                            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {clientData.location}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <Button variant="outline" size="sm" className="rounded-full">
                                        <Mail className="w-4 h-4 mr-2" /> Email
                                    </Button>
                                    <Button variant="outline" size="sm" className="rounded-full">
                                        <Phone className="w-4 h-4 mr-2" /> Call
                                    </Button>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {clientData.tags.map((tag, i) => (
                                    <Badge key={i} variant="secondary" className="bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200 font-normal">
                                        {tag}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    </Card>

                    {/* Timeline / Tabs Section */}
                    <Card className="flex-1 border-slate-200 shadow-sm flex flex-col min-h-[400px]">
                        <CardHeader className="border-b border-slate-100 py-4 px-6">
                            <Tabs defaultValue="timeline" onValueChange={setSelectedTab} className="w-full">
                                <div className="flex items-center justify-between">
                                    <TabsList className="bg-slate-100/50 p-1">
                                        <TabsTrigger value="timeline" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">Timeline</TabsTrigger>
                                        <TabsTrigger value="tests" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">Test History</TabsTrigger>
                                        <TabsTrigger value="reports" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">Reports</TabsTrigger>
                                        <TabsTrigger value="notes" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">Counselor Notes</TabsTrigger>
                                    </TabsList>
                                </div>
                            </Tabs>
                        </CardHeader>
                        <CardContent className="p-6 flex-1 overflow-y-auto custom-scrollbar">
                            {selectedTab === 'timeline' && (
                                <div className="relative space-y-8 pl-4">
                                    <div className="absolute left-[19px] top-2 bottom-4 w-0.5 bg-slate-200" />
                                    {clientData.timeline.map((event, i) => (
                                        <div key={i} className="relative flex gap-6 group">
                                            <div className={`
                                                relative z-10 w-10 h-10 rounded-full flex items-center justify-center border-4 border-white shadow-sm shrink-0
                                                ${event.type === 'alert' ? 'bg-red-100 text-red-600' :
                                                    event.type === 'report' ? 'bg-blue-100 text-blue-600' :
                                                        event.type === 'assessment' ? 'bg-purple-100 text-purple-600' : 'bg-slate-100 text-slate-600'}
                                            `}>
                                                {event.type === 'alert' ? <AlertTriangle className="w-4 h-4" /> :
                                                    event.type === 'report' ? <FileText className="w-4 h-4" /> :
                                                        event.type === 'assessment' ? <Brain className="w-4 h-4" /> : <Calendar className="w-4 h-4" />}
                                            </div>
                                            <div className="flex-1 bg-slate-50 rounded-2xl p-4 border border-slate-100 transition-shadow">
                                                <div className="flex justify-between items-start mb-1">
                                                    <h4 className="font-semibold text-slate-900">{event.title}</h4>
                                                    <span className="text-xs text-slate-400 flex items-center gap-1">
                                                        <Clock className="w-3 h-3" /> {event.date}
                                                    </span>
                                                </div>
                                                <p className="text-sm text-slate-600">{event.desc}</p>
                                                {event.type === 'report' && (
                                                    <Button size="sm" variant="link" className="px-0 text-blue-600 mt-2 h-auto">View Document →</Button>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                            {/* Placeholders for other tabs */}
                            {selectedTab !== 'timeline' && (
                                <div className="flex flex-col items-center justify-center h-64 text-slate-400">
                                    <FileText className="w-12 h-12 mb-4 opacity-20" />
                                    <p>Module content for {selectedTab} is loading...</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* RIGHT: Intelligence Panel (Metrics) */}
                <div className="w-80 flex flex-col gap-6">
                    {/* Risk Score */}
                    <Card className={`border shadow-sm overflow-hidden ${clientData.riskScore > 50 ? 'border-orange-200 bg-orange-50/50' : 'border-slate-200 bg-white'}`}>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium text-slate-500 uppercase tracking-wider flex items-center gap-2">
                                <AlertTriangle className="w-4 h-4" /> Psychological Risk
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-baseline gap-2 mb-2">
                                <span className="text-4xl font-bold text-orange-600">{clientData.riskScore}</span>
                                <span className="text-sm text-orange-600/80">/ 100</span>
                            </div>
                            <div className="w-full bg-orange-200 rounded-full h-2 mb-2">
                                <div className="bg-orange-500 h-2 rounded-full" style={{ width: `${clientData.riskScore}%` }}></div>
                            </div>
                            <p className="text-xs text-orange-700">Moderate Risk detected. High anxiety markers in recent assessment.</p>
                        </CardContent>
                    </Card>

                    {/* Career Alignment */}
                    <Card className="border border-slate-200 shadow-sm bg-white">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium text-slate-500 uppercase tracking-wider flex items-center gap-2">
                                <TrendingUp className="w-4 h-4" /> Career Alignment
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-baseline gap-2 mb-2">
                                <span className="text-4xl font-bold text-blue-600">{clientData.careerAlignment}%</span>
                            </div>
                            <div className="space-y-3 mt-4">
                                {['Science', 'Architecture', 'Design'].map((career, i) => (
                                    <div key={i} className="flex items-center justify-between text-sm">
                                        <span className="text-slate-700 font-medium">{career}</span>
                                        <span className="text-slate-400">High Match</span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Emotional Stability Trend */}
                    <Card className="border border-slate-200 shadow-sm bg-white flex-1">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium text-slate-500 uppercase tracking-wider flex items-center gap-2">
                                <ActivityIcon className="w-4 h-4" /> Emotional Stability
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="h-48">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={clientData.emotionalTrend}>
                                    <defs>
                                        <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                    <XAxis dataKey="month" hide />
                                    <Tooltip />
                                    <Area type="monotone" dataKey="score" stroke="#10b981" fillOpacity={1} fill="url(#colorScore)" strokeWidth={2} />
                                </AreaChart>
                            </ResponsiveContainer>
                            <p className="text-xs text-slate-500 mt-2 text-center">6 Month Trend Index</p>
                        </CardContent>
                    </Card>

                    <Button variant="outline" className="w-full border-dashed border-slate-300 text-slate-500 hover:text-slate-700 hover:bg-slate-50">
                        <MessageSquare className="w-4 h-4 mr-2" /> Add Quick Note
                    </Button>
                </div>
            </div>
        </div>
    );
};

const ActivityIcon = ({ className }: { className?: string }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
);

export default ClientsIntelligence;
