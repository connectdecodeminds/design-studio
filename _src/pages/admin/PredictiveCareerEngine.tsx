import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Brain, ExternalLink, Target, TrendingUp, Zap } from "lucide-react";
import { Area, AreaChart, CartesianGrid, PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";

const personalityData = [
    { subject: 'Visual', A: 90, fullMark: 100 },
    { subject: 'Logical', A: 85, fullMark: 100 },
    { subject: 'Verbal', A: 45, fullMark: 100 },
    { subject: 'Social', A: 60, fullMark: 100 },
    { subject: 'Kinesthetic', A: 70, fullMark: 100 },
    { subject: 'Musical', A: 30, fullMark: 100 },
];

const growthData = [
    { year: '2026', probability: 40 },
    { year: '2027', probability: 55 },
    { year: '2028', probability: 70 },
    { year: '2029', probability: 82 },
    { year: '2030', probability: 95 },
];

const PredictiveCareerEngine = () => {
    return (
        <div className="space-y-8 animate-fade-in pb-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-serif font-bold text-slate-900 flex items-center gap-3">
                        <Target className="w-8 h-8 text-blue-600" />
                        Predictive Career Engine
                    </h2>
                    <p className="text-slate-500 mt-1 max-w-2xl">
                        AI-driven forecasting utilizing 124 data points from personality, aptitude, and interest assessments.
                    </p>
                </div>
                <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 px-3 py-1">
                    <Zap className="w-3.5 h-3.5 mr-1 fill-emerald-500" /> High Confidence Model (92%)
                </Badge>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Visualizer Column */}
                <Card className="lg:col-span-1 border-slate-200 shadow-sm h-full">
                    <CardHeader>
                        <CardTitle className="text-sm font-bold uppercase tracking-wider text-slate-500">Multidimensional Match</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center justify-center p-0 h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={personalityData}>
                                <PolarGrid stroke="#e2e8f0" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 11 }} />
                                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                <Radar
                                    name="Aptitude"
                                    dataKey="A"
                                    stroke="#2563eb"
                                    strokeWidth={3}
                                    fill="#3b82f6"
                                    fillOpacity={0.2}
                                />
                            </RadarChart>
                        </ResponsiveContainer>
                        <div className="px-6 pb-6 text-center">
                            <p className="text-sm font-medium text-slate-800">Dominant Profile: <span className="text-blue-600">Visual-Spatial Logic</span></p>
                        </div>
                    </CardContent>
                </Card>

                {/* Predictions Column */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Top Matches */}
                    <div className="grid gap-4">
                        {[
                            { name: "UX/UI Designer", score: 96, growth: "High", desc: "Perfect alignment with Visual + Logical scores. Growing demand in Tech." },
                            { name: "Game Level Designer", score: 89, growth: "Explosive", desc: "Strong spatial reasoning makes this a viable niche." },
                            { name: "Data Visualization Specialist", score: 84, growth: "Steady", desc: "Good fit, but requires improving verbal communication." },
                        ].map((career, i) => (
                            <div key={i} className="group relative bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md hover:border-blue-300 transition-all cursor-pointer">
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm
                                            ${i === 0 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                                            {i + 1}
                                        </div>
                                        <h3 className="font-bold text-lg text-slate-900 group-hover:text-blue-700 transition-colors">{career.name}</h3>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-2xl font-bold text-slate-900">{career.score}%</div>
                                        <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Fit Score</div>
                                    </div>
                                </div>
                                <div className="pl-11 pr-20">
                                    <p className="text-sm text-slate-600 leading-relaxed mb-3">{career.desc}</p>
                                    <div className="flex items-center gap-3">
                                        <Badge variant="secondary" className="bg-slate-50 text-slate-600 border border-slate-100">
                                            Growth: {career.growth}
                                        </Badge>
                                        <span className="text-xs text-blue-600 font-medium flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            Deep Dive <ExternalLink className="w-3 h-3 ml-1" />
                                        </span>
                                    </div>
                                </div>
                                <div className="absolute top-0 right-0 h-full w-2 bg-gradient-to-b from-blue-500 to-indigo-600 rounded-r-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                        ))}
                    </div>

                    {/* Threat Analysis */}
                    <Card className="border-red-100 bg-red-50/30">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-bold uppercase tracking-wider text-red-700 flex items-center gap-2">
                                <TrendingUp className="w-4 h-4 rotate-180" /> Risk Factors
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div>
                                    <div className="flex justify-between items-end mb-1">
                                        <span className="text-sm font-medium text-slate-800">Verbal Communication Gap</span>
                                        <span className="text-xs text-red-600 font-bold">Critical</span>
                                    </div>
                                    <Progress value={75} className="h-2 bg-red-100" /> {/* Show this as 'Severity' */}
                                    <p className="text-xs text-slate-500 mt-1">May hinder progress in management tracks later in career.</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Future Projection Graph */}
            <Card className="border-slate-200 shadow-sm">
                <CardHeader>
                    <CardTitle className="text-lg">Career Viability Projection (5 Years)</CardTitle>
                    <CardDescription>Estimated relevance of recommended paths based on global market AI analysis.</CardDescription>
                </CardHeader>
                <CardContent className="h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={growthData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorProb" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis dataKey="year" axisLine={false} tickLine={false} />
                            <YAxis axisLine={false} tickLine={false} />
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <Area type="monotone" dataKey="probability" stroke="#10b981" fillOpacity={1} fill="url(#colorProb)" strokeWidth={3} />
                        </AreaChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
        </div>
    );
};

export default PredictiveCareerEngine;
