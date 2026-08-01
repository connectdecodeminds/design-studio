import { useState } from 'react';
import {
    Brain,
    Target,
    Briefcase,
    TrendingUp,
    AlertTriangle,
    CheckCircle,
    User,
    BookOpen,
    Lightbulb,
    ArrowRight,
    Search
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

// Mock Client Data
const activeClient = {
    name: "Rohan Das",
    age: 17,
    grade: "12th Standard",
    stream: "Science (PCM)",
    photo: "RD",
    nextSession: "Tomorrow, 4:00 PM"
};

const CounselorPanel = () => {
    return (
        <div className="space-y-6 animate-fade-in pb-10">
            {/* Header: Client Snapshot */}
            <div className="flex flex-col md:flex-row gap-6 items-start justify-between bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center gap-4">
                    <Avatar className="h-16 w-16 border-2 border-slate-100">
                        <AvatarFallback className="bg-blue-100 text-blue-700 text-xl font-bold">{activeClient.photo}</AvatarFallback>
                    </Avatar>
                    <div>
                        <h2 className="text-2xl font-serif font-bold text-slate-900">{activeClient.name}</h2>
                        <div className="flex items-center gap-3 text-slate-500 mt-1 text-sm">
                            <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> Age {activeClient.age}</span>
                            <span className="w-1 h-1 bg-slate-300 rounded-full" />
                            <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> {activeClient.grade}</span>
                            <span className="w-1 h-1 bg-slate-300 rounded-full" />
                            <span className="flex items-center gap-1"><Brain className="w-3.5 h-3.5" /> {activeClient.stream}</span>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <div className="text-right mr-2">
                        <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Next Session</p>
                        <p className="text-sm font-bold text-blue-700">{activeClient.nextSession}</p>
                    </div>
                    <Button variant="outline" className="rounded-full">History</Button>
                    <Button className="bg-blue-600 hover:bg-blue-700 rounded-full shadow-lg shadow-blue-600/20">Start Session</Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* LEFT: Clinical Analysis (Flags & Attributes) */}
                <div className="space-y-6">
                    <Card className="border-l-4 border-l-orange-500 border-t-0 border-b-0 border-r-0 shadow-sm bg-orange-50/50">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-orange-800 flex items-center gap-2 text-base">
                                <AlertTriangle className="w-5 h-5" /> Key Psychological Flags
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="bg-white p-3 rounded-lg border border-orange-100 shadow-sm">
                                <p className="text-sm font-medium text-slate-800 mb-1">High Performance Anxiety</p>
                                <p className="text-xs text-slate-500 leading-relaxed">Client freezes during mock exams despite knowing the material. Suggest exploring "Grounding Techniques".</p>
                            </div>
                            <div className="bg-white p-3 rounded-lg border border-orange-100 shadow-sm">
                                <p className="text-sm font-medium text-slate-800 mb-1">Parental Pressure Conflict</p>
                                <p className="text-xs text-slate-500 leading-relaxed">Significant gap between student's interest (Design) and parent's expectation (Engineering).</p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="shadow-sm border-slate-200">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-slate-800 flex items-center gap-2 text-base">
                                <Brain className="w-5 h-5 text-purple-600" /> Cognitive Profile
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="text-slate-600">Abstract Reasoning</span>
                                        <span className="font-bold text-slate-900">High (92%)</span>
                                    </div>
                                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                                        <div className="bg-purple-600 h-full rounded-full" style={{ width: '92%' }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="text-slate-600">Verbal Ability</span>
                                        <span className="font-bold text-slate-900">Avg (65%)</span>
                                    </div>
                                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                                        <div className="bg-purple-400 h-full rounded-full" style={{ width: '65%' }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="text-slate-600">Spatial Awareness</span>
                                        <span className="font-bold text-slate-900">Superior (98%)</span>
                                    </div>
                                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                                        <div className="bg-purple-700 h-full rounded-full" style={{ width: '98%' }}></div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* CENTER: Strategy & Recommendation */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Session Strategy Box */}
                    <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl relative overflow-hidden">
                        <div className="relative z-10">
                            <h3 className="text-lg font-bold flex items-center gap-2 mb-4">
                                <Lightbulb className="w-5 h-5 text-yellow-400" />
                                Recommended Session Strategy
                            </h3>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <p className="text-xs uppercase tracking-widest text-slate-400 font-bold">Focus On</p>
                                    <ul className="space-y-2">
                                        <li className="flex items-start gap-2 text-sm text-slate-200">
                                            <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                                            <span>Validating his interest in Design via his Spatial scores.</span>
                                        </li>
                                        <li className="flex items-start gap-2 text-sm text-slate-200">
                                            <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                                            <span>Discussion on "UI/UX Design" as a stable tech career.</span>
                                        </li>
                                    </ul>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-xs uppercase tracking-widest text-slate-400 font-bold">Avoid</p>
                                    <ul className="space-y-2">
                                        <li className="flex items-start gap-2 text-sm text-slate-200">
                                            <AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />
                                            <span>Comparisons with peers (trigger point).</span>
                                        </li>
                                        <li className="flex items-start gap-2 text-sm text-slate-200">
                                            <AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />
                                            <span>Dismissing engineering entirely (keep as Plan B).</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full -mr-16 -mt-16 blur-3xl z-0" />
                    </div>

                    {/* Career Paths */}
                    <Card className="border-slate-200 shadow-sm">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Briefcase className="w-5 h-5 text-blue-600" />
                                Suggested Career Paths
                            </CardTitle>
                            <CardDescription>Based on AI analysis of 3 assessments</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid md:grid-cols-3 gap-4">
                                {[
                                    { title: "Product Design", match: "96%", type: "Creative Tech", color: "bg-blue-50 text-blue-700 border-blue-200" },
                                    { title: "Architecture", match: "88%", type: "Spatial", color: "bg-indigo-50 text-indigo-700 border-indigo-200" },
                                    { title: "Front-end Dev", match: "82%", type: "Tech", color: "bg-slate-50 text-slate-700 border-slate-200" },
                                ].map((career, i) => (
                                    <div key={i} className={`p-4 rounded-xl border ${career.color} flex flex-col justify-between h-32 cursor-pointer hover:shadow-md transition-all`}>
                                        <div className="flex justify-between items-start">
                                            <span className="text-xs font-bold uppercase tracking-wider opacity-70">{career.type}</span>
                                            <Badge variant="secondary" className="bg-white/50 backdrop-blur-sm shadow-sm">{career.match}</Badge>
                                        </div>
                                        <div>
                                            <h4 className="font-bold font-serif text-lg">{career.title}</h4>
                                            <div className="flex items-center text-xs mt-1 gap-1 opacity-80 hover:opacity-100 hover:underline">
                                                View Roadmap <ArrowRight className="w-3 h-3" />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}

export default CounselorPanel;
