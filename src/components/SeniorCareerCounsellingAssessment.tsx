import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, ArrowRight, Download } from 'lucide-react';
import {
    seniorCareerCounsellingQuestions,
    calculateSeniorDomainScore,
    getSeniorBand,
    type SeniorQuestion
} from '@/data/seniorCareerCounsellingQuestions';

interface StudentInfo {
    studentName: string;
    grade: '11th Science' | '11th Commerce' | '11th Arts' | '12th Science' | '12th Commerce' | '12th Arts' | '';
    stream: 'Science (PCB)' | 'Science (PCM)' | 'Commerce' | 'Arts' | 'Vocational' | 'Not Decided' | '';
    parentName: string;
    studentWhatsApp: string;
    parentWhatsApp: string;
}

interface SeniorCareerCounsellingAssessmentProps {
    language: 'en' | 'hi';
    onBack: () => void;
}

export function SeniorCareerCounsellingAssessment({ language, onBack }: SeniorCareerCounsellingAssessmentProps) {
    const [step, setStep] = useState<'info' | 'questions' | 'report'>('info');
    const [studentInfo, setStudentInfo] = useState<StudentInfo>({
        studentName: '',
        grade: '',
        stream: '',
        parentName: '',
        studentWhatsApp: '',
        parentWhatsApp: ''
    });
    const [answers, setAnswers] = useState<{ [key: number]: string }>({});
    const topRef = useRef<HTMLDivElement>(null);

    const questions = seniorCareerCounsellingQuestions[language];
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

    const getCareerSuggestions = (stream: string, d3Percentage: number, answers: { [key: number]: string }) => {
        // Analyze key items for better suggestions
        const interestInHelping = (answers[61] === 'always' || answers[62] === 'always');
        const financialConcern = (answers[83] === 'always' || answers[84] === 'always');
        const confused = (answers[72] === 'always' || answers[73] === 'always');
        const openToAlternatives = (answers[87] === 'always' || answers[88] === 'always');

        if (language === 'hi') {
            if (stream.includes('Science')) {
                if (stream.includes('PCB') || interestInHelping) {
                    if (financialConcern) {
                        return [
                            { title: 'BSc नर्सिंग (सरकारी कॉलेज)', reason: 'लोगों की मदद + कम फीस', next: 'महाराष्ट्र के सरकारी नर्सिंग कॉलेज देखें' },
                            { title: 'BSc मेडिकल लैब टेक्नोलॉजी', reason: 'स्वास्थ्य क्षेत्र + व्यावहारिक', next: 'MLT डिप्लोमा या डिग्री कोर्स की जांच करें' },
                            { title: 'BSc साइकोलॉजी', reason: 'मानसिक स्वास्थ्य में रुचि', next: 'मुंबई/पुणे विश्वविद्यालय कॉलेज' }
                        ];
                    }
                    return [
                        { title: 'MBBS / BDS', reason: 'डॉक्टर बनने का सपना', next: 'NEET की तैयारी शुरू करें' },
                        { title: 'BSc नर्सिंग / पैरामेडिकल', reason: 'स्वास्थ्य सेवा क्षेत्र', next: 'विभिन्न पैरामेडिकल कोर्स देखें' },
                        { title: 'BSc बायोटेक्नोलॉजी', reason: 'विज्ञान अनुसंधान रुचि', next: 'अनुसंधान करियर विकल्प जानें' }
                    ];
                } else {
                    return [
                        { title: 'BE/BTech (कंप्यूटर/IT)', reason: 'गणित + तकनीक रुचि', next: 'JEE Main / MHT-CET की तैयारी' },
                        { title: 'BSc IT / BCA', reason: 'कोडिंग + सॉफ्टवेयर', next: 'प्रोग्रामिंग सीखना शुरू करें' },
                        { title: 'BE मैकेनिकल / सिविल', reason: 'इंजीनियरिंग कोर', next: 'महाराष्ट्र के सरकारी कॉलेज देखें' }
                    ];
                }
            } else if (stream.includes('Commerce')) {
                if (financialConcern) {
                    return [
                        { title: 'BCom (सामान्य)', reason: 'कम फीस + सरकारी नौकरी', next: 'स्थानीय कॉलेज + CA Foundation' },
                        { title: 'BAF (अकाउंटिंग)', reason: 'अकाउंट्स में रुचि', next: 'Tally / GST कोर्स जोड़ें' },
                        { title: 'बैंकिंग डिप्लोमा', reason: 'जल्दी नौकरी', next: 'बैंकिंग परीक्षा की तैयारी' }
                    ];
                }
                return [
                    { title: 'CA / CS / CMA', reason: 'उच्च कमाई + प्रतिष्ठा', next: 'Foundation परीक्षा के लिए पंजीकरण' },
                    { title: 'BBA / BMS', reason: 'प्रबंधन करियर', next: 'अच्छे BBA कॉलेज देखें' },
                    { title: 'BCom + डिजिटल मार्केटिंग', reason: 'आधुनिक कौशल', next: 'ऑनलाइन कोर्स शुरू करें' }
                ];
            } else if (stream.includes('Arts')) {
                return [
                    { title: 'BA साइकोलॉजी / सोशल वर्क', reason: 'लोगों की मदद करना', next: 'काउंसलिंग / NGO करियर' },
                    { title: 'BA मास मीडिया / पत्रकारिता', reason: 'संचार + रचनात्मकता', next: 'मीडिया कॉलेज देखें' },
                    { title: 'BA + LLB (5 साल)', reason: 'कानून करियर', next: 'CLAT / MH CET Law की तैयारी' }
                ];
            } else {
                if (openToAlternatives) {
                    return [
                        { title: 'पॉलिटेक्निक डिप्लोमा', reason: 'तकनीकी कौशल + जल्दी नौकरी', next: 'सरकारी पॉलिटेक्निक देखें' },
                        { title: 'ITI कोर्स', reason: 'व्यावहारिक प्रशिक्षण', next: 'इलेक्ट्रिशियन / फिटर / COPA' },
                        { title: 'डिजाइन / एनिमेशन डिप्लोमा', reason: 'रचनात्मक क्षेत्र', next: 'ग्राफिक्स / फैशन कोर्स' }
                    ];
                }
                return [
                    { title: 'अपनी रुचि खोजें', reason: 'अभी भी तय नहीं', next: 'करियर काउंसलिंग लें' },
                    { title: 'कौशल-आधारित कोर्स', reason: 'व्यावहारिक सीखना', next: 'विभिन्न डिप्लोमा देखें' },
                    { title: 'सामान्य डिग्री + कौशल', reason: 'लचीला विकल्प', next: 'BA/BCom + ऑनलाइन कोर्स' }
                ];
            }
        } else {
            if (stream.includes('Science')) {
                if (stream.includes('PCB') || interestInHelping) {
                    if (financialConcern) {
                        return [
                            { title: 'BSc Nursing (Govt College)', reason: 'Helping people + Low fees', next: 'Check Maharashtra govt nursing colleges' },
                            { title: 'BSc Medical Lab Technology', reason: 'Healthcare + Practical', next: 'Explore MLT diploma or degree courses' },
                            { title: 'BSc Psychology', reason: 'Mental health interest', next: 'Mumbai/Pune university colleges' }
                        ];
                    }
                    return [
                        { title: 'MBBS / BDS', reason: 'Doctor dream', next: 'Start NEET preparation' },
                        { title: 'BSc Nursing / Paramedical', reason: 'Healthcare sector', next: 'Explore various paramedical courses' },
                        { title: 'BSc Biotechnology', reason: 'Science research interest', next: 'Learn about research careers' }
                    ];
                } else {
                    return [
                        { title: 'BE/BTech (Computer/IT)', reason: 'Math + Tech interest', next: 'Prepare for JEE Main / MHT-CET' },
                        { title: 'BSc IT / BCA', reason: 'Coding + Software', next: 'Start learning programming' },
                        { title: 'BE Mechanical / Civil', reason: 'Core engineering', next: 'Check Maharashtra govt colleges' }
                    ];
                }
            } else if (stream.includes('Commerce')) {
                if (financialConcern) {
                    return [
                        { title: 'BCom (General)', reason: 'Low fees + Govt jobs', next: 'Local college + CA Foundation' },
                        { title: 'BAF (Accounting)', reason: 'Accounts interest', next: 'Add Tally / GST course' },
                        { title: 'Banking Diploma', reason: 'Quick job', next: 'Prepare for banking exams' }
                    ];
                }
                return [
                    { title: 'CA / CS / CMA', reason: 'High earning + Prestige', next: 'Register for Foundation exam' },
                    { title: 'BBA / BMS', reason: 'Management career', next: 'Check good BBA colleges' },
                    { title: 'BCom + Digital Marketing', reason: 'Modern skills', next: 'Start online courses' }
                ];
            } else if (stream.includes('Arts')) {
                return [
                    { title: 'BA Psychology / Social Work', reason: 'Helping people', next: 'Counselling / NGO careers' },
                    { title: 'BA Mass Media / Journalism', reason: 'Communication + Creativity', next: 'Check media colleges' },
                    { title: 'BA + LLB (5 years)', reason: 'Law career', next: 'Prepare for CLAT / MH CET Law' }
                ];
            } else {
                if (openToAlternatives) {
                    return [
                        { title: 'Polytechnic Diploma', reason: 'Technical skills + Quick job', next: 'Check govt polytechnics' },
                        { title: 'ITI Courses', reason: 'Practical training', next: 'Electrician / Fitter / COPA' },
                        { title: 'Design / Animation Diploma', reason: 'Creative field', next: 'Graphics / Fashion courses' }
                    ];
                }
                return [
                    { title: 'Find Your Interest', reason: 'Still undecided', next: 'Take career counselling' },
                    { title: 'Skill-Based Courses', reason: 'Practical learning', next: 'Explore various diplomas' },
                    { title: 'General Degree + Skills', reason: 'Flexible option', next: 'BA/BCom + online courses' }
                ];
            }
        }
    };

    const handleDownloadPDF = async () => {
        const scores = calculateSeniorDomainScore(answers);
        const domain1Band = getSeniorBand(scores.domain1Percentage);
        const domain2Band = getSeniorBand(scores.domain2Percentage);
        const domain3Band = getSeniorBand(scores.domain3Percentage);
        const careerSuggestions = getCareerSuggestions(studentInfo.stream, scores.domain3Percentage, answers);

        try {
            const module = await import('@/lib/generateSeniorCareerPDF');
            await module.generateSeniorCareerCounsellingPDF(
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
                                    {language === 'hi' ? 'नमस्ते! 🎓' : 'Hello! 🎓'}
                                </h2>
                                <p className="text-muted-foreground">
                                    {language === 'hi'
                                        ? 'पिछले 1-2 महीने में तुम्हें कैसा लग रहा है, बताओ। यह तुम्हारे करियर और पढ़ाई की योजना बनाने में मदद करेगा। सब कुछ गोपनीय रहेगा!'
                                        : 'Tell us how you feel in the last 1-2 months. This will help plan your career and studies. Everything is confidential!'}
                                </p>
                            </div>

                            <form onSubmit={handleInfoSubmit} className="space-y-6">
                                <div>
                                    <Label htmlFor="studentName">
                                        {language === 'hi' ? '1. अपना नाम बताइए' : '1. Your Name'}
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
                                        {language === 'hi' ? '2. अपनी कक्षा चुनिए' : '2. Select Your Class'}
                                    </Label>
                                    <RadioGroup
                                        value={studentInfo.grade}
                                        onValueChange={(value) => setStudentInfo(prev => ({ ...prev, grade: value as StudentInfo['grade'] }))}
                                        className="mt-2 space-y-2"
                                    >
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="11th Science" id="11sci" />
                                            <Label htmlFor="11sci" className="cursor-pointer">
                                                {language === 'hi' ? '11वीं विज्ञान' : '11th Science'}
                                            </Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="11th Commerce" id="11com" />
                                            <Label htmlFor="11com" className="cursor-pointer">
                                                {language === 'hi' ? '11वीं वाणिज्य' : '11th Commerce'}
                                            </Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="11th Arts" id="11arts" />
                                            <Label htmlFor="11arts" className="cursor-pointer">
                                                {language === 'hi' ? '11वीं कला' : '11th Arts'}
                                            </Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="12th Science" id="12sci" />
                                            <Label htmlFor="12sci" className="cursor-pointer">
                                                {language === 'hi' ? '12वीं विज्ञान' : '12th Science'}
                                            </Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="12th Commerce" id="12com" />
                                            <Label htmlFor="12com" className="cursor-pointer">
                                                {language === 'hi' ? '12वीं वाणिज्य' : '12th Commerce'}
                                            </Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="12th Arts" id="12arts" />
                                            <Label htmlFor="12arts" className="cursor-pointer">
                                                {language === 'hi' ? '12वीं कला' : '12th Arts'}
                                            </Label>
                                        </div>
                                    </RadioGroup>
                                </div>

                                <div>
                                    <Label>
                                        {language === 'hi' ? '3. अपनी स्ट्रीम चुनिए' : '3. Select Your Stream'}
                                    </Label>
                                    <RadioGroup
                                        value={studentInfo.stream}
                                        onValueChange={(value) => setStudentInfo(prev => ({ ...prev, stream: value as StudentInfo['stream'] }))}
                                        className="mt-2 space-y-2"
                                    >
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="Science (PCB)" id="pcb" />
                                            <Label htmlFor="pcb" className="cursor-pointer">
                                                {language === 'hi' ? 'विज्ञान (PCB - भौतिकी, रसायन, जीव)' : 'Science (PCB - Physics, Chemistry, Biology)'}
                                            </Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="Science (PCM)" id="pcm" />
                                            <Label htmlFor="pcm" className="cursor-pointer">
                                                {language === 'hi' ? 'विज्ञान (PCM - भौतिकी, रसायन, गणित)' : 'Science (PCM - Physics, Chemistry, Maths)'}
                                            </Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="Commerce" id="commerce" />
                                            <Label htmlFor="commerce" className="cursor-pointer">
                                                {language === 'hi' ? 'वाणिज्य' : 'Commerce'}
                                            </Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="Arts" id="arts" />
                                            <Label htmlFor="arts" className="cursor-pointer">
                                                {language === 'hi' ? 'कला' : 'Arts'}
                                            </Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="Vocational" id="vocational" />
                                            <Label htmlFor="vocational" className="cursor-pointer">
                                                {language === 'hi' ? 'व्यावसायिक' : 'Vocational'}
                                            </Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="Not Decided" id="notdecided" />
                                            <Label htmlFor="notdecided" className="cursor-pointer">
                                                {language === 'hi' ? 'तय नहीं किया' : 'Not Decided'}
                                            </Label>
                                        </div>
                                    </RadioGroup>
                                </div>

                                <div>
                                    <Label htmlFor="parentName">
                                        {language === 'hi' ? '4. माता-पिता या अभिभावक का नाम' : '4. Parent/Guardian Name'}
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
                                        {language === 'hi' ? '5. अपना व्हाट्सएप नंबर' : '5. Your WhatsApp Number'}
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
                                        {language === 'hi' ? '6. माता-पिता का व्हाट्सएप नंबर' : '6. Parent WhatsApp Number'}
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
                return domain === 1 ? 'पढ़ाई का बोझ और परीक्षा का दबाव' : domain === 2 ? 'भावनाएं, स्वास्थ्य और सहायता' : 'करियर स्पष्टता और पथ';
            }
            return domain === 1 ? 'Study Load & Exam Pressure' : domain === 2 ? 'Emotions, Health & Support' : 'Career Clarity & Path';
        };

        const getDomainIcon = (domain: number) => {
            return domain === 1 ? '📚' : domain === 2 ? '💪' : '🎯';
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
    const scores = calculateSeniorDomainScore(answers);
    const domain1Band = getSeniorBand(scores.domain1Percentage);
    const domain2Band = getSeniorBand(scores.domain2Percentage);
    const domain3Band = getSeniorBand(scores.domain3Percentage);

    const careerSuggestions = getCareerSuggestions(studentInfo.stream, scores.domain3Percentage, answers);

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
                                {language === 'hi' ? 'करियर मार्गदर्शन रिपोर्ट' : 'Career Guidance Report'}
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
                            <p className="text-sm text-muted-foreground">{language === 'hi' ? 'स्ट्रीम' : 'Stream'}</p>
                            <p className="font-semibold">{studentInfo.stream}</p>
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
                                    {language === 'hi' ? 'पढ़ाई का बोझ और परीक्षा का दबाव' : 'Study Load & Exam Pressure'}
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
                                    {language === 'hi' ? 'भावनाएं, स्वास्थ्य और सहायता' : 'Emotions, Health & Support'}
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
                                    {language === 'hi' ? 'करियर स्पष्टता और पथ' : 'Career Clarity & Path'}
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
                                        ? 'पढ़ाई - स्मार्ट टाइम टेबल बनाएं और फोन का उपयोग कम करें'
                                        : 'Study - Create smart timetable & reduce phone usage'}
                                </p>
                            </div>
                        )}
                        {scores.domain2Percentage >= 67 && (
                            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                                <p className="font-medium text-red-900">
                                    🔴 {language === 'hi'
                                        ? 'स्वास्थ्य - नींद की दिनचर्या सुधारें और तनाव प्रबंधन सीखें'
                                        : 'Health - Improve sleep routine & learn stress management'}
                                </p>
                            </div>
                        )}
                        {scores.domain3Percentage >= 67 && (
                            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                                <p className="font-medium text-red-900">
                                    🔴 {language === 'hi'
                                        ? 'करियर - काउंसलर से मिलें और विस्तृत करियर योजना बनाएं'
                                        : 'Career - Meet counselor & create detailed career plan'}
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
