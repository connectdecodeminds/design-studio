import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, ArrowRight, Download } from 'lucide-react';
import {
    careerCounsellingQuestions,
    calculateDomainScore,
    getBand,
    type Question
} from '@/data/careerCounsellingQuestions';

interface StudentInfo {
    studentName: string;
    grade: '9th CBSE' | '10th CBSE' | '9th Maharashtra Board' | '10th Maharashtra Board' | '';
    parentName: string;
    studentWhatsApp: string;
    parentWhatsApp: string;
}

interface CareerCounsellingAssessmentProps {
    language: 'en' | 'hi';
    onBack: () => void;
}

export function CareerCounsellingAssessment({ language, onBack }: CareerCounsellingAssessmentProps) {
    const [step, setStep] = useState<'info' | 'questions' | 'report'>('info');
    const [studentInfo, setStudentInfo] = useState<StudentInfo>({
        studentName: '',
        grade: '',
        parentName: '',
        studentWhatsApp: '',
        parentWhatsApp: ''
    });
    const [answers, setAnswers] = useState<{ [key: number]: string }>({});
    const topRef = useRef<HTMLDivElement>(null);

    const questions = careerCounsellingQuestions[language];
    const progress = ((Object.keys(answers).length) / 90) * 100;

    // Scroll to top when component mounts or step changes
    useEffect(() => {
        topRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [step]);

    const handleInfoSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (Object.values(studentInfo).every(val => val !== '')) {
            setStep('questions');
        }
    };

    const handleAnswer = (questionId: number, answer: string) => {
        setAnswers(prev => ({
            ...prev,
            [questionId]: answer
        }));
    };

    const getCareerSuggestions = (d3Percentage: number) => {
        if (language === 'hi') {
            if (d3Percentage >= 67) {
                return [
                    { title: 'विज्ञान धारा (PCB)', reason: 'मदद करना पसंद - डॉक्टर/नर्सिंग', next: 'स्थानीय मेडिकल कॉलेज जाएं' },
                    { title: 'वाणिज्य (ACCT)', reason: 'व्यावहारिक + तुरंत कमाई', next: 'माता-पिता-बच्चे धारा चर्चा' },
                    { title: 'IT डिप्लोमा (वेब)', reason: 'कंप्यूटर रुचि + रचनात्मक', next: 'मुफ्त महाराष्ट्र कौशल परीक्षण' }
                ];
            } else if (d3Percentage >= 34) {
                return [
                    { title: 'विज्ञान धारा (PCM)', reason: 'इंजीनियरिंग संभावनाएं', next: 'कोचिंग केंद्र परामर्श' },
                    { title: 'वाणिज्य (बैंकिंग)', reason: 'स्थिर करियर विकल्प', next: 'करियर गाइडेंस केंद्र' },
                    { title: 'पॉलिटेक्निक', reason: 'तकनीकी कौशल', next: 'सरकारी पॉलिटेक्निक जाएं' }
                ];
            } else {
                return [
                    { title: 'अपनी पसंद की धारा', reason: 'आपकी स्पष्ट दिशा है', next: 'अपनी रुचियों पर ध्यान दें' },
                    { title: 'कला धारा', reason: 'रचनात्मक क्षेत्र', next: 'डिजाइन/मीडिया कोर्स देखें' },
                    { title: 'मिश्रित धाराएं', reason: 'लचीलापन', next: 'विभिन्न विकल्प एक्सप्लोर करें' }
                ];
            }
        } else {
            if (d3Percentage >= 67) {
                return [
                    { title: 'Science Stream (PCB)', reason: 'Likes helping - Doctor/Nursing', next: 'Visit local medical college' },
                    { title: 'Commerce (ACCT)', reason: 'Practical + immediate earning', next: 'Parent-child stream talk' },
                    { title: 'IT Diploma (Web)', reason: 'Computer interest + creative', next: 'Free Maharashtra skill test' }
                ];
            } else if (d3Percentage >= 34) {
                return [
                    { title: 'Science Stream (PCM)', reason: 'Engineering possibilities', next: 'Coaching center consultation' },
                    { title: 'Commerce (Banking)', reason: 'Stable career option', next: 'Career guidance center' },
                    { title: 'Polytechnic', reason: 'Technical skills', next: 'Visit Government Polytechnic' }
                ];
            } else {
                return [
                    { title: 'Your Choice Stream', reason: 'You have clear direction', next: 'Focus on your interests' },
                    { title: 'Arts Stream', reason: 'Creative fields', next: 'Explore Design/Media courses' },
                    { title: 'Mixed Streams', reason: 'Flexibility', next: 'Explore various options' }
                ];
            }
        }
    };

    const handleDownloadPDF = async () => {
        const scores = calculateDomainScore(answers);
        const domain1Band = getBand(scores.domain1Percentage);
        const domain2Band = getBand(scores.domain2Percentage);
        const domain3Band = getBand(scores.domain3Percentage);
        const careerSuggestions = getCareerSuggestions(scores.domain3Percentage);

        try {
            const module = await import('@/lib/generateCareerPDF');
            await module.generateCareerCounsellingPDF(
                studentInfo,
                scores,
                domain1Band,
                domain2Band,
                domain3Band,
                careerSuggestions as any,
                language
            );
        } catch (error) {
            console.error('Error generating PDF:', error);
            alert(language === 'hi'
                ? 'पीडीएफ बनाने में त्रुटि। कृपया पुनः प्रयास करें।'
                : 'Error generating PDF. Please try again.');
        }
    };

    // Info Collection Screen
    if (step === 'info') {
        return (
            <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/5 py-12 px-4" ref={topRef}>
                <div className="max-w-2xl mx-auto">
                    <Button
                        onClick={onBack}
                        variant="ghost"
                        className="mb-8 hover:bg-primary/10 text-primary hover:text-primary transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        {language === 'hi' ? 'वापस जाएं' : 'Back'}
                    </Button>

                    <Card>
                        <CardContent className="p-8">
                            <div className="text-center mb-8">
                                <h2 className="font-serif text-3xl font-bold text-accent mb-3">
                                    {language === 'hi' ? 'नमस्ते दोस्त! 😊' : 'Hi friend! 😊'}
                                </h2>
                                <p className="text-muted-foreground">
                                    {language === 'hi'
                                        ? 'पिछले 1-2 महीने में तुम्हें कैसा लग रहा है, वो बता दो। कोई सही-गलत जवाब नहीं है। ये तुम्हारे काउंसलर को तुम्हारी पढ़ाई आसान बनाने और भविष्य के सपनों को साफ करने में मदद करेगा। सब कुछ निजी और सुरक्षित रहेगा!'
                                        : 'Tell how you feel in the last 1-2 months. No right or wrong answers. This helps your counselor make studies easier and future dreams clearer. All private!'}
                                </p>
                            </div>

                            <form onSubmit={handleInfoSubmit} className="space-y-6">
                                <div>
                                    <Label htmlFor="studentName">
                                        {language === 'hi' ? 'अपना नाम बताइए' : '1. Your Name'}
                                    </Label>
                                    <Input
                                        id="studentName"
                                        value={studentInfo.studentName}
                                        onChange={(e) => setStudentInfo(prev => ({ ...prev, studentName: e.target.value }))}
                                        required
                                        className="mt-1"
                                    />
                                </div>

                                <div>
                                    <Label>
                                        {language === 'hi' ? 'अपना कक्षा चुनिए' : '2. Select Your Class'}
                                    </Label>
                                    <RadioGroup
                                        value={studentInfo.grade}
                                        onValueChange={(value) => setStudentInfo(prev => ({ ...prev, grade: value as StudentInfo['grade'] }))}
                                        className="mt-2 space-y-2"
                                    >
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="9th CBSE" id="9cbse" />
                                            <Label htmlFor="9cbse" className="cursor-pointer">
                                                {language === 'hi' ? '9वीं CBSE' : '9th CBSE'}
                                            </Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="10th CBSE" id="10cbse" />
                                            <Label htmlFor="10cbse" className="cursor-pointer">
                                                {language === 'hi' ? '10वीं CBSE' : '10th CBSE'}
                                            </Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="9th Maharashtra Board" id="9mh" />
                                            <Label htmlFor="9mh" className="cursor-pointer">
                                                {language === 'hi' ? '9वीं महाराष्ट्र बोर्ड' : '9th Maharashtra Board'}
                                            </Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="10th Maharashtra Board" id="10mh" />
                                            <Label htmlFor="10mh" className="cursor-pointer">
                                                {language === 'hi' ? '10वीं महाराष्ट्र बोर्ड' : '10th Maharashtra Board'}
                                            </Label>
                                        </div>
                                    </RadioGroup>
                                </div>

                                <div>
                                    <Label htmlFor="parentName">
                                        {language === 'hi' ? 'माता-पिता या अभिभावक का नाम बताइए' : '3. Parent/Guardian Name'}
                                    </Label>
                                    <Input
                                        id="parentName"
                                        value={studentInfo.parentName}
                                        onChange={(e) => setStudentInfo(prev => ({ ...prev, parentName: e.target.value }))}
                                        required
                                        className="mt-1"
                                    />
                                </div>

                                <div>
                                    <Label htmlFor="studentWhatsApp">
                                        {language === 'hi' ? 'अपना व्हाट्सएप नंबर लिखिए' : '4. Your WhatsApp Number'}
                                    </Label>
                                    <Input
                                        id="studentWhatsApp"
                                        type="tel"
                                        value={studentInfo.studentWhatsApp}
                                        onChange={(e) => setStudentInfo(prev => ({ ...prev, studentWhatsApp: e.target.value }))}
                                        required
                                        className="mt-1"
                                        placeholder={language === 'hi' ? '98765-43210' : '98765-43210'}
                                    />
                                </div>

                                <div>
                                    <Label htmlFor="parentWhatsApp">
                                        {language === 'hi' ? 'माता-पिता का व्हाट्सएप नंबर लिखिए' : '5. Parent WhatsApp Number'}
                                    </Label>
                                    <Input
                                        id="parentWhatsApp"
                                        type="tel"
                                        value={studentInfo.parentWhatsApp}
                                        onChange={(e) => setStudentInfo(prev => ({ ...prev, parentWhatsApp: e.target.value }))}
                                        required
                                        className="mt-1"
                                        placeholder={language === 'hi' ? '98765-43210' : '98765-43210'}
                                    />
                                </div>

                                <Button type="submit" className="w-full btn-primary" size="lg">
                                    {language === 'hi' ? 'टेस्ट शुरू करें' : 'Start Test'}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        );
    }

    // Questions Screen
    const [currentSection, setCurrentSection] = useState(1);

    if (step === 'questions') {
        const getDomainName = (domain: number) => {
            if (language === 'hi') {
                return domain === 1 ? 'पढ़ाई की परेशानियाँ' : domain === 2 ? 'तनाव और भावनाएँ' : 'जीवन और भविष्य की समस्याएँ';
            }
            return domain === 1 ? 'Study Challenges' : domain === 2 ? 'Worry and Feelings' : 'Life and Dream Problems';
        };

        const getDomainIcon = (domain: number) => {
            return domain === 1 ? '📚' : domain === 2 ? '😰' : '🎯';
        };

        // Filter questions for current section only
        const currentQuestions = questions.filter(q => q.domain === currentSection);
        const sectionTotal = currentQuestions.length;
        const sectionAnswered = currentQuestions.filter(q => answers[q.id]).length;
        const isSectionComplete = sectionAnswered === sectionTotal;

        const handleNextSection = () => {
            if (currentSection < 3) {
                setCurrentSection(prev => prev + 1);
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                setStep('report');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        };

        const handlePreviousSection = () => {
            if (currentSection > 1) {
                setCurrentSection(prev => prev - 1);
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                setStep('info');
            }
        };

        return (
            <div className="max-w-4xl mx-auto pb-8" ref={topRef}>
                {/* Progress Header - Sticky */}
                <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm pb-4 mb-6 border-b shadow-sm">
                    <div className="flex justify-between items-center mb-2">
                        <Button onClick={handlePreviousSection} variant="ghost" size="sm">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            {language === 'hi' ? 'वापस जाएं' : 'Back'}
                        </Button>
                        <div className="flex flex-col items-end">
                            <span className="text-sm text-muted-foreground">
                                {language === 'hi' ? 'खंड' : 'Section'} {currentSection} / 3
                            </span>
                            <span className="text-xs font-medium text-primary">
                                {Math.round(progress)}% {language === 'hi' ? 'पूर्ण' : 'Complete'}
                            </span>
                        </div>
                    </div>
                    <Progress value={progress} className="h-2" />
                </div>

                {/* Section Header */}
                <div className="mb-8 text-center bg-accent/5 p-6 rounded-2xl border border-accent/10">
                    <div className="text-5xl mb-4">{getDomainIcon(currentSection)}</div>
                    <h2 className="font-serif text-3xl font-bold text-accent mb-2">
                        {getDomainName(currentSection)}
                    </h2>
                    <p className="text-muted-foreground">
                        {language === 'hi' ? 'कृपया सभी प्रश्नों को ध्यान से पढ़ें और उत्तर दें' : 'Please read and answer all questions carefully'} • {sectionTotal} {language === 'hi' ? 'प्रश्न' : 'Questions'}
                    </p>
                </div>

                <div className="space-y-6">
                    {currentQuestions.map((question, idx) => (
                        <Card key={question.id} className={`${answers[question.id] ? 'border-primary/40 bg-primary/5' : 'hover:border-primary/20'} transition-all duration-300`}>
                            <CardContent className="p-6">
                                <div className="mb-4">
                                    <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                                        {question.subdomain}
                                    </div>
                                    <h3 className="font-semibold text-lg mb-3 leading-relaxed">
                                        {(currentSection - 1) * 30 + (idx + 1)}. {question.text}
                                    </h3>
                                </div>

                                <RadioGroup
                                    value={answers[question.id] || ''}
                                    onValueChange={(value) => handleAnswer(question.id, value)}
                                    className="space-y-2"
                                >
                                    {question.responseType === 'always-never' ? (
                                        <>
                                            <div className={`flex items-center space-x-3 p-4 border rounded-xl cursor-pointer transition-all ${answers[question.id] === 'always' ? 'bg-primary text-primary-foreground border-primary shadow-md' : 'hover:bg-accent/5'}`}>
                                                <RadioGroupItem value="always" id={`q${question.id}-always`} className="data-[state=checked]:bg-white data-[state=checked]:text-primary" />
                                                <Label htmlFor={`q${question.id}-always`} className="cursor-pointer flex-1 font-medium">
                                                    {language === 'hi' ? 'हमेशा' : 'Always'}
                                                </Label>
                                            </div>
                                            <div className={`flex items-center space-x-3 p-4 border rounded-xl cursor-pointer transition-all ${answers[question.id] === 'sometimes' ? 'bg-primary text-primary-foreground border-primary shadow-md' : 'hover:bg-accent/5'}`}>
                                                <RadioGroupItem value="sometimes" id={`q${question.id}-sometimes`} className="data-[state=checked]:bg-white data-[state=checked]:text-primary" />
                                                <Label htmlFor={`q${question.id}-sometimes`} className="cursor-pointer flex-1 font-medium">
                                                    {language === 'hi' ? 'कभी-कभी' : 'Sometimes'}
                                                </Label>
                                            </div>
                                            <div className={`flex items-center space-x-3 p-4 border rounded-xl cursor-pointer transition-all ${answers[question.id] === 'never' ? 'bg-primary text-primary-foreground border-primary shadow-md' : 'hover:bg-accent/5'}`}>
                                                <RadioGroupItem value="never" id={`q${question.id}-never`} className="data-[state=checked]:bg-white data-[state=checked]:text-primary" />
                                                <Label htmlFor={`q${question.id}-never`} className="cursor-pointer flex-1 font-medium">
                                                    {language === 'hi' ? 'कभी नहीं' : 'Never'}
                                                </Label>
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <div className={`flex items-center space-x-3 p-4 border rounded-xl cursor-pointer transition-all ${answers[question.id] === 'yes' ? 'bg-primary text-primary-foreground border-primary shadow-md' : 'hover:bg-accent/5'}`}>
                                                <RadioGroupItem value="yes" id={`q${question.id}-yes`} className="data-[state=checked]:bg-white data-[state=checked]:text-primary" />
                                                <Label htmlFor={`q${question.id}-yes`} className="cursor-pointer flex-1 font-medium">
                                                    {language === 'hi' ? 'हाँ' : 'Yes'}
                                                </Label>
                                            </div>
                                            <div className={`flex items-center space-x-3 p-4 border rounded-xl cursor-pointer transition-all ${answers[question.id] === 'no' ? 'bg-primary text-primary-foreground border-primary shadow-md' : 'hover:bg-accent/5'}`}>
                                                <RadioGroupItem value="no" id={`q${question.id}-no`} className="data-[state=checked]:bg-white data-[state=checked]:text-primary" />
                                                <Label htmlFor={`q${question.id}-no`} className="cursor-pointer flex-1 font-medium">
                                                    {language === 'hi' ? 'नहीं' : 'No'}
                                                </Label>
                                            </div>
                                        </>
                                    )}
                                </RadioGroup>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Navigation Footer */}
                <div className="sticky bottom-0 bg-background/95 backdrop-blur-md border-t pt-6 mt-8 pb-4">
                    <Card className="border-none shadow-lg bg-card/80">
                        <CardContent className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
                            <div className="text-center md:text-left">
                                {!isSectionComplete ? (
                                    <p className="text-sm font-medium text-amber-600 animate-pulse">
                                        ⚠️ {language === 'hi'
                                            ? `कृपया आगे बढ़ने से पहले ${sectionTotal - sectionAnswered} और प्रश्नों के उत्तर दें`
                                            : `Please answer ${sectionTotal - sectionAnswered} remaining questions to proceed`}
                                    </p>
                                ) : (
                                    <p className="text-sm font-medium text-green-600">
                                        ✅ {language === 'hi' ? 'खंड पूर्ण! आप आगे बढ़ सकते हैं' : 'Section Complete! You can proceed.'}
                                    </p>
                                )}
                            </div>
                            <div className="flex gap-4 w-full md:w-auto">
                                <Button
                                    onClick={handlePreviousSection}
                                    variant="outline"
                                    className="flex-1 md:flex-none"
                                >
                                    <ArrowLeft className="w-4 h-4 mr-2" />
                                    {language === 'hi' ? 'पीछे' : 'Back'}
                                </Button>
                                <Button
                                    onClick={handleNextSection}
                                    disabled={!isSectionComplete}
                                    className="flex-1 md:flex-none btn-primary"
                                    size="lg"
                                >
                                    {currentSection < 3
                                        ? (language === 'hi' ? 'अगला खंड' : 'Next Section')
                                        : (language === 'hi' ? 'रिपोर्ट देखें' : 'View Report')}
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        );
    }

    // Report Screen
    const scores = calculateDomainScore(answers);
    const domain1Band = getBand(scores.domain1Percentage);
    const domain2Band = getBand(scores.domain2Percentage);
    const domain3Band = getBand(scores.domain3Percentage);


    const careerSuggestions = getCareerSuggestions(scores.domain3Percentage);

    return (
        <div className="max-w-4xl mx-auto space-y-6" ref={topRef}>
            {/* Header with Logo Placeholder */}
            <Card>
                <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-2">
                                <span className="text-2xl">🎯</span>
                            </div>
                            <h1 className="font-serif text-2xl font-bold text-accent">
                                {language === 'hi' ? 'छात्र कल्याण रिपोर्ट' : 'Student Wellness Report'}
                            </h1>
                        </div>
                        <Button onClick={handleDownloadPDF} className="btn-primary">
                            <Download className="w-4 h-4 mr-2" />
                            {language === 'hi' ? 'पीडीएफ डाउनलोड करें' : 'Download PDF'}
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Student Info */}
            <Card>
                <CardContent className="p-6">
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <p className="text-sm text-muted-foreground">{language === 'hi' ? 'छात्र' : 'Student'}</p>
                            <p className="font-semibold">{studentInfo.studentName}</p>
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">{language === 'hi' ? 'कक्षा' : 'Class'}</p>
                            <p className="font-semibold">{studentInfo.grade}</p>
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">{language === 'hi' ? 'अभिभावक' : 'Parent/Guardian'}</p>
                            <p className="font-semibold">{studentInfo.parentName}</p>
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">{language === 'hi' ? 'तारीख' : 'Date'}</p>
                            <p className="font-semibold">{new Date().toLocaleDateString()}</p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Domain Scores */}
            <Card>
                <CardContent className="p-6">
                    <h2 className="font-serif text-xl font-bold text-accent mb-4">
                        {language === 'hi' ? '📊 आपके स्कोर' : '📊 Your Scores'}
                    </h2>

                    <div className="space-y-4">
                        {/* Domain 1 */}
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-medium">
                                    {language === 'hi' ? 'पढ़ाई की परेशानियाँ' : 'Study Challenges'}
                                </span>
                                <span className="text-2xl">{domain1Band.color}</span>
                            </div>
                            <Progress value={scores.domain1Percentage} className="h-3" />
                            <p className="text-sm text-muted-foreground mt-1">
                                {scores.domain1Percentage}% - {domain1Band.band}
                            </p>
                        </div>

                        {/* Domain 2 */}
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-medium">
                                    {language === 'hi' ? 'तनाव और भावनाएँ' : 'Worry & Feelings'}
                                </span>
                                <span className="text-2xl">{domain2Band.color}</span>
                            </div>
                            <Progress value={scores.domain2Percentage} className="h-3" />
                            <p className="text-sm text-muted-foreground mt-1">
                                {scores.domain2Percentage}% - {domain2Band.band}
                            </p>
                        </div>

                        {/* Domain 3 */}
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-medium">
                                    {language === 'hi' ? 'जीवन और भविष्य' : 'Life & Dreams'}
                                </span>
                                <span className="text-2xl">{domain3Band.color}</span>
                            </div>
                            <Progress value={scores.domain3Percentage} className="h-3" />
                            <p className="text-sm text-muted-foreground mt-1">
                                {scores.domain3Percentage}% - {domain3Band.band}
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Career Suggestions */}
            <Card>
                <CardContent className="p-6">
                    <h2 className="font-serif text-xl font-bold text-accent mb-4">
                        {language === 'hi' ? '🏆 आपके लिए करियर सुझाव' : '🏆 Career Suggestions for You'}
                    </h2>

                    <div className="space-y-4">
                        {careerSuggestions.map((suggestion, index) => (
                            <div key={index} className="p-4 border rounded-lg bg-accent/5">
                                <h3 className="font-semibold text-lg mb-2">
                                    {index + 1}️⃣ {suggestion.title}
                                </h3>
                                <p className="text-sm text-muted-foreground mb-1">
                                    <strong>{language === 'hi' ? 'क्यों?' : 'Why?'}</strong> {suggestion.reason}
                                </p>
                                <p className="text-sm text-primary">
                                    <strong>{language === 'hi' ? 'अगला कदम:' : 'Next Step:'}</strong> {suggestion.next}
                                </p>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Action Items */}
            <Card>
                <CardContent className="p-6">
                    <h2 className="font-serif text-xl font-bold text-accent mb-4">
                        {language === 'hi' ? '🚨 तुरंत कार्रवाई' : '🚨 Immediate Actions'}
                    </h2>

                    <div className="space-y-3">
                        {scores.domain1Percentage >= 67 && (
                            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                                <p className="font-medium text-red-900">
                                    🔴 {language === 'hi'
                                        ? 'पढ़ाई - फोन से दूर 30 मिनट रखें और दैनिक दिनचर्या बनाएं'
                                        : 'Study - Keep phone away for 30 mins & create daily routine'}
                                </p>
                            </div>
                        )}
                        {scores.domain2Percentage >= 67 && (
                            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                                <p className="font-medium text-red-900">
                                    🔴 {language === 'hi'
                                        ? 'तनाव - 5 मिनट की सांस लेने की तकनीक सीखें'
                                        : 'Worry - Learn 5-min breathing technique'}
                                </p>
                            </div>
                        )}
                        {scores.domain3Percentage >= 67 && (
                            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                                <p className="font-medium text-red-900">
                                    🔴 {language === 'hi'
                                        ? 'करियर - माता-पिता के साथ अपेक्षाएं साझा करें'
                                        : 'Career - Share expectations with parents'}
                                </p>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>

            {/* Contact Info */}
            <Card>
                <CardContent className="p-6">
                    <p className="text-sm text-muted-foreground">
                        {language === 'hi'
                            ? `छात्र व्हाट्सएप: ${studentInfo.studentWhatsApp} | अभिभावक व्हाट्सएप: ${studentInfo.parentWhatsApp}`
                            : `Student WhatsApp: ${studentInfo.studentWhatsApp} | Parent WhatsApp: ${studentInfo.parentWhatsApp}`}
                    </p>
                </CardContent>
            </Card>

            <div className="flex justify-center gap-4">
                <Button onClick={() => setStep('questions')} variant="outline" size="lg">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    {language === 'hi' ? 'प्रश्नों पर वापस जाएं' : 'Back to Questions'}
                </Button>
                <Button onClick={onBack} variant="ghost" size="lg">
                    {language === 'hi' ? 'मुख्य मेनू पर वापस जाएं' : 'Back to Main Menu'}
                </Button>
            </div>
        </div>
    );
}
