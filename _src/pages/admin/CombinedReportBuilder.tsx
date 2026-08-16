import { useState } from 'react';
import {
    FileText,
    Plus,
    GripVertical,
    X,
    Save,
    Download,
    Sparkles,
    LayoutTemplate,
    ChevronLeft,
    Brain,
    Target,
    AlertTriangle,
    Lightbulb
} from 'lucide-react';
import { Reorder, useDragControls } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

// Mock Source Reports
const availableReports = [
    { id: 'rep_001', title: 'Career Interest Profiler', type: 'Career', date: 'Jan 15', score: 'High' },
    { id: 'rep_002', title: 'Personality Dimensions', type: 'Personality', date: 'Jan 18', score: 'INFJ' },
    { id: 'rep_003', title: 'Exam Anxiety Index', type: 'Clinical', date: 'Jan 20', score: 'Severe' },
    { id: 'rep_004', title: 'Learning Style Assessment', type: 'Academic', date: 'Dec 12', score: 'Visual' },
];

interface ReportSection {
    id: string;
    type: 'summary' | 'chart' | 'insight' | 'recommendation';
    title: string;
    content: string;
}

const CombinedReportBuilder = () => {
    const [reportTitle, setReportTitle] = useState('Comprehensive Student Analysis - 2026');
    // Using Reorder from framer-motion requires a state array of items
    const [sections, setSections] = useState<ReportSection[]>([
        { id: 'sec_1', type: 'summary', title: 'Executive Summary', content: 'The student shows a strong inclination towards creative fields but struggles with high anxiety during evaluations. Recommended approach combines artistic career pathing with stress management techniques.' },
        { id: 'sec_2', type: 'chart', title: 'Combined Trait Radar', content: '[Chart Visualization Placeholder]' },
        { id: 'sec_3', type: 'insight', title: 'Key Psychological Insights', content: '• High Openness to Experience\n• Low Emotional Stability under pressure\n• Visual Learner' },
    ]);

    const addSection = (type: ReportSection['type']) => {
        const newSection: ReportSection = {
            id: `sec_${Date.now()}`,
            type,
            title: type === 'insight' ? 'New Insight Block' : type === 'recommendation' ? 'Recommendation' : 'New Section',
            content: ''
        };
        setSections([...sections, newSection]);
    };

    const removeSection = (id: string) => {
        setSections(sections.filter(s => s.id !== id));
    };

    return (
        <div className="flex h-[calc(100vh-8rem)] gap-0 animate-fade-in bg-slate-100 rounded-2xl overflow-hidden border border-slate-200">
            {/* LEFT: Assets Panel */}
            <div className="w-72 bg-white border-r border-slate-200 flex flex-col z-10">
                <div className="p-4 border-b border-slate-100">
                    <h3 className="font-bold text-slate-800 flex items-center gap-2">
                        <LayoutTemplate className="w-4 h-4 text-slate-500" />
                        Assets Library
                    </h3>
                </div>
                <ScrollArea className="flex-1 p-4">
                    <div className="space-y-6">
                        <div>
                            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Available Reports</h4>
                            <div className="space-y-2">
                                {availableReports.map((rep) => (
                                    <div key={rep.id} className="p-3 bg-slate-50 hover:bg-white border border-slate-100 hover:border-blue-200 rounded-lg cursor-grab active:cursor-grabbing transition-all hover:shadow-sm group">
                                        <div className="flex justify-between items-start mb-1">
                                            <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">{rep.type}</span>
                                            <span className="text-[10px] text-slate-400">{rep.date}</span>
                                        </div>
                                        <p className="text-sm font-medium text-slate-700 leading-tight mb-1">{rep.title}</p>
                                        <p className="text-xs text-slate-500">Result: {rep.score}</p>
                                        <Button size="sm" variant="ghost" className="w-full mt-2 h-6 text-xs text-slate-400 hover:text-blue-600 opacity-0 group-hover:opacity-100">
                                            <Plus className="w-3 h-3 mr-1" /> Add to Report
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Components</h4>
                            <div className="grid grid-cols-2 gap-2">
                                <Button variant="outline" className="h-20 flex flex-col gap-2 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700" onClick={() => addSection('insight')}>
                                    <Brain className="w-6 h-6" />
                                    <span className="text-xs">Insight</span>
                                </Button>
                                <Button variant="outline" className="h-20 flex flex-col gap-2 hover:bg-green-50 hover:border-green-200 hover:text-green-700" onClick={() => addSection('recommendation')}>
                                    <Target className="w-6 h-6" />
                                    <span className="text-xs">Action Plan</span>
                                </Button>
                                <Button variant="outline" className="h-20 flex flex-col gap-2 hover:bg-purple-50 hover:border-purple-200 hover:text-purple-700" onClick={() => addSection('summary')}>
                                    <FileText className="w-6 h-6" />
                                    <span className="text-xs">Text Block</span>
                                </Button>
                                <Button variant="outline" className="h-20 flex flex-col gap-2 hover:bg-orange-50 hover:border-orange-200 hover:text-orange-700" onClick={() => addSection('chart')}>
                                    <AlertTriangle className="w-6 h-6" />
                                    <span className="text-xs">Risk Alert</span>
                                </Button>
                            </div>
                        </div>
                    </div>
                </ScrollArea>
            </div>

            {/* CENTER: Report Canvas */}
            <div className="flex-1 flex flex-col bg-slate-50/50">
                {/* Canvas Toolbar */}
                <div className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shadow-sm z-10">
                    <div className="flex items-center gap-4 flex-1">
                        <Input
                            value={reportTitle}
                            onChange={(e) => setReportTitle(e.target.value)}
                            className="text-lg font-bold border-none shadow-none focus-visible:ring-0 px-0 h-auto bg-transparent w-full"
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="text-xs text-slate-400 mr-2 flex items-center gap-1">
                            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                            Auto-saved
                        </div>
                        <Button variant="outline" size="sm" className="hidden sm:flex">
                            <Download className="w-4 h-4 mr-2" /> PDF Preview
                        </Button>
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                            <Save className="w-4 h-4 mr-2" /> Save Final
                        </Button>
                    </div>
                </div>

                {/* Canvas Area */}
                <ScrollArea className="flex-1 p-8">
                    <div className="max-w-3xl mx-auto bg-white min-h-[800px] shadow-sm border border-slate-200 rounded-xl p-12">
                        {/* Header Branding */}
                        <div className="flex justify-between items-start mb-12 border-b border-slate-100 pb-8">
                            <div>
                                <h1 className="text-3xl font-serif font-bold text-slate-900 mb-2">{reportTitle}</h1>
                                <p className="text-slate-500">Confidential Clinical Report • Prepared by Decode Minds Panel</p>
                            </div>
                            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">D</div>
                        </div>

                        {/* Draggable Sections */}
                        <Reorder.Group axis="y" values={sections} onReorder={setSections} className="space-y-6">
                            {sections.map((section) => (
                                <SectionItem key={section.id} section={section} onDelete={() => removeSection(section.id)} />
                            ))}
                        </Reorder.Group>

                        {/* Empty State / Add CTA */}
                        {sections.length === 0 && (
                            <div className="border-2 border-dashed border-slate-200 rounded-xl p-12 text-center">
                                <p className="text-slate-400 mb-4">Drag reports here or click components to build your combined report.</p>
                                <Button variant="outline">Start Building</Button>
                            </div>
                        )}

                        <div className="h-24"></div>
                    </div>
                </ScrollArea>
            </div>

            {/* RIGHT: AI Assistant */}
            <div className="w-80 bg-white border-l border-slate-200 flex flex-col z-10">
                <div className="p-4 border-b border-slate-100 bg-gradient-to-r from-purple-50 to-white">
                    <h3 className="font-bold text-purple-900 flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-purple-600" />
                        AI Insight Engine
                    </h3>
                </div>
                <ScrollArea className="flex-1 p-4">
                    <div className="space-y-4">
                        <div className="p-3 bg-purple-50 rounded-lg border border-purple-100">
                            <h4 className="font-bold text-purple-800 text-sm mb-2 flex items-center gap-2">
                                <Lightbulb className="w-3 h-3" /> Report Suggestion
                            </h4>
                            <p className="text-xs text-purple-700 leading-relaxed">
                                I noticed a conflict between the <strong>Career Interest</strong> (Arts) and <strong>Parental Expectation</strong> (High).
                                Consider adding a section on "Bridging the Gap" to address this explicitly.
                            </p>
                            <Button size="sm" variant="outline" className="w-full mt-3 bg-white border-purple-200 text-purple-700 hover:bg-purple-100 h-7 text-xs">
                                Insert Section
                            </Button>
                        </div>

                        <div className="p-3 bg-blue-50 rounded-lg border border-blue-100">
                            <h4 className="font-bold text-blue-800 text-sm mb-2">Automated Executive Summary</h4>
                            <p className="text-xs text-blue-700 leading-relaxed">
                                Generated based on 4 attached reports:
                                <br /><br />
                                "Student demonstrates high aptitude but significant performance anxiety. Recommended immediate focus on stress reduction before academic coaching."
                            </p>
                            <Button size="sm" variant="outline" className="w-full mt-3 bg-white border-blue-200 text-blue-700 hover:bg-blue-100 h-7 text-xs">
                                Use This Text
                            </Button>
                        </div>
                    </div>
                </ScrollArea>
            </div>
        </div>
    );
};

const SectionItem = ({ section, onDelete }: { section: ReportSection, onDelete: () => void }) => {
    // Note: In a real implementation with Reorder, you typically need to pass the controls
    // For this simplified version within one file, we'll rely on the default drag behavior of Reorder.Item

    return (
        <Reorder.Item value={section} id={section.id} className="group relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-full pr-4 opacity-0 group-hover:opacity-100 transition-opacity flex items-center">
                <div className="p-2 cursor-grab active:cursor-grabbing text-slate-300 hover:text-slate-500">
                    <GripVertical className="w-5 h-5" />
                </div>
            </div>

            <Card className="border-transparent hover:border-slate-200 shadow-none hover:shadow-sm transition-all group-hover:bg-slate-50/50">
                <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2 opacity-50 group-hover:opacity-100 transition-opacity">
                        <Badge variant="outline" className="uppercase text-[10px] tracking-widest">{section.type}</Badge>
                        <Button variant="ghost" size="icon" className="h-6 w-6 text-slate-300 hover:text-red-500" onClick={onDelete}>
                            <X className="w-3 h-3" />
                        </Button>
                    </div>
                    {/* Editable Title */}
                    <input
                        defaultValue={section.title}
                        className="font-bold text-lg text-slate-800 bg-transparent border-none focus:ring-0 p-0 w-full mb-2 placeholder:text-slate-300"
                        placeholder="Section Title"
                    />
                    {/* Editable Content */}
                    <Textarea
                        defaultValue={section.content}
                        className="min-h-[100px] bg-transparent border-none resize-none focus-visible:ring-0 p-0 text-slate-600 leading-relaxed"
                        placeholder="Write your analysis here..."
                    />
                </CardContent>
            </Card>
        </Reorder.Item>
    );
};

export default CombinedReportBuilder;
