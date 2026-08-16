import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, ArrowRight, Download } from 'lucide-react';
import {
    physicalDevelopmentQuestions,
    calculatePhysicalScore,
    getPhysicalDevelopmentBand
} from '@/data/earlyChildhoodQuestions';
import {
    cognitiveBehavioralQuestions,
    calculateCognitiveScore,
    getCognitiveDevelopmentBand
} from '@/data/earlyChildhoodCognitiveQuestions';
import {
    socialEmotionalQuestions,
    calculateSocialScore,
    getSocialEmotionalBand
} from '@/data/earlyChildhoodSocialQuestions';
import {
    communicationQuestions,
    calculateCommunicationScore,
    getCommunicationBand
} from '@/data/earlyChildhoodCommunicationQuestions';

interface EarlyChildhoodAssessmentProps {
    language: 'en' | 'hi';
    onBack: () => void;
}

type AgeSubGroup = '1-2' | '3-4' | '5' | null;

export function EarlyChildhoodAssessment({
    language,
    onBack
}: EarlyChildhoodAssessmentProps) {
    const [domain, setDomain] = useState<'physical' | 'cognitive' | 'social' | 'communication' | null>(null);
    const [ageSubGroup, setAgeSubGroup] = useState<AgeSubGroup>(null);
    const [step, setStep] = useState<'domain-selection' | 'age-selection' | 'questions' | 'report'>('domain-selection');
    const [answers, setAnswers] = useState<{ [key: number]: string }>({});
    const [counselorNotes, setCounselorNotes] = useState("");
    const topRef = useRef<HTMLDivElement>(null);

    // Scroll to top when step changes
    useEffect(() => {
        if (step !== 'domain-selection') {
            topRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [step]);

    const handleAnswer = (questionId: number, answer: string) => {
        setAnswers(prev => ({
            ...prev,
            [questionId]: answer
        }));
    };

    if (step === 'domain-selection') {
        return (
            <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/5 py-12 px-4" ref={topRef}>
                <div className="max-w-6xl mx-auto">
                    <Button
                        onClick={onBack}
                        variant="ghost"
                        className="mb-6 hover:bg-primary/10 text-primary hover:text-primary transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        {language === 'hi' ? 'वापस जाएं' : 'Back'}
                    </Button>

                    <div className="text-center mb-12">
                        <h2 className="font-serif text-3xl md:text-4xl font-bold text-accent mb-4">
                            {language === 'hi' ? 'प्रारंभिक बचपन विकास' : 'Early Childhood Development'}
                        </h2>
                        <div className="w-24 h-1.5 bg-gradient-to-r from-orange-400 to-amber-500 mx-auto rounded-full mb-4" />
                        <p className="text-lg text-muted-foreground">
                            {language === 'hi' ? 'मूल्यांकन का क्षेत्र चुनें' : 'Select an Assessment Domain'}
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                        <Card
                            className="cursor-pointer hover:border-orange-500 transition-all hover:-translate-y-1"
                            onClick={() => {
                                setDomain('physical');
                                setStep('age-selection');
                            }}
                        >
                            <CardContent className="p-8 text-center h-full flex flex-col justify-center">
                                <span className="text-5xl block mb-6">🏃</span>
                                <h3 className="font-bold text-2xl mb-3">
                                    {language === 'hi' ? 'शारीरिक विकास' : 'Physical Development'}
                                </h3>
                                <p className="text-muted-foreground">
                                    {language === 'hi' ? 'मोटर कौशल और शारीरिक क्षमताएं' : 'Motor skills & physical abilities'}
                                </p>
                            </CardContent>
                        </Card>

                        <Card
                            className="cursor-pointer hover:border-blue-500 transition-all hover:-translate-y-1"
                            onClick={() => {
                                setDomain('cognitive');
                                setStep('age-selection');
                            }}
                        >
                            <CardContent className="p-8 text-center h-full flex flex-col justify-center">
                                <span className="text-5xl block mb-6">🧩</span>
                                <h3 className="font-bold text-2xl mb-3">
                                    {language === 'hi' ? 'संज्ञानात्मक और व्यवहारिक' : 'Cognitive & Behavioral'}
                                </h3>
                                <p className="text-muted-foreground">
                                    {language === 'hi' ? 'सीखना, स्मृति और व्यवहार' : 'Learning, memory & behavior'}
                                </p>
                            </CardContent>
                        </Card>

                        <Card
                            className="cursor-pointer hover:border-green-500 transition-all hover:-translate-y-1"
                            onClick={() => {
                                setDomain('social');
                                setStep('age-selection');
                            }}
                        >
                            <CardContent className="p-8 text-center h-full flex flex-col justify-center">
                                <span className="text-5xl block mb-6">🤝</span>
                                <h3 className="font-bold text-2xl mb-3">
                                    {language === 'hi' ? 'सामाजिक और भावनात्मक' : 'Social & Emotional'}
                                </h3>
                                <p className="text-muted-foreground">
                                    {language === 'hi' ? 'भावनाएं, रिश्ते और सामाजिक कौशल' : 'Emotions, relationships & social skills'}
                                </p>
                            </CardContent>
                        </Card>

                        <Card
                            className="cursor-pointer hover:border-purple-500 transition-all hover:-translate-y-1"
                            onClick={() => {
                                setDomain('communication');
                                setStep('age-selection');
                            }}
                        >
                            <CardContent className="p-8 text-center h-full flex flex-col justify-center">
                                <span className="text-5xl block mb-6">🗣️</span>
                                <h3 className="font-bold text-2xl mb-3">
                                    {language === 'hi' ? 'भाषा और संचार' : 'Language & Communication'}
                                </h3>
                                <p className="text-muted-foreground">
                                    {language === 'hi' ? 'बोलना, समझना और अभिव्यक्ति' : 'Speaking, understanding & expression'}
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        );
    }

    if (step === 'age-selection') {
        return (
            <div className="max-w-4xl mx-auto py-8" ref={topRef}>
                <div className="text-center mb-12">
                    <Button onClick={() => setStep('domain-selection')} variant="ghost" className="mb-4">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        {language === 'hi' ? 'वापस' : 'Back'}
                    </Button>
                    <h2 className="font-serif text-3xl font-bold text-accent mb-4">
                        {language === 'hi'
                            ? (domain === 'physical' ? 'शारीरिक विकास - आयु चयन' : domain === 'cognitive' ? 'संज्ञानात्मक विकास - आयु चयन' : domain === 'social' ? 'सामाजिक विकास - आयु चयन' : 'भाषा विकास - आयु चयन')
                            : (domain === 'physical' ? 'Physical Development - Age Selection' : domain === 'cognitive' ? 'Cognitive Development - Age Selection' : domain === 'social' ? 'Social Development - Age Selection' : 'Language Development - Age Selection')}
                    </h2>
                    <p className="text-muted-foreground">
                        {language === 'hi' ? 'कृपया बच्चे की विशिष्ट आयु चुनें' : 'Please select the specific age of the child'}
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    <Card
                        className="cursor-pointer hover:border-orange-500 transition-all hover:-translate-y-1"
                        onClick={() => {
                            setAgeSubGroup('1-2');
                            setStep('questions');
                        }}
                    >
                        <CardContent className="p-8 text-center">
                            <span className="text-4xl block mb-4">👶</span>
                            <h3 className="font-bold text-xl mb-2">Age 1-2 Years</h3>
                            <p className="text-sm text-muted-foreground">Toddler milestones</p>
                        </CardContent>
                    </Card>

                    <Card
                        className="cursor-pointer hover:border-orange-500 transition-all hover:-translate-y-1"
                        onClick={() => {
                            setAgeSubGroup('3-4');
                            setStep('questions');
                        }}
                    >
                        <CardContent className="p-8 text-center">
                            <span className="text-4xl block mb-4">🏃</span>
                            <h3 className="font-bold text-xl mb-2">Age 3-4 Years</h3>
                            <p className="text-sm text-muted-foreground">Preschooler activities</p>
                        </CardContent>
                    </Card>

                    <Card
                        className="cursor-pointer hover:border-orange-500 transition-all hover:-translate-y-1"
                        onClick={() => {
                            setAgeSubGroup('5');
                            setStep('questions');
                        }}
                    >
                        <CardContent className="p-8 text-center">
                            <span className="text-4xl block mb-4">🚴</span>
                            <h3 className="font-bold text-xl mb-2">Age 5 Years</h3>
                            <p className="text-sm text-muted-foreground">School readiness</p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        );
    }

    const questions = domain === 'physical'
        ? physicalDevelopmentQuestions[ageSubGroup as '1-2' | '3-4' | '5']
        : domain === 'cognitive'
            ? cognitiveBehavioralQuestions[ageSubGroup as '1-2' | '3-4' | '5']
            : domain === 'social'
                ? socialEmotionalQuestions[ageSubGroup as '1-2' | '3-4' | '5']
                : communicationQuestions[ageSubGroup as '1-2' | '3-4' | '5'];

    const totalQuestions = questions.length;
    const answeredCount = Object.keys(answers).length;
    const progress = (answeredCount / totalQuestions) * 100;
    const canSubmit = answeredCount === totalQuestions;



    if (step === 'questions') {
        return (
            <div className="max-w-4xl mx-auto pb-8" ref={topRef}>
                {/* Progress Header */}
                <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm pb-4 mb-6 border-b">
                    <div className="flex justify-between items-center mb-2">
                        <Button onClick={() => setStep('age-selection')} variant="ghost" size="sm">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            {language === 'hi' ? 'वापस' : 'Back'}
                        </Button>
                        <span className="text-sm font-medium text-orange-600">
                            {Math.round(progress)}%
                        </span>
                    </div>
                    <Progress value={progress} className="h-2" />
                </div>

                <div className="mb-8 text-center">
                    <h2 className="font-serif text-2xl font-bold text-accent mb-2">
                        {language === 'hi'
                            ? (domain === 'physical' ? 'शारीरिक विकास' : domain === 'cognitive' ? 'संज्ञानात्मक और व्यवहारिक विकास' : domain === 'social' ? 'सामाजिक और भावनात्मक विकास' : 'भाषा और संचार विकास')
                            : (domain === 'physical' ? 'Physical Development' : domain === 'cognitive' ? 'Cognitive & Behavioral Development' : domain === 'social' ? 'Social & Emotional Development' : 'Language & Communication Development')}
                    </h2>
                    <p className="text-muted-foreground mb-4">
                        {language === 'hi' ? 'आयु समूह: ' : 'Age Group: '} <strong>{ageSubGroup} {language === 'hi' ? 'वर्ष' : 'Years'}</strong>
                    </p>
                    <Card className="bg-orange-50 border-orange-100">
                        <CardContent className="p-4">
                            <p className="text-sm font-semibold mb-1">
                                {language === 'hi' ? '📝 निर्देश:' : '📝 Instructions:'}
                            </p>
                            <p className="text-sm text-muted-foreground">
                                {language === 'hi'
                                    ? 'उस विकल्प पर टिक करें जो आपके बच्चे के वर्तमान व्यवहार का सबसे अच्छा वर्णन करता है।'
                                    : 'Tick the option that best describes your child’s current behavior or ability.'}
                            </p>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    {questions.map((question, idx) => (
                        <Card key={question.id} className={answers[question.id] ? 'border-orange-200 bg-orange-50/10' : ''}>
                            <CardContent className="p-6">
                                <h3 className="font-semibold text-lg mb-4">
                                    {idx + 1}. {language === 'hi' ? question.textHi : question.text}
                                </h3>

                                <RadioGroup
                                    value={answers[question.id] || ''}
                                    onValueChange={(value) => handleAnswer(question.id, value)}
                                    className="grid grid-cols-1 md:grid-cols-3 gap-3"
                                >
                                    <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-orange-50 cursor-pointer">
                                        <RadioGroupItem value="always" id={`q${question.id}-always`} />
                                        <Label htmlFor={`q${question.id}-always`} className="cursor-pointer w-full font-medium">
                                            {language === 'hi' ? 'हमेशा (Always)' : 'Always'}
                                        </Label>
                                    </div>
                                    <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-orange-50 cursor-pointer">
                                        <RadioGroupItem value="sometimes" id={`q${question.id}-sometimes`} />
                                        <Label htmlFor={`q${question.id}-sometimes`} className="cursor-pointer w-full font-medium">
                                            {language === 'hi' ? 'कभी-कभी (Sometimes)' : 'Sometimes'}
                                        </Label>
                                    </div>
                                    <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-orange-50 cursor-pointer">
                                        <RadioGroupItem value="never" id={`q${question.id}-never`} />
                                        <Label htmlFor={`q${question.id}-never`} className="cursor-pointer w-full font-medium">
                                            {language === 'hi' ? 'कभी नहीं (Never)' : 'Never'}
                                        </Label>
                                    </div>
                                </RadioGroup>
                            </CardContent>
                        </Card>
                    ))}

                    <div className="mt-8">
                        <Label className="mb-2 block font-semibold">
                            {language === 'hi' ? 'माता-पिता की टिप्पणियाँ (वैकल्पिक)' : "Parents' Notes (Optional)"}
                        </Label>
                        <Textarea
                            placeholder={language === 'hi' ? 'कोई अतिरिक्त अवलोकन...' : 'Any additional observations...'}
                            value={counselorNotes}
                            onChange={(e) => setCounselorNotes(e.target.value)}
                            className="min-h-[100px]"
                        />
                    </div>
                </div>

                <div className="flex items-center justify-end gap-4 w-full">
                    {!canSubmit && (
                        <span className="text-sm text-amber-600 font-medium animate-pulse">
                            {language === 'hi'
                                ? `कृपया ${totalQuestions - answeredCount} और प्रश्नों के उत्तर दें`
                                : `Please answer ${totalQuestions - answeredCount} more questions`}
                        </span>
                    )}
                    <Button
                        onClick={() => setStep('report')}
                        disabled={!canSubmit}
                        size="lg"
                        className="bg-orange-600 hover:bg-orange-700 text-white shadow-md hover:shadow-lg transition-all"
                    >
                        {language === 'hi' ? 'रिपोर्ट देखें' : 'View Report'}
                        <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                </div>
            </div>
        );
    }

    // Report Screen
    const totalScore = domain === 'physical'
        ? calculatePhysicalScore(answers)
        : domain === 'cognitive'
            ? calculateCognitiveScore(answers)
            : domain === 'social'
                ? calculateSocialScore(answers)
                : calculateCommunicationScore(answers);

    const bandInfo = domain === 'physical'
        ? getPhysicalDevelopmentBand(totalScore, totalQuestions)
        : domain === 'cognitive'
            ? getCognitiveDevelopmentBand(totalScore, totalQuestions)
            : domain === 'social'
                ? getSocialEmotionalBand(totalScore, totalQuestions)
                : getCommunicationBand(totalScore, totalQuestions);

    return (
        <div className="max-w-4xl mx-auto space-y-6 py-8" ref={topRef}>
            <Card>
                <CardContent className="p-8 text-center">
                    <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-4xl">📊</span>
                    </div>
                    <h2 className="font-serif text-3xl font-bold text-accent mb-2">
                        {language === 'hi' ? 'परिणाम व्याख्या' : 'Result Interpretation'}
                    </h2>
                    <p className="text-muted-foreground mb-6">
                        {language === 'hi' ? 'आयु समूह: ' : 'Age Group: '} {ageSubGroup} Years
                    </p>

                    <div className={`p-6 rounded-xl border-2 ${bandInfo.level === 'Mostly Always' ? 'bg-green-50 border-green-200' :
                        bandInfo.level === 'Mostly Sometimes' ? 'bg-yellow-50 border-yellow-200' : 'bg-red-50 border-red-200'
                        } mb-8`}>
                        <div className="flex flex-col items-center">
                            <span className="text-4xl mb-2">{bandInfo.color}</span>
                            <h3 className="text-2xl font-bold mb-1">
                                {bandInfo.level}
                            </h3>
                            <p className="font-medium text-lg mb-4">
                                {language === 'hi' ? bandInfo.bandHi : bandInfo.band}
                            </p>
                            <p className="text-sm max-w-lg mx-auto">
                                {language === 'hi' ? bandInfo.actionHi : bandInfo.action}
                            </p>
                        </div>
                    </div>

                    {counselorNotes && (
                        <div className="text-left bg-muted/30 p-4 rounded-lg mb-8">
                            <h4 className="font-semibold mb-2">{language === 'hi' ? 'टिप्पणियाँ:' : 'Notes:'}</h4>
                            <p className="text-sm whitespace-pre-wrap">{counselorNotes}</p>
                        </div>
                    )}

                    <div className="flex flex-col md:flex-row gap-4 justify-center">
                        <Button
                            onClick={() => {
                                import('@/lib/generateAssessmentPDF').then(module => {
                                    module.generateAssessmentPDF({
                                        score: totalScore,
                                        maxScore: totalQuestions * 2,
                                        bandInfo: {
                                            ...bandInfo,
                                            range: 'N/A' // Not used for this test
                                        },
                                        category: domain === 'physical'
                                            ? 'Physical Development'
                                            : domain === 'cognitive'
                                                ? 'Cognitive & Behavioral Development'
                                                : domain === 'social'
                                                    ? 'Social & Emotional Development'
                                                    : 'Language & Communication Development',
                                        ageGroup: ageSubGroup + ' Years',
                                        respondent: 'parent',
                                        date: new Date().toLocaleDateString(),
                                        language: language
                                    });
                                });
                            }}
                            className="bg-green-600 hover:bg-green-700 text-white"
                        >
                            <Download className="w-4 h-4 mr-2" />
                            {language === 'hi' ? 'रिपोर्ट डाउनलोड करें' : 'Download Result'}
                        </Button>

                        <Button onClick={() => setStep('questions')} variant="outline">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            {language === 'hi' ? 'प्रश्नों पर वापस जाएं' : 'Back to Questions'}
                        </Button>

                        <Button onClick={onBack} variant="ghost">
                            {language === 'hi' ? 'मुख्य मेनू' : 'Main Menu'}
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
