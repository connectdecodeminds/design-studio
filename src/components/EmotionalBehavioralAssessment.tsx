import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, ArrowRight, Download } from 'lucide-react';
import {
    emotionalBehavioralQuestions,
    calculateEmotionalScore,
    getEmotionalBand,
    type EmotionalQuestion
} from '@/data/emotionalBehavioralQuestions';

interface EmotionalBehavioralAssessmentProps {
    language: 'en' | 'hi';
    ageGroup: '7-9' | '10-12';
    respondent: 'student' | 'parent';
    onBack: () => void;
}

export function EmotionalBehavioralAssessment({
    language,
    ageGroup,
    respondent,
    onBack
}: EmotionalBehavioralAssessmentProps) {
    const [step, setStep] = useState<'questions' | 'report'>('questions');
    const [answers, setAnswers] = useState<{ [key: number]: string }>({});
    const topRef = useRef<HTMLDivElement>(null);

    const questions = emotionalBehavioralQuestions[ageGroup][respondent][language];
    const totalQuestions = questions.length;
    const progress = (Object.keys(answers).length / totalQuestions) * 100;

    // Scroll to top when step changes
    useEffect(() => {
        topRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [step]);

    // Scroll to top on mount - Handled by step effect or PersonalSpace
    // Removed redundant useEffect to avoid double scrolling


    const handleAnswer = (questionId: number, answer: string) => {
        setAnswers(prev => ({
            ...prev,
            [questionId]: answer
        }));
    };

    const canSubmit = Object.keys(answers).length === totalQuestions;

    // Questions Screen
    if (step === 'questions') {
        return (
            <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/5 py-12 px-4" ref={topRef}>
                <div className="max-w-4xl mx-auto">
                    {/* Progress Header - Sticky */}
                    <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm pb-4 mb-6 border-b rounded-b-xl pt-2">
                        <div className="flex justify-between items-center mb-2">
                            <Button
                                onClick={onBack}
                                variant="ghost"
                                size="sm"
                                className="hover:bg-primary/10 text-primary hover:text-primary transition-colors"
                            >
                                <ArrowLeft className="w-4 h-4 mr-2" />
                                {language === 'hi' ? 'वापस जाएं' : 'Back'}
                            </Button>
                            <span className="text-sm text-muted-foreground">
                                {language === 'hi' ? 'प्रगति' : 'Progress'}: {Object.keys(answers).length} / {totalQuestions}
                            </span>
                            <span className="text-sm font-medium text-primary">
                                {Math.round(progress)}%
                            </span>
                        </div>
                        <Progress value={progress} className="h-2" />
                    </div>

                    {/* Header */}
                    <div className="mb-8 text-center">
                        <h2 className="font-serif text-3xl font-bold text-accent mb-3">
                            {language === 'hi' ? 'भावनात्मक और व्यवहार संबंधी मूल्यांकन' : 'Emotional and Behavioral Assessment'}
                        </h2>
                        <p className="text-muted-foreground mb-4">
                            {respondent === 'student'
                                ? (language === 'hi'
                                    ? `आयु ${ageGroup} - छात्र स्व-रिपोर्ट`
                                    : `Age ${ageGroup} - Student Self-Report`)
                                : (language === 'hi'
                                    ? `आयु ${ageGroup} - अभिभावक रिपोर्ट`
                                    : `Age ${ageGroup} - Parent Report`)}
                        </p>

                        {/* Instructions */}
                        <Card className="bg-primary/5 border-primary/20">
                            <CardContent className="p-4">
                                <p className="text-sm font-semibold mb-2">
                                    {language === 'hi' ? '📝 निर्देश:' : '📝 Instructions:'}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    {respondent === 'student'
                                        ? (language === 'hi'
                                            ? 'चुनें: 😊 कभी नहीं (0), 🙂 कभी-कभी (1), 😟 हमेशा (2). ईमानदार जवाब आपको बेहतर महसूस करने में मदद करते हैं!'
                                            : ageGroup === '7-9'
                                                ? 'Circle the face: 😊=Never (0), 🙂=Sometimes (1), 😟=Always (2). This helps us understand your feelings!'
                                                : 'Circle: Never (0), Sometimes (1), Always (2). Honest answers help you feel better!')
                                        : (language === 'hi'
                                            ? 'पिछले महीने अपने बच्चे के लिए: 0=कभी नहीं, 1=कभी-कभी, 2=हमेशा'
                                            : '0=Never, 1=Sometimes, 2=Always over last month for your child.')}
                                </p>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Questions List */}
                    <div className="space-y-6">
                        {questions.map((question, idx) => (
                            <Card key={question.id} className={answers[question.id] ? 'border-primary/20' : ''}>
                                <CardContent className="p-6">
                                    <div className="mb-4">
                                        <h3 className="font-semibold text-lg mb-3">
                                            {idx + 1}. {language === 'hi' ? question.textHi : question.text}
                                        </h3>
                                    </div>

                                    <RadioGroup
                                        value={answers[question.id] || ''}
                                        onValueChange={(value) => handleAnswer(question.id, value)}
                                        className="space-y-2"
                                    >
                                        <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-accent/5 cursor-pointer">
                                            <RadioGroupItem value="never" id={`q${question.id}-never`} />
                                            <Label htmlFor={`q${question.id}-never`} className="cursor-pointer flex-1 flex items-center gap-2">
                                                <span className="text-2xl">😊</span>
                                                <span>{language === 'hi' ? 'कभी नहीं' : 'Never'}</span>
                                            </Label>
                                        </div>
                                        <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-accent/5 cursor-pointer">
                                            <RadioGroupItem value="sometimes" id={`q${question.id}-sometimes`} />
                                            <Label htmlFor={`q${question.id}-sometimes`} className="cursor-pointer flex-1 flex items-center gap-2">
                                                <span className="text-2xl">🙂</span>
                                                <span>{language === 'hi' ? 'कभी-कभी' : 'Sometimes'}</span>
                                            </Label>
                                        </div>
                                        <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-accent/5 cursor-pointer">
                                            <RadioGroupItem value="always" id={`q${question.id}-always`} />
                                            <Label htmlFor={`q${question.id}-always`} className="cursor-pointer flex-1 flex items-center gap-2">
                                                <span className="text-2xl">😟</span>
                                                <span>{language === 'hi' ? 'हमेशा' : 'Always'}</span>
                                            </Label>
                                        </div>
                                    </RadioGroup>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/* Submit Button */}
                    <div className="sticky bottom-0 bg-background/95 backdrop-blur-sm border-t pt-6 mt-8">
                        <Card>
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-semibold">
                                            {canSubmit
                                                ? (language === 'hi' ? '✅ सभी प्रश्नों के उत्तर दिए गए!' : '✅ All questions answered!')
                                                : (language === 'hi'
                                                    ? `⚠️ कृपया ${totalQuestions - Object.keys(answers).length} बाकी प्रश्नों के उत्तर दें`
                                                    : `⚠️ Please answer ${totalQuestions - Object.keys(answers).length} remaining questions`)}
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            {Object.keys(answers).length} / {totalQuestions} {language === 'hi' ? 'पूर्ण' : 'completed'}
                                        </p>
                                    </div>
                                    <Button
                                        onClick={() => setStep('report')}
                                        disabled={!canSubmit}
                                        className="btn-primary"
                                        size="lg"
                                    >
                                        {language === 'hi' ? 'रिपोर्ट देखें' : 'View Report'}
                                        <ArrowRight className="w-4 h-4 ml-2" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        );
    }

    // Report Screen
    const totalScore = calculateEmotionalScore(answers);
    const bandInfo = getEmotionalBand(totalScore, ageGroup, respondent);
    const maxScore = ageGroup === '7-9' ? 50 : 54;
    const scorePercentage = (totalScore / maxScore) * 100;

    return (
        <div className="max-w-4xl mx-auto space-y-6" ref={topRef}>
            {/* Header */}
            <Card>
                <CardContent className="p-6">
                    <div className="text-center">
                        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <span className="text-4xl">🧠</span>
                        </div>
                        <h2 className="font-serif text-2xl font-bold text-accent mb-2">
                            {language === 'hi' ? 'भावनात्मक और व्यवहार रिपोर्ट' : 'Emotional and Behavioral Report'}
                        </h2>
                        <p className="text-muted-foreground">
                            {respondent === 'student'
                                ? (language === 'hi' ? `छात्र (आयु ${ageGroup})` : `Student (Age ${ageGroup})`)
                                : (language === 'hi' ? `अभिभावक रिपोर्ट (आयु ${ageGroup})` : `Parent Report (Age ${ageGroup})`)}
                        </p>
                    </div>
                </CardContent>
            </Card>

            {/* Score Summary */}
            <Card>
                <CardContent className="p-6">
                    <h3 className="font-serif text-xl font-bold text-accent mb-4">
                        {language === 'hi' ? '📊 स्कोर सारांश' : '📊 Score Summary'}
                    </h3>

                    <div className="space-y-4">
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-sm font-medium">{language === 'hi' ? 'कुल स्कोर' : 'Total Score'}</span>
                                <span className="text-2xl font-bold text-primary">{totalScore} / {maxScore}</span>
                            </div>
                            <Progress value={scorePercentage} className="h-3" />
                        </div>

                        <div className={`p-4 rounded-lg border-2 ${bandInfo.level === 'Low' ? 'bg-green-50 border-green-200' :
                            bandInfo.level === 'Medium' ? 'bg-yellow-50 border-yellow-200' :
                                'bg-red-50 border-red-200'
                            }`}>
                            <div className="flex items-center gap-3 mb-2">
                                <span className="text-3xl">{bandInfo.color}</span>
                                <div>
                                    <h4 className="font-bold text-lg">
                                        {language === 'hi' ? bandInfo.levelHi : bandInfo.level} {language === 'hi' ? 'स्तर' : 'Level'}
                                    </h4>
                                    <p className="text-sm text-muted-foreground">
                                        {language === 'hi' ? 'रेंज' : 'Range'}: {bandInfo.range}
                                    </p>
                                </div>
                            </div>
                            <p className="text-sm font-medium mb-2">
                                {language === 'hi' ? bandInfo.bandHi : bandInfo.band}
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Recommended Actions */}
            <Card>
                <CardContent className="p-6">
                    <h3 className="font-serif text-xl font-bold text-accent mb-4">
                        {language === 'hi' ? '💡 अनुशंसित कार्रवाई' : '💡 Recommended Action'}
                    </h3>

                    <div className="space-y-4">
                        <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                            <p className="font-semibold mb-2">
                                {language === 'hi' ? '🎯 अगला कदम:' : '🎯 Next Steps:'}
                            </p>
                            <p className="text-sm">
                                {language === 'hi' ? bandInfo.actionHi : bandInfo.action}
                            </p>
                        </div>

                        {bandInfo.level === 'High' && (
                            <div className="p-4 bg-red-50 border-2 border-red-200 rounded-lg">
                                <p className="font-bold text-red-900 mb-2">
                                    {language === 'hi' ? '⚠️ महत्वपूर्ण नोट' : '⚠️ Important Note'}
                                </p>
                                <p className="text-sm text-red-800">
                                    {language === 'hi'
                                        ? 'यह स्कोर चिंता के उच्च स्तर का संकेत देता है। कृपया जल्द से जल्द पेशेवर मानसिक स्वास्थ्य सहायता प्राप्त करें।'
                                        : 'This score indicates a high level of concern. Please seek professional mental health support as soon as possible.'}
                                </p>
                            </div>
                        )}

                        {bandInfo.level === 'Medium' && (
                            <div className="p-4 bg-yellow-50 border-2 border-yellow-200 rounded-lg">
                                <p className="font-bold text-yellow-900 mb-2">
                                    {language === 'hi' ? '💛 सहायक सुझाव' : '💛 Helpful Tips'}
                                </p>
                                <ul className="text-sm text-yellow-800 space-y-1 list-disc list-inside">
                                    <li>{language === 'hi' ? 'नियमित परामर्श सत्र' : 'Regular counselling sessions'}</li>
                                    <li>{language === 'hi' ? 'भावना पहचान अभ्यास' : 'Emotion identification exercises'}</li>
                                    <li>{language === 'hi' ? 'शांत होने की तकनीकें' : 'Calming techniques practice'}</li>
                                    <li>{language === 'hi' ? 'परिवार के साथ संवाद' : 'Family communication'}</li>
                                </ul>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>

            {/* Contact Info */}
            <Card>
                <CardContent className="p-6">
                    <h3 className="font-serif text-xl font-bold text-accent mb-4">
                        {language === 'hi' ? '📞 सहायता संपर्क' : '📞 Support Contact'}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                        {language === 'hi'
                            ? 'किसी भी प्रश्न या चिंता के लिए, कृपया हमसे संपर्क करें:'
                            : 'For any questions or concerns, please contact us:'}
                    </p>
                    <p className="font-semibold">
                        WhatsApp: +919882421008
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                        {language === 'hi'
                            ? 'हम आपकी और आपके बच्चे की भलाई के लिए यहां हैं।'
                            : 'We are here to support you and your child\'s wellbeing.'}
                    </p>
                </CardContent>
            </Card>

            {/* Download Report Button */}
            <div className="flex justify-center mb-4">
                <Button
                    onClick={() => {
                        import('@/lib/generateAssessmentPDF').then(module => {
                            module.generateAssessmentPDF({
                                score: totalScore,
                                maxScore: maxScore,
                                bandInfo: bandInfo,
                                category: 'Emotional & Behavioral',
                                ageGroup: ageGroup,
                                respondent: respondent,
                                date: new Date().toLocaleDateString(),
                                language: language
                            });
                        });
                    }}
                    className="w-full md:w-auto bg-green-600 hover:bg-green-700 text-white"
                    size="lg"
                >
                    <Download className="w-4 h-4 mr-2" />
                    {language === 'hi' ? 'रिपोर्ट डाउनलोड करें' : 'Download Report'}
                </Button>
            </div>

            {/* Back Button */}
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
