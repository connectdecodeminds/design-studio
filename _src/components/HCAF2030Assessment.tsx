
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, CheckCircle, Brain, Download } from 'lucide-react';
import { hcafQuestions, calculateHCAFScores, HCAFScoreResults } from '@/data/hcaf2030Questions';
import { generateHCAFReport } from '@/lib/generateHCAFReport';

interface HCAF2030AssessmentProps {
    language: 'en' | 'hi'; // Currently mostly English content
    onBack: () => void;
}

export function HCAF2030Assessment({ language, onBack }: HCAF2030AssessmentProps) {
    const [step, setStep] = useState<'intro' | 'info' | 'questions' | 'report'>('intro');
    // Group questions by section
    const sections = ['personality', 'interest', 'friction', 'aptitude'];
    const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
    const [responses, setResponses] = useState<Record<number, any>>({});
    const [studentInfo, setStudentInfo] = useState({
        name: '',
        age: '',
        education: ''
    });
    const [scores, setScores] = useState<HCAFScoreResults | null>(null);

    // Scroll to top when section changes
    useEffect(() => {
        if (step === 'questions') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }, [currentSectionIndex, step]);

    const handleStart = () => setStep('info');

    const handleInfoSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStep('questions');
        setCurrentSectionIndex(0);
    };

    const handleResponse = (questionId: number, value: number | string) => {
        setResponses(prev => ({ ...prev, [questionId]: value }));
    };

    const currentSectionName = sections[currentSectionIndex];
    // Filter questions for this section
    const sectionQuestions = hcafQuestions.filter(q => q.section === currentSectionName);

    // Check progress
    const answeredInSection = sectionQuestions.filter(q => responses[q.id] !== undefined).length;
    const isSectionComplete = answeredInSection === sectionQuestions.length;

    // Find unanswered questions (1-based index relative to the current section)
    const unansweredIndices = sectionQuestions
        .map((q, idx) => responses[q.id] === undefined ? idx + 1 : null)
        .filter((idx): idx is number => idx !== null);

    const overallProgress = (Object.keys(responses).length / hcafQuestions.length) * 100;

    const handleNextSection = () => {
        if (currentSectionIndex < sections.length - 1) {
            setCurrentSectionIndex(prev => prev + 1);
        } else {
            // Finish
            const results = calculateHCAFScores(responses);
            setScores(results);
            setStep('report');
        }
    };

    const handlePreviousSection = () => {
        if (currentSectionIndex > 0) {
            setCurrentSectionIndex(prev => prev - 1);
        }
    };

    // Helper for Section Titles
    const getSectionTitle = (sec: string) => {
        switch (sec) {
            case 'personality': return { title: 'Part 1: Personality', subtitle: 'Your "Operating System"' };
            case 'interest': return { title: 'Part 2: Market Drivers', subtitle: 'RIASEC 2.0 Interests' };
            case 'friction': return { title: 'Part 3: Hidden Variables', subtitle: 'Barriers & Readiness' };
            case 'aptitude': return { title: 'Part 4: Aptitude', subtitle: 'Capacity Check' };
            default: return { title: '', subtitle: '' };
        }
    };

    // Intro Screen
    if (step === 'intro') {
        return (
            <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/5 py-12 px-4">
                <div className="max-w-4xl mx-auto">
                    <Button variant="ghost" onClick={onBack} className="mb-6 hover:bg-primary/10 text-primary hover:text-primary transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" /> {language === 'hi' ? 'वापस' : 'Back'}
                    </Button>
                    <Card className="border-0 shadow-xl overflow-hidden rounded-3xl">
                        <div className="h-2 bg-gradient-to-r from-green-400 to-blue-500" />
                        <CardContent className="p-8 md:p-12 text-center">
                            <Brain className="w-16 h-16 mx-auto text-green-600 mb-6" />
                            <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 font-serif">
                                {language === 'hi' ? '12वीं के बाद अपना आदर्श करियर पथ खोजें' : 'Discover Your Ideal Career Path after 12th'}
                            </h1>
                            <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
                                {language === 'hi'
                                    ? '"यह सिर्फ एक और करियर टेस्ट नहीं है। हम सिर्फ यह नहीं देख रहे हैं कि आपको क्या पसंद है - हम यह देख रहे हैं कि आप 2030 की अर्थव्यवस्था में कहां फिट होते हैं।"'
                                    : '"This isn\'t just another career test. We aren\'t just looking for what you \'like\'—we are looking for where you fit in the economy of 2030."'}
                            </p>

                            <div className="grid md:grid-cols-4 gap-4 text-left mb-12">
                                <div className="p-4 bg-white border border-slate-100 shadow-sm rounded-xl">
                                    <span className="block font-bold text-lg mb-1 text-green-700">Personality</span>
                                    <span className="text-sm text-slate-500">Your "Operating System"</span>
                                </div>
                                <div className="p-4 bg-white border border-slate-100 shadow-sm rounded-xl">
                                    <span className="block font-bold text-lg mb-1 text-blue-700">Interests</span>
                                    <span className="text-sm text-slate-500">Market Drivers (RIASEC)</span>
                                </div>
                                <div className="p-4 bg-white border border-slate-100 shadow-sm rounded-xl">
                                    <span className="block font-bold text-lg mb-1 text-red-700">Friction</span>
                                    <span className="text-sm text-slate-500">Parental Pressure & FOMO</span>
                                </div>
                                <div className="p-4 bg-white border border-slate-100 shadow-sm rounded-xl">
                                    <span className="block font-bold text-lg mb-1 text-purple-700">Aptitude</span>
                                    <span className="text-sm text-slate-500">Capacity Check</span>
                                </div>
                            </div>

                            <Button onClick={handleStart} size="lg" className="rounded-full px-8 text-lg btn-primary shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                                {language === 'hi' ? 'मूल्यांकन शुरू करें' : 'Start Assessment'}
                            </Button>
                            <p className="mt-4 text-sm text-slate-400">{language === 'hi' ? 'चलिए शुरू करते हैं।' : "Let's begin."}</p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        );
    }

    // Info Screen
    if (step === 'info') {
        return (
            <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/5 py-12 px-4 flex items-center justify-center">
                <div className="max-w-md w-full">
                    <Button variant="ghost" onClick={() => setStep('intro')} className="mb-6 hover:bg-primary/10 text-primary hover:text-primary transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" /> {language === 'hi' ? 'वापस' : 'Back'}
                    </Button>
                    <Card className="w-full shadow-xl rounded-3xl border-2">
                        <CardContent className="p-8">
                            <h2 className="text-2xl font-bold mb-2 text-center font-serif text-slate-800">Your Profile</h2>
                            <p className="text-center text-slate-500 mb-8">Tell us a bit about yourself to personalize your report.</p>
                            <form onSubmit={handleInfoSubmit} className="space-y-6">
                                <div>
                                    <Label className="text-base font-semibold">Full Name</Label>
                                    <Input required value={studentInfo.name} onChange={e => setStudentInfo({ ...studentInfo, name: e.target.value })} placeholder="Enter your name" className="mt-2 rounded-xl py-6" />
                                </div>
                                <div>
                                    <Label className="text-base font-semibold">Age</Label>
                                    <Input required type="number" value={studentInfo.age} onChange={e => setStudentInfo({ ...studentInfo, age: e.target.value })} placeholder="Age (e.g., 18)" className="mt-2 rounded-xl py-6" />
                                </div>
                                <div>
                                    <Label className="text-base font-semibold">Current Education</Label>
                                    <Input required value={studentInfo.education} onChange={e => setStudentInfo({ ...studentInfo, education: e.target.value })} placeholder="e.g., Class 12, B.Tech 1st Year" className="mt-2 rounded-xl py-6" />
                                </div>
                                <Button type="submit" className="w-full py-6 text-lg rounded-xl btn-primary shadow-md">Begin Test</Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        );
    }

    // Question Screen
    if (step === 'questions') {
        const { title, subtitle } = getSectionTitle(currentSectionName);

        return (
            <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/5 py-12 px-4">
                <div className="max-w-6xl mx-auto">
                    {/* Back Button */}
                    <div className="mb-6">
                        <Button variant="ghost" onClick={currentSectionIndex === 0 ? () => setStep('info') : handlePreviousSection} className="hover:bg-primary/10 text-primary hover:text-primary transition-colors">
                            <ArrowLeft className="w-4 h-4 mr-2" /> {currentSectionIndex === 0 ? (language === 'hi' ? 'जानकारी पर वापस' : 'Back to Info') : (language === 'hi' ? 'पिछला अनुभाग' : 'Previous Section')}
                        </Button>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-8">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-semibold text-accent">
                                Section {currentSectionIndex + 1} / {sections.length}
                            </span>
                            <span className="text-sm font-semibold text-primary">
                                {Math.round(overallProgress)}% Complete
                            </span>
                        </div>
                        <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-green-400 to-blue-500 transition-all duration-300 rounded-full" style={{ width: `${overallProgress}%` }} />
                        </div>
                    </div>

                    {/* Section Header */}
                    <div className="mb-8 text-center">
                        <div className="inline-block px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-full text-lg font-bold mb-4 shadow-md">
                            {title}
                        </div>
                        <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-800 mb-2">{subtitle}</h2>
                        <p className="text-slate-500">
                            {answeredInSection} / {sectionQuestions.length} questions answered
                        </p>
                    </div>

                    {/* Questions List */}
                    <Card className="rounded-3xl border-2 shadow-xl mb-8 bg-white/90 backdrop-blur-sm">
                        <CardContent className="p-6 md:p-10">
                            <div className="space-y-10">
                                {sectionQuestions.map((question, index) => {
                                    return (
                                        <div key={question.id} className="pb-8 border-b border-slate-100 last:border-0 last:pb-0">
                                            {/* Question Text */}
                                            <div className="mb-6 flex gap-4">
                                                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 text-green-700 flex items-center justify-center font-bold text-sm mt-1">
                                                    {index + 1}
                                                </span>
                                                <p className="text-lg md:text-xl font-medium text-slate-800 leading-relaxed">
                                                    {question.text}
                                                </p>
                                            </div>

                                            {/* Options */}
                                            <div className="ml-12">
                                                {question.type === 'scale' ? (
                                                    <div className="flex flex-wrap gap-3">
                                                        {[1, 2, 3, 4, 5].map((val) => {
                                                            const isSelected = responses[question.id] === val;
                                                            // Scale colors: 1=Red, 3=Yellow, 5=Green/Blue
                                                            let colorClass = "border-slate-200 hover:border-slate-300 hover:bg-slate-50";
                                                            let activeClass = "bg-slate-100 border-slate-400";
                                                            let label = "";

                                                            if (val === 1) {
                                                                colorClass = "border-slate-200 hover:border-red-300 hover:bg-red-50";
                                                                activeClass = "bg-red-500 border-red-500 text-white shadow-md scale-105";
                                                                label = "Strongly Disagree";
                                                            } else if (val === 2) {
                                                                colorClass = "border-slate-200 hover:border-orange-300 hover:bg-orange-50";
                                                                activeClass = "bg-orange-400 border-orange-400 text-white shadow-md scale-105";
                                                                label = "Disagree";
                                                            } else if (val === 3) {
                                                                colorClass = "border-slate-200 hover:border-yellow-300 hover:bg-yellow-50";
                                                                activeClass = "bg-yellow-400 border-yellow-400 text-white shadow-md scale-105";
                                                                label = "Neutral";
                                                            } else if (val === 4) {
                                                                colorClass = "border-slate-200 hover:border-green-300 hover:bg-green-50";
                                                                activeClass = "bg-emerald-400 border-emerald-400 text-white shadow-md scale-105";
                                                                label = "Agree";
                                                            } else if (val === 5) {
                                                                colorClass = "border-slate-200 hover:border-blue-300 hover:bg-blue-50";
                                                                activeClass = "bg-blue-500 border-blue-500 text-white shadow-md scale-105";
                                                                label = "Strongly Agree";
                                                            }

                                                            return (
                                                                <button
                                                                    key={val}
                                                                    onClick={() => handleResponse(question.id, val)}
                                                                    className={`px-4 py-3 rounded-xl border-2 transition-all duration-200 flex items-center gap-2 ${isSelected ? activeClass : colorClass}`}
                                                                >
                                                                    {/* Numbers Removed as per request */}
                                                                    <span className={`text-sm uppercase font-bold tracking-wide ${isSelected ? 'text-white' : 'text-slate-600'}`}>
                                                                        {label}
                                                                    </span>
                                                                </button>
                                                            );
                                                        })}
                                                    </div>
                                                ) : (
                                                    // Yes/No/Maybe Options
                                                    <div className="flex flex-wrap gap-3">
                                                        {[
                                                            { val: 'yes', label: 'Yes, Interested', color: 'green' },
                                                            { val: 'maybe', label: 'Maybe / Unsure', color: 'yellow' },
                                                            { val: 'no', label: 'No Interest', color: 'red' }
                                                        ].map((opt) => {
                                                            const isSelected = responses[question.id] === opt.val;
                                                            let colorClass = "";
                                                            let activeClass = "";

                                                            if (opt.color === 'green') {
                                                                colorClass = "border-slate-200 hover:border-green-300 hover:bg-green-50";
                                                                activeClass = "bg-green-500 border-green-500 text-white shadow-md scale-105";
                                                            } else if (opt.color === 'yellow') {
                                                                colorClass = "border-slate-200 hover:border-yellow-300 hover:bg-yellow-50";
                                                                activeClass = "bg-yellow-400 border-yellow-400 text-white shadow-md scale-105";
                                                            } else {
                                                                colorClass = "border-slate-200 hover:border-red-300 hover:bg-red-50";
                                                                activeClass = "bg-red-500 border-red-500 text-white shadow-md scale-105";
                                                            }

                                                            return (
                                                                <button
                                                                    key={opt.val}
                                                                    onClick={() => handleResponse(question.id, opt.val)}
                                                                    className={`px-6 py-3 rounded-xl border-2 transition-all duration-200 font-medium ${isSelected ? activeClass : colorClass}`}
                                                                >
                                                                    {opt.label}
                                                                </button>
                                                            );
                                                        })}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex flex-col gap-4 mb-20">
                        {/* Unanswered Questions Warning */}
                        <div className="flex justify-center">
                            {unansweredIndices.length > 0 && (
                                <div className="text-red-500 bg-red-50 px-4 py-2 rounded-lg text-sm font-medium border border-red-200 text-center max-w-2xl">
                                    Please answer the following questions to proceed: <br />
                                    <span className="font-bold">{unansweredIndices.join(', ')}</span>
                                </div>
                            )}
                            {isSectionComplete && unansweredIndices.length === 0 && (
                                <div className="text-green-600 bg-green-50 px-4 py-2 rounded-lg text-sm font-medium border border-green-200 flex items-center gap-2">
                                    <CheckCircle className="w-4 h-4" /> All questions answered in this section!
                                </div>
                            )}
                        </div>

                        {/* Navigation Buttons */}
                        <div className="flex justify-between items-center">
                            <Button
                                variant="outline"
                                onClick={handlePreviousSection}
                                disabled={currentSectionIndex === 0}
                                className="rounded-full px-8 py-6 text-lg border-2"
                            >
                                Previous Part
                            </Button>

                            <Button
                                onClick={handleNextSection}
                                disabled={!isSectionComplete}
                                className={`rounded-full px-8 py-6 text-lg shadow-lg transition-all ${isSectionComplete ? 'btn-primary hover:scale-105' : 'bg-gray-300 cursor-not-allowed'}`}
                            >
                                {currentSectionIndex === sections.length - 1 ? 'Finish Assessment' : 'Next Part'}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // Report Screen
    if (step === 'report' && scores) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/5 py-12 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <Button variant="ghost" onClick={onBack} className="mb-8 hover:bg-primary/10">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
                    </Button>

                    <Card className="border-0 shadow-2xl rounded-3xl overflow-hidden bg-white">
                        <div className="h-3 bg-gradient-to-r from-green-500 to-emerald-600" />
                        <CardContent className="p-12">
                            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
                                <CheckCircle className="w-12 h-12 text-green-600" />
                            </div>

                            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-serif text-slate-800">Assessment Complete!</h2>
                            <p className="text-xl text-slate-600 mb-10 max-w-lg mx-auto leading-relaxed">
                                We have analyzed your 78 data points. Your <span className="text-green-600 font-bold">"Profound Report"</span> is ready for download.
                            </p>

                            <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-12 text-left">
                                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                                    <span className="text-sm text-slate-400 block uppercase tracking-wider font-bold mb-2">Conflict Level</span>
                                    <span className={`text-xl font-bold flex items-center gap-2 ${scores.conflictDetected ? 'text-red-500' : 'text-green-600'}`}>
                                        {scores.conflictDetected ? (
                                            <>⚠️ Critical Conflict</>
                                        ) : (
                                            <>✅ Healthy Alignment</>
                                        )}
                                    </span>
                                    <p className="text-xs text-slate-400 mt-2">
                                        {scores.conflictDetected ? "High parental pressure vs personal interest." : "Your interests align with your path."}
                                    </p>
                                </div>
                                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                                    <span className="text-sm text-slate-400 block uppercase tracking-wider font-bold mb-2">Primary Driver</span>
                                    <span className="text-xl font-bold text-slate-800">
                                        {scores.topInterests[0] || 'N/A'} Type
                                    </span>
                                    <p className="text-xs text-slate-400 mt-2">
                                        Based on your market drivers analysis.
                                    </p>
                                </div>
                            </div>

                            <Button
                                size="lg"
                                className="rounded-full px-10 py-8 text-xl shadow-xl hover:shadow-2xl bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white transition-all transform hover:-translate-y-1 w-full md:w-auto"
                                onClick={() => generateHCAFReport({
                                    scores,
                                    studentName: studentInfo.name,
                                    studentAge: studentInfo.age,
                                    educationLevel: studentInfo.education,
                                    date: new Date().toLocaleDateString()
                                })}
                            >
                                <Download className="w-6 h-6 mr-3" /> Download Full PDF Report
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        );
    }

    return null;
}
