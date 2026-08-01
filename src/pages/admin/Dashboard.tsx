import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Activity,
    AlertTriangle,
    ArrowUpRight,
    ArrowDownRight,
    Brain,
    Calendar,
    CheckCircle2,
    Clock,
    FileText,
    TrendingUp,
    Users,
    Zap
} from "lucide-react";
import {
    Area,
    AreaChart,
    CartesianGrid,
    Cell,
    Legend,
    Line,
    LineChart,
    Pie,
    PieChart,
    PolarAngleAxis,
    PolarGrid,
    PolarRadiusAxis,
    Radar,
    RadarChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis
} from "recharts";

// Mock Data
const trendData = [
    { month: 'Jan', anxiety: 45, motivation: 65, clarity: 50 },
    { month: 'Feb', anxiety: 42, motivation: 68, clarity: 55 },
    { month: 'Mar', anxiety: 48, motivation: 62, clarity: 58 },
    { month: 'Apr', anxiety: 38, motivation: 75, clarity: 65 },
    { month: 'May', anxiety: 35, motivation: 78, clarity: 72 },
    { month: 'Jun', anxiety: 30, motivation: 82, clarity: 80 },
];

const personalityData = [
    { subject: 'Openness', A: 120, fullMark: 150 },
    { subject: 'Conscientiousness', A: 98, fullMark: 150 },
    { subject: 'Extraversion', A: 86, fullMark: 150 },
    { subject: 'Agreeableness', A: 99, fullMark: 150 },
    { subject: 'Neuroticism', A: 85, fullMark: 150 },
];

const activityStream = [
    { id: 1, user: "Rahul Sharma", action: "completed assessment", target: "Career Interest Profiler", time: "10 mins ago", type: "assessment" },
    { id: 2, user: "Expert Psychologist Panel", action: "generated report", target: "Anjali Gupta - Senior Report", time: "45 mins ago", type: "report" },
    { id: 3, user: "System AI", action: "flagged risk", target: "High stress detected in Batch A", time: "2 hours ago", type: "alert" },
    { id: 4, user: "Priya Patel", action: "booked session", target: "Discovery Call", time: "3 hours ago", type: "booking" },
];

const assessmentStats = [
    { name: 'Stream Selection', value: 400, color: '#3b82f6' },
    { name: 'Personality', value: 300, color: '#8b5cf6' },
    { name: 'Emotional', value: 300, color: '#ec4899' },
    { name: 'Learning Style', value: 200, color: '#10b981' },
];

const Dashboard = () => {
    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-serif font-bold text-slate-900">Intelligence View</h2>
                    <p className="text-slate-500 mt-1">Real-time overview of clinical insights and platform activity.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" className="bg-white">
                        <Calendar className="w-4 h-4 mr-2 text-slate-500" />
                        Today: Feb 6, 2026
                    </Button>
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/20">
                        <FileText className="w-4 h-4 mr-2" />
                        Generate Report
                    </Button>
                </div>
            </div>

            {/* AI Insight Banner */}
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100 p-4 rounded-2xl flex items-start gap-4 relative overflow-hidden shadow-sm">
                <div className="bg-white p-2 rounded-xl shadow-sm z-10">
                    <SparklesIcon className="w-6 h-6 text-indigo-600" />
                </div>
                <div className="z-10 flex-1">
                    <h3 className="font-bold text-indigo-900 flex items-center gap-2">
                        AI Intelligence Alert
                        <Badge variant="secondary" className="bg-indigo-100 text-indigo-700 text-[10px] hover:bg-indigo-200">NEW</Badge>
                    </h3>
                    <p className="text-indigo-700/80 text-sm mt-1">
                        Analysis detects a <span className="font-semibold">23% increase in exam anxiety indicators</span> among 10th-grade students this week. Suggest scheduling a group webinar on "Stress Management".
                    </p>
                </div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full -mr-16 -mt-16 blur-3xl z-0" />
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                    title="Active Clients"
                    value="1,284"
                    change="+12%"
                    trend="up"
                    icon={Users}
                    color="text-blue-600"
                    bg="bg-blue-50"
                />
                <StatsCard
                    title="Assessments Taken"
                    value="432"
                    change="+5.4%"
                    trend="up"
                    icon={Brain}
                    color="text-purple-600"
                    bg="bg-purple-50"
                />
                <StatsCard
                    title="Risk Alerts"
                    value="18"
                    change="-2"
                    trend="down"
                    icon={AlertTriangle}
                    color="text-orange-600"
                    bg="bg-orange-50"
                />
                <StatsCard
                    title="Avg. Clarity Score"
                    value="8.4/10"
                    change="+0.8"
                    trend="up"
                    icon={Zap}
                    color="text-emerald-600"
                    bg="bg-emerald-50"
                />
            </div>

            {/* Main Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Trend Analysis */}
                <Card className="lg:col-span-2 shadow-sm border-slate-200 rounded-2xl overflow-hidden">
                    <CardHeader className="bg-white border-b border-slate-100 pb-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <CardTitle className="text-lg font-bold text-slate-800">Psychological Trends</CardTitle>
                                <CardDescription>Tracking key indices over the last 6 months</CardDescription>
                            </div>
                            <div className="flex gap-2">
                                <Badge variant="outline" className="bg-red-50 text-red-600 border-red-100">Anxiety</Badge>
                                <Badge variant="outline" className="bg-blue-50 text-blue-600 border-blue-100">Clarity</Badge>
                                <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-emerald-100">Motivation</Badge>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-6 bg-white">
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={trendData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorAnxiety" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1} />
                                            <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorMotivation" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.1} />
                                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorClarity" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    />
                                    <Area type="monotone" dataKey="anxiety" stroke="#ef4444" strokeWidth={2} fillOpacity={1} fill="url(#colorAnxiety)" />
                                    <Area type="monotone" dataKey="motivation" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorMotivation)" />
                                    <Area type="monotone" dataKey="clarity" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorClarity)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* Personality Radar */}
                <Card className="shadow-sm border-slate-200 rounded-2xl overflow-hidden">
                    <CardHeader className="bg-white border-b border-slate-100 pb-4">
                        <CardTitle className="text-lg font-bold text-slate-800">Aggregate Personality</CardTitle>
                        <CardDescription>Average trait distribution (Big 5)</CardDescription>
                    </CardHeader>
                    <CardContent className="p-4 bg-white flex items-center justify-center">
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={personalityData}>
                                    <PolarGrid stroke="#e2e8f0" />
                                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12 }} />
                                    <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                                    <Radar
                                        name="Students"
                                        dataKey="A"
                                        stroke="#8b5cf6"
                                        strokeWidth={2}
                                        fill="#8b5cf6"
                                        fillOpacity={0.2}
                                    />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    />
                                </RadarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Activity */}
                <div className="lg:col-span-2">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold text-slate-800">Live Activity Stream</h3>
                        <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700">View All</Button>
                    </div>
                    <Card className="shadow-sm border-slate-200 rounded-2xl">
                        <CardContent className="p-0">
                            {activityStream.map((item) => (
                                <div key={item.id} className="flex items-start gap-4 p-4 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
                                    <div className={`p-2 rounded-full mt-1 ${item.type === 'alert' ? 'bg-red-100 text-red-600' :
                                        item.type === 'report' ? 'bg-blue-100 text-blue-600' :
                                            item.type === 'booking' ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-600'
                                        }`}>
                                        {item.type === 'alert' ? <AlertTriangle className="w-4 h-4" /> :
                                            item.type === 'report' ? <FileText className="w-4 h-4" /> :
                                                item.type === 'booking' ? <Calendar className="w-4 h-4" /> : <Activity className="w-4 h-4" />}
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm text-slate-800">
                                            <span className="font-semibold">{item.user}</span> {item.action} <span className="font-medium text-slate-900">{item.target}</span>
                                        </p>
                                        <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                                            <Clock className="w-3 h-3" /> {item.time}
                                        </p>
                                    </div>
                                    <Button variant="ghost" size="sm" className="text-slate-400 hover:text-slate-600">
                                        <ArrowUpRight className="w-4 h-4" />
                                    </Button>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>

                {/* Breakdown */}
                <div>
                    <h3 className="text-lg font-bold text-slate-800 mb-4">Assessment Mix</h3>
                    <Card className="shadow-sm border-slate-200 rounded-2xl h-[340px]">
                        <CardContent className="p-4 flex items-center justify-center h-full relative">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={assessmentStats}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {assessmentStats.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    />
                                    <Legend verticalAlign="bottom" height={36} iconType="circle" />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none mb-8">
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-slate-800">1.2k</div>
                                    <div className="text-xs text-slate-400">Total</div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

const StatsCard = ({ title, value, change, trend, icon: Icon, color, bg }: any) => (
    <Card className="shadow-sm border-slate-200 rounded-2xl hover:shadow-md transition-shadow">
        <CardContent className="p-6">
            <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-xl ${bg} ${color}`}>
                    <Icon className="w-6 h-6" />
                </div>
                <Badge variant="outline" className={`bg-white font-medium ${trend === 'up' ? 'text-green-600 border-green-200' : 'text-slate-500 border-slate-200'
                    }`}>
                    {trend === 'up' ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                    {change}
                </Badge>
            </div>
            <div>
                <p className="text-slate-500 text-sm font-medium">{title}</p>
                <h3 className="text-2xl font-bold text-slate-900 mt-1">{value}</h3>
            </div>
        </CardContent>
    </Card>
);

const SparklesIcon = ({ className }: { className?: string }) => (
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
        <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
    </svg>
);

export default Dashboard;
