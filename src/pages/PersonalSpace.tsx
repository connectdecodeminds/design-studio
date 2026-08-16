import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Brain, BookOpen, ArrowLeft, LogOut } from "lucide-react";
import { useTranslation } from "react-i18next";
import { CareerCounsellingAssessment } from "@/components/CareerCounsellingAssessment";
import { SeniorCareerCounsellingAssessment } from "@/components/SeniorCareerCounsellingAssessment";
import { StreamSelectionAssessment } from "@/components/StreamSelectionAssessment";
import { EmotionalBehavioralAssessment } from "@/components/EmotionalBehavioralAssessment";
import { AcademicStressAssessment } from "@/components/AcademicStressAssessment";
import { FamilyDigitalAssessment } from "@/components/FamilyDigitalAssessment";
import { EarlyChildhoodAssessment } from "@/components/EarlyChildhoodAssessment";
import { HCAF2030Assessment } from "@/components/HCAF2030Assessment";
import { useToast } from "@/hooks/use-toast";

type AgeGroup = "7-9" | "10-12" | "9-10" | null;
type RespondentType = "student" | "parent" | null;
type TestType = "emotional-behavioral" | "academic-stress" | "family-digital" | null;

export default function PersonalSpace() {
    const [testCategory, setTestCategory] = useState<string | null>(null);
    const [ageGroup, setAgeGroup] = useState<AgeGroup>(null);
    const [respondentType, setRespondentType] = useState<RespondentType>(null);
    const [testType, setTestType] = useState<TestType>(null);

    const { i18n } = useTranslation();
    const language = i18n.language === 'hi' ? 'hi' : 'en';
    const assessmentRef = useRef<HTMLDivElement>(null);
    const navigate = useNavigate();
    const { toast } = useToast();

    // Authentication check temporarily disabled
    // useEffect(() => {
    //     const isAuthenticated = localStorage.getItem("isAuthenticated");
    //     if (!isAuthenticated) {
    //         toast({
    //             title: "Authentication Required",
    //             description: "Please login to access Personal Space",
    //             variant: "destructive",
    //         });
    //         navigate("/login");
    //     }
    // }, [navigate, toast]);

    const handleLogout = () => {
        localStorage.removeItem("isAuthenticated");
        localStorage.removeItem("userEmail");
        localStorage.removeItem("userName");
        toast({
            title: "Logged Out",
            description: "You have been successfully logged out",
        });
        navigate("/login");
    };

    const handleReset = () => {
        setTestCategory(null);
        setAgeGroup(null);
        setRespondentType(null);
        setTestType(null);
        // Scroll to assessment section smoothly
        assessmentRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    // Scroll to assessment section when component mounts or when testCategory changes to null
    useEffect(() => {
        if (testCategory === null) {
            // Optional: Don't scroll on initial mount if at top
        } else {
            assessmentRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [testCategory]);

    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            <Header />

            {/* Hero Section */}
            <section className="relative py-20 md:py-32 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-white to-secondary/10" />

                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-bl from-accent/5 to-transparent -z-10" />
                <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-gradient-to-tr from-primary/5 to-transparent -z-10 rounded-full blur-3xl" />

                <div className="container mx-auto px-4 relative z-10">
                    {/* Logout Button - Hidden per user request */}
                    {/* <div className="absolute top-0 right-4 md:right-8">
                        <Button
                            onClick={handleLogout}
                            variant="outline"
                            size="sm"
                            className="rounded-full border-2 border-border/50 hover:border-destructive hover:bg-destructive hover:text-white transition-all duration-300 shadow-sm"
                        >
                            <LogOut className="w-4 h-4 mr-2" />
                            {language === 'hi' ? 'लॉग आउट' : 'Logout'}
                        </Button>
                    </div> */}

                    <div className="text-center max-w-4xl mx-auto">
                        <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-primary/20 text-primary text-sm font-semibold shadow-sm animate-fade-in">
                            {language === 'hi' ? 'आत्म-खोज की यात्रा' : 'Journey to Self-Discovery'}
                        </div>
                        <h1 className="font-serif text-4xl md:text-5xl lg:text-7xl font-bold text-accent mb-6 animate-fade-in-up tracking-tight leading-tight">
                            {language === 'hi' ? 'व्यक्तिगत स्थान' : 'Personal Space'}
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mt-2">
                                {language === 'hi' ? 'आपका सुरक्षित दायरा' : 'Your Safe Haven'}
                            </span>
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-in-up-delay">
                            {language === 'hi'
                                ? 'बच्चों में शैक्षणिक तनाव और भावनात्मक स्वास्थ्य को समझने के लिए एक सुरक्षित स्थान। यह मूल्यांकन चुनौतियों की पहचान करने और सहायता के लिए मार्गदर्शन प्रदान करने में मदद करता है।'
                                : 'A scientifically designed space to understand academic stress, emotional health, and developmental milestones in children.'}
                        </p>
                    </div>
                </div>
            </section>

            {/* Assessment Section */}
            <section ref={assessmentRef} className="py-12 md:py-20 relative">
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-6xl mx-auto">

                        {!testCategory ? (
                            // Main Category Selection
                            <div className="space-y-12">
                                <div className="text-center">
                                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-accent mb-4">
                                        {language === 'hi' ? 'एक मूल्यांकन प्रकार चुनें' : 'Choose an Assessment Type'}
                                    </h2>
                                    <div className="w-24 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6" />

                                    {/* Language Toggle - Floating Style */}
                                    <div className="inline-flex bg-white p-1.5 rounded-full shadow-md border border-border/50">
                                        <button
                                            onClick={() => i18n.changeLanguage('en')}
                                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${language === 'en' ? 'bg-primary text-white shadow-sm' : 'text-muted-foreground hover:text-accent'}`}
                                        >
                                            English
                                        </button>
                                        <button
                                            onClick={() => i18n.changeLanguage('hi')}
                                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${language === 'hi' ? 'bg-primary text-white shadow-sm' : 'text-muted-foreground hover:text-accent'}`}
                                        >
                                            हिंदी
                                        </button>
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {/* Early Childhood Development Card */}
                                    <Card
                                        className="h-full border border-border/40 hover:border-orange-500/30 transition-all duration-500 cursor-pointer group hover:shadow-2xl hover:-translate-y-2 rounded-3xl bg-white/80 backdrop-blur-sm overflow-hidden"
                                        onClick={() => {
                                            setTestCategory('early-childhood');
                                            setAgeGroup(null);
                                        }}
                                    >
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-bl-full -z-10 transition-transform group-hover:scale-150 duration-700" />

                                        <CardContent className="p-8 h-full flex flex-col items-center text-center relative z-10">
                                            <div className="w-24 h-24 rounded-2xl bg-orange-50 flex items-center justify-center mb-8 group-hover:bg-orange-500 transition-colors duration-500 shadow-inner group-hover:shadow-lg group-hover:rotate-3">
                                                <span className="text-5xl group-hover:scale-110 transition-transform duration-300">👶</span>
                                            </div>
                                            <h3 className="font-serif text-2xl font-bold text-accent mb-4 group-hover:text-orange-600 transition-colors">
                                                {language === 'hi' ? 'प्रारंभिक बचपन विकास' : 'Early Childhood Development'}
                                            </h3>
                                            <p className="text-muted-foreground leading-relaxed flex-grow">
                                                {language === 'hi'
                                                    ? '2-6 वर्ष की आयु के बच्चों के लिए विकासात्मक मील के पत्थर (शारीरिक, सामाजिक, संज्ञानात्मक) का आकलन।'
                                                    : 'Assess developmental milestones (Physical, Social, Cognitive) for children aged 2-6 years.'}
                                            </p>
                                            <div className="mt-8 px-4 py-2 bg-orange-100/50 text-orange-700 rounded-full text-sm font-semibold group-hover:bg-orange-100 transition-colors">
                                                {language === 'hi' ? 'आयु: 2-6 वर्ष' : 'Age: 2-6 Years'}
                                            </div>
                                        </CardContent>
                                    </Card>

                                    {/* Personal Counselling Card */}
                                    <Card
                                        className="h-full border border-border/40 hover:border-primary/30 transition-all duration-500 cursor-pointer group hover:shadow-2xl hover:-translate-y-2 rounded-3xl bg-white/80 backdrop-blur-sm overflow-hidden"
                                        onClick={() => {
                                            setTestCategory('personal-counselling');
                                            setAgeGroup(null);
                                        }}
                                    >
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10 transition-transform group-hover:scale-150 duration-700" />

                                        <CardContent className="p-8 h-full flex flex-col items-center text-center relative z-10">
                                            <div className="w-24 h-24 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 group-hover:bg-primary transition-colors duration-500 shadow-inner group-hover:shadow-lg group-hover:rotate-3">
                                                <Brain className="w-12 h-12 text-primary group-hover:text-white transition-colors duration-300" />
                                            </div>
                                            <h3 className="font-serif text-2xl font-bold text-accent mb-4 group-hover:text-primary transition-colors">
                                                {language === 'hi' ? 'व्यक्तिगत परामर्श' : 'Personal Counselling'}
                                            </h3>
                                            <p className="text-muted-foreground leading-relaxed flex-grow">
                                                {language === 'hi'
                                                    ? 'शैक्षणिक तनाव, पारिवारिक गतिशीलता, भावनात्मक स्वास्थ्य और सामाजिक चुनौतियों के लिए व्यापक मूल्यांकन।'
                                                    : 'Comprehensive assessments for Academic Stress, Family Dynamics, Emotional Health, and Social Challenges.'}
                                            </p>
                                            <div className="mt-8 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold group-hover:bg-primary/20 transition-colors">
                                                {language === 'hi' ? 'आयु: 7-12 वर्ष' : 'Age: 7-12 Years'}
                                            </div>
                                        </CardContent>
                                    </Card>

                                    {/* Career Counselling Card */}
                                    <Card
                                        className="h-full border border-border/40 hover:border-secondary/30 transition-all duration-500 cursor-pointer group hover:shadow-2xl hover:-translate-y-2 rounded-3xl bg-white/80 backdrop-blur-sm overflow-hidden"
                                        onClick={() => {
                                            setTestCategory('career-counselling');
                                            setAgeGroup('9-10');
                                        }}
                                    >
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-bl-full -z-10 transition-transform group-hover:scale-150 duration-700" />

                                        <CardContent className="p-8 h-full flex flex-col items-center text-center relative z-10">
                                            <div className="w-24 h-24 rounded-2xl bg-secondary/10 flex items-center justify-center mb-8 group-hover:bg-secondary transition-colors duration-500 shadow-inner group-hover:shadow-lg group-hover:rotate-3">
                                                <BookOpen className="w-12 h-12 text-secondary group-hover:text-white transition-colors duration-300" />
                                            </div>
                                            <h3 className="font-serif text-2xl font-bold text-accent mb-4 group-hover:text-secondary transition-colors">
                                                {language === 'hi' ? 'करियर काउंसलिंग' : 'Career Counselling'}
                                            </h3>
                                            <p className="text-muted-foreground leading-relaxed flex-grow">
                                                {language === 'hi'
                                                    ? 'कक्षा 9-10 के छात्रों के लिए अध्ययन चुनौतियों, भविष्य की चिंता और लाइफ पथ का विशेष मूल्यांकन।'
                                                    : 'Specialized assessments for Study Challenges, Future Worry, and Life Path for Class 9-10 students.'}
                                            </p>
                                            <div className="mt-8 px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-semibold group-hover:bg-secondary/20 transition-colors">
                                                {language === 'hi' ? 'कक्षा: 9-10' : 'Class: 9-10'}
                                            </div>
                                        </CardContent>
                                    </Card>

                                    {/* Senior Career Counselling Card */}
                                    <Card
                                        className="h-full border border-border/40 hover:border-purple-500/30 transition-all duration-500 cursor-pointer group hover:shadow-2xl hover:-translate-y-2 rounded-3xl bg-white/80 backdrop-blur-sm overflow-hidden"
                                        onClick={() => {
                                            setTestCategory('senior-career-counselling');
                                        }}
                                    >
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-bl-full -z-10 transition-transform group-hover:scale-150 duration-700" />

                                        <CardContent className="p-8 h-full flex flex-col items-center text-center relative z-10">
                                            <div className="w-24 h-24 rounded-2xl bg-purple-50 flex items-center justify-center mb-8 group-hover:bg-purple-500 transition-colors duration-500 shadow-inner group-hover:shadow-lg group-hover:rotate-3">
                                                <span className="text-5xl group-hover:scale-110 transition-transform duration-300">🎓</span>
                                            </div>
                                            <h3 className="font-serif text-2xl font-bold text-accent mb-4 group-hover:text-purple-600 transition-colors">
                                                {language === 'hi' ? 'प्री-यूनिवर्सिटी करियर काउंसलिंग' : 'Pre-University Career Counseling'}
                                            </h3>
                                            <p className="text-muted-foreground leading-relaxed flex-grow">
                                                {language === 'hi'
                                                    ? 'कक्षा 11-12 के छात्रों के लिए पढ़ाई का बोझ, भावनात्मक स्वास्थ्य और करियर स्पष्टता का गहन मूल्यांकन।'
                                                    : 'In-depth assessment of Study Load, Emotional Health, and Career Clarity for Class 11-12 students.'}
                                            </p>
                                            <div className="mt-8 px-4 py-2 bg-purple-100/50 text-purple-700 rounded-full text-sm font-semibold group-hover:bg-purple-100 transition-colors">
                                                {language === 'hi' ? 'कक्षा: 11-12' : 'Class: 11-12'}
                                            </div>
                                        </CardContent>
                                    </Card>

                                    {/* Stream Selection Card - NEW */}
                                    <Card
                                        className="h-full border border-border/40 hover:border-cyan-500/30 transition-all duration-500 cursor-pointer group hover:shadow-2xl hover:-translate-y-2 rounded-3xl bg-white/80 backdrop-blur-sm overflow-hidden"
                                        onClick={() => {
                                            setTestCategory('stream-selection');
                                        }}
                                    >
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-bl-full -z-10 transition-transform group-hover:scale-150 duration-700" />

                                        <CardContent className="p-8 h-full flex flex-col items-center text-center relative z-10">
                                            <div className="w-24 h-24 rounded-2xl bg-cyan-50 flex items-center justify-center mb-8 group-hover:bg-cyan-500 transition-colors duration-500 shadow-inner group-hover:shadow-lg group-hover:rotate-3">
                                                <span className="text-5xl group-hover:scale-110 transition-transform duration-300">🎯</span>
                                            </div>
                                            <h3 className="font-serif text-2xl font-bold text-accent mb-4 group-hover:text-cyan-600 transition-colors">
                                                {language === 'hi' ? '10वीं के बाद अपना आदर्श करियर पथ खोजें' : 'Discover your Career Stream after 10th'}
                                            </h3>
                                            <p className="text-muted-foreground leading-relaxed flex-grow">
                                                {language === 'hi'
                                                    ? 'विज्ञान, वाणिज्य या कला - पता लगाएं कि कौन सी धारा आपकी ताकत और करियर लक्ष्यों के लिए सबसे उपयुक्त है।'
                                                    : 'Science, Commerce or Arts - Discover which stream best suits your strengths and career goals.'}
                                            </p>
                                            <div className="mt-8 px-4 py-2 bg-cyan-100/50 text-cyan-700 rounded-full text-sm font-semibold group-hover:bg-cyan-100 transition-colors">
                                                {language === 'hi' ? 'कक्षा: 10वीं' : 'Class: 10th'}
                                            </div>
                                        </CardContent>
                                    </Card>

                                    {/* HCAF 2030 Card - NEW */}
                                    <Card
                                        className="h-full border border-border/40 hover:border-green-500/30 transition-all duration-500 cursor-pointer group hover:shadow-2xl hover:-translate-y-2 rounded-3xl bg-white/80 backdrop-blur-sm overflow-hidden"
                                        onClick={() => {
                                            setTestCategory('hcaf-2030');
                                        }}
                                    >
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 rounded-bl-full -z-10 transition-transform group-hover:scale-150 duration-700" />
                                        <CardContent className="p-8 h-full flex flex-col items-center text-center relative z-10">
                                            <div className="w-24 h-24 rounded-2xl bg-green-50 flex items-center justify-center mb-8 group-hover:bg-green-500 transition-colors duration-500 shadow-inner group-hover:shadow-lg group-hover:rotate-3">
                                                <span className="text-5xl group-hover:scale-110 transition-transform duration-300">🚀</span>
                                            </div>
                                            <h3 className="font-serif text-2xl font-bold text-accent mb-4 group-hover:text-green-600 transition-colors">
                                                {language === 'hi' ? '12वीं के बाद अपना आदर्श करियर पथ खोजें' : 'Discover your ideal Career path after 12th'}
                                            </h3>
                                            <p className="text-muted-foreground leading-relaxed flex-grow">
                                                {language === 'hi'
                                                    ? 'सिर्फ एक और करियर टेस्ट नहीं। हम देखते हैं कि आप 2030 की अर्थव्यवस्था में कहां फिट होते हैं'
                                                    : 'Not just another career test. We look for where you fit in the economy of 2030.'}
                                            </p>
                                            <div className="mt-8 px-4 py-2 bg-green-100/50 text-green-700 rounded-full text-sm font-semibold group-hover:bg-green-100 transition-colors">
                                                {language === 'hi' ? '17-24 वर्ष' : 'Age: 17-24 Years'}
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>
                            </div>
                        ) : testCategory === 'early-childhood' ? (
                            <EarlyChildhoodAssessment
                                language={language}
                                onBack={handleReset}
                            />
                        ) : testCategory === 'career-counselling' ? (
                            // Career Counselling Assessment
                            <CareerCounsellingAssessment
                                language={language}
                                onBack={handleReset}
                            />
                        ) : testCategory === 'senior-career-counselling' ? (
                            // Senior Career Counselling Assessment (11th-12th)
                            <SeniorCareerCounsellingAssessment
                                language={language}
                                onBack={handleReset}
                            />
                        ) : testCategory === 'stream-selection' ? (
                            // Stream Selection Assessment (10th STD)
                            <StreamSelectionAssessment
                                language={language}
                                onBack={handleReset}
                            />
                        ) : testCategory === 'hcaf-2030' ? (
                            // HCAF 2030 Assessment (12th+)
                            <HCAF2030Assessment
                                language={language}
                                onBack={handleReset}
                            />
                        ) : testCategory === 'personal-counselling' ? (
                            // Personal Counselling - Age Selection First
                            ageGroup === null ? (
                                <div className="max-w-4xl mx-auto animate-fade-in-up">
                                    <div className="text-center mb-16">
                                        <h2 className="font-serif text-3xl md:text-5xl font-bold text-accent mb-6">
                                            {language === 'hi' ? 'आयु समूह चुनें' : 'Select Age Group'}
                                        </h2>
                                        <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-6" />
                                        <p className="text-lg text-muted-foreground">
                                            {language === 'hi'
                                                ? 'कृपया बच्चे की आयु सीमा चुनें'
                                                : 'Please select the age range of the child to proceed'}
                                        </p>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
                                        <Card
                                            className="group border border-border/50 hover:border-primary/50 transition-all duration-500 cursor-pointer hover:shadow-2xl hover:-translate-y-2 rounded-3xl bg-white overflow-hidden"
                                            onClick={() => setAgeGroup('7-9')}
                                        >
                                            <CardContent className="p-10 text-center h-full flex flex-col justify-center relative">
                                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-transparent transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                                                <div className="w-24 h-24 rounded-full bg-primary/5 flex items-center justify-center mx-auto mb-8 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                                    <span className="text-5xl">🧸</span>
                                                </div>
                                                <h3 className="font-serif text-3xl font-bold text-accent mb-3 group-hover:text-primary transition-colors">
                                                    {language === 'hi' ? 'आयु 7-9 वर्ष' : 'Age 7-9 Years'}
                                                </h3>
                                                <p className="text-muted-foreground text-lg">
                                                    {language === 'hi' ? 'प्रारंभिक बचपन का विकास' : 'Early childhood development'}
                                                </p>
                                            </CardContent>
                                        </Card>

                                        <Card
                                            className="group border border-border/50 hover:border-secondary/50 transition-all duration-500 cursor-pointer hover:shadow-2xl hover:-translate-y-2 rounded-3xl bg-white overflow-hidden"
                                            onClick={() => setAgeGroup('10-12')}
                                        >
                                            <CardContent className="p-10 text-center h-full flex flex-col justify-center relative">
                                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-secondary to-transparent transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                                                <div className="w-24 h-24 rounded-full bg-secondary/5 flex items-center justify-center mx-auto mb-8 group-hover:bg-secondary group-hover:text-white transition-all duration-300">
                                                    <span className="text-5xl">🎒</span>
                                                </div>
                                                <h3 className="font-serif text-3xl font-bold text-accent mb-3 group-hover:text-secondary transition-colors">
                                                    {language === 'hi' ? 'आयु 10-12 वर्ष' : 'Age 10-12 Years'}
                                                </h3>
                                                <p className="text-muted-foreground text-lg">
                                                    {language === 'hi' ? 'पूर्व-किशोरावस्था और परिवर्तन' : 'Pre-adolescence & transition'}
                                                </p>
                                            </CardContent>
                                        </Card>
                                    </div>

                                    <div className="mt-12 text-center">
                                        <Button
                                            onClick={handleReset}
                                            variant="outline"
                                            size="lg"
                                            className="rounded-full px-8 border-2 hover:bg-accent hover:text-white transition-all"
                                        >
                                            <ArrowLeft className="w-4 h-4 mr-2" />
                                            {language === 'hi' ? 'वापस जाएं' : 'Go Back'}
                                        </Button>
                                    </div>
                                </div>
                            ) : testType === null ? (
                                // Select Test Type First
                                <div className="max-w-6xl mx-auto animate-fade-in-up">
                                    <div className="text-center mb-16">
                                        <div className="inline-block px-4 py-1 bg-accent/5 rounded-full text-accent font-semibold mb-4 text-sm">
                                            {language === 'hi' ? `चयनित आयु समूह: ${ageGroup}` : `Selected Age Group: ${ageGroup}`}
                                        </div>
                                        <h2 className="font-serif text-3xl md:text-5xl font-bold text-accent mb-6">
                                            {language === 'hi' ? 'व्यक्तिगत परामर्श' : 'Personal Counselling'}
                                        </h2>
                                        <p className="text-lg text-muted-foreground mb-2">
                                            {language === 'hi'
                                                ? 'कृपया एक परीक्षण प्रकार चुनें जो आपकी आवश्यकताओं के अनुरूप हो:'
                                                : 'Please select a test type that matches your needs:'}
                                        </p>
                                    </div>

                                    <div className="grid md:grid-cols-3 gap-8">
                                        {/* Emotional & Behavioral Test */}
                                        <Card
                                            className="h-full border border-border/50 hover:border-primary/50 transition-all duration-500 cursor-pointer group hover:shadow-2xl hover:-translate-y-2 rounded-3xl bg-white overflow-hidden flex flex-col"
                                            onClick={() => setTestType('emotional-behavioral')}
                                        >
                                            <CardContent className="p-8 flex-grow flex flex-col items-center text-center">
                                                <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm">
                                                    <span className="text-4xl">🧠</span>
                                                </div>
                                                <h3 className="font-serif text-2xl font-bold text-accent mb-4 group-hover:text-primary transition-colors">
                                                    {language === 'hi' ? 'भावनात्मक और व्यवहार' : 'Emotional & Behavioral'}
                                                </h3>
                                                <p className="text-muted-foreground leading-relaxed text-sm flex-grow">
                                                    {language === 'hi'
                                                        ? 'चिंता, मनोदशा, आत्म-सम्मान, क्रोध नियंत्रण और व्यवहार संबंधी चुनौतियों का आकलन'
                                                        : 'Assesses anxiety, mood, self-esteem, anger regulation, and behavioral challenges'}
                                                </p>
                                                <div className="mt-6 w-full pt-6 border-t border-border/50 flex justify-between items-center text-sm font-medium text-primary">
                                                    <span>{language === 'hi' ? 'समय: 10 मिनट' : 'Time: 10 mins'}</span>
                                                    <span className="bg-primary/10 px-3 py-1 rounded-full">
                                                        {ageGroup === '7-9' ? '25' : '27'} {language === 'hi' ? 'प्रश्न' : 'Qns'}
                                                    </span>
                                                </div>
                                            </CardContent>
                                        </Card>

                                        {/* Academic Stress Test */}
                                        <Card
                                            className="h-full border border-border/50 hover:border-secondary/50 transition-all duration-500 cursor-pointer group hover:shadow-2xl hover:-translate-y-2 rounded-3xl bg-white overflow-hidden flex flex-col"
                                            onClick={() => setTestType('academic-stress')}
                                        >
                                            <CardContent className="p-8 flex-grow flex flex-col items-center text-center">
                                                <div className="w-20 h-20 rounded-2xl bg-secondary/10 flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:text-white transition-all duration-500 shadow-sm">
                                                    <span className="text-4xl">📚</span>
                                                </div>
                                                <h3 className="font-serif text-2xl font-bold text-accent mb-4 group-hover:text-secondary transition-colors">
                                                    {language === 'hi' ? 'शैक्षणिक तनाव और आदतें' : 'Academic Stress & Habits'}
                                                </h3>
                                                <p className="text-muted-foreground leading-relaxed text-sm flex-grow">
                                                    {language === 'hi'
                                                        ? 'परीक्षा चिंता, होमवर्क तनाव, अध्ययन कौशल और शैक्षणिक प्रदर्शन का मूल्यांकन'
                                                        : 'Evaluates test anxiety, homework stress, study skills, and academic performance'}
                                                </p>
                                                <div className="mt-6 w-full pt-6 border-t border-border/50 flex justify-between items-center text-sm font-medium text-secondary">
                                                    <span>{language === 'hi' ? 'समय: 10 मिनट' : 'Time: 10 mins'}</span>
                                                    <span className="bg-secondary/10 px-3 py-1 rounded-full">
                                                        {ageGroup === '7-9' ? '25' : '28'} {language === 'hi' ? 'प्रश्न' : 'Qns'}
                                                    </span>
                                                </div>
                                            </CardContent>
                                        </Card>

                                        {/* Family Health & Digital Challenges Test */}
                                        <Card
                                            className="h-full border border-border/50 hover:border-purple-500/50 transition-all duration-500 cursor-pointer group hover:shadow-2xl hover:-translate-y-2 rounded-3xl bg-white overflow-hidden flex flex-col"
                                            onClick={() => setTestType('family-digital')}
                                        >
                                            <CardContent className="p-8 flex-grow flex flex-col items-center text-center">
                                                <div className="w-20 h-20 rounded-2xl bg-purple-100 flex items-center justify-center mb-6 group-hover:bg-purple-600 group-hover:text-white transition-all duration-500 shadow-sm">
                                                    <span className="text-4xl">👨‍👩‍👧‍👦</span>
                                                </div>
                                                <h3 className="font-serif text-2xl font-bold text-accent mb-4 group-hover:text-purple-600 transition-colors">
                                                    {language === 'hi' ? 'पारिवारिक स्वास्थ्य और डिजिटल' : 'Family Health & Digital'}
                                                </h3>
                                                <p className="text-muted-foreground leading-relaxed text-sm flex-grow">
                                                    {language === 'hi'
                                                        ? 'घर की गतिशीलता, शारीरिक भलाई और स्क्रीन की आदतों पर प्रभाव का मूल्यांकन'
                                                        : 'Assesses home dynamics, physical well-being, and screen habits impact'}
                                                </p>
                                                <div className="mt-6 w-full pt-6 border-t border-border/50 flex justify-between items-center text-sm font-medium text-purple-600">
                                                    <span>{language === 'hi' ? 'समय: 10 मिनट' : 'Time: 10 mins'}</span>
                                                    <span className="bg-purple-100 px-3 py-1 rounded-full">
                                                        25 {language === 'hi' ? 'प्रश्न' : 'Questions'}
                                                    </span>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </div>

                                    <div className="mt-12 text-center">
                                        <Button
                                            onClick={() => setTestCategory(null)}
                                            variant="outline"
                                            size="lg"
                                            className="rounded-full px-8 border-2 hover:bg-accent hover:text-white transition-all"
                                        >
                                            <ArrowLeft className="w-4 h-4 mr-2" />
                                            {language === 'hi' ? 'वापस जाएं' : 'Go Back'}
                                        </Button>
                                    </div>
                                </div>
                            ) : respondentType === null ? (
                                // Select Respondent Type
                                <div className="max-w-4xl mx-auto animate-fade-in-up">
                                    <div className="text-center mb-16">
                                        <div className="inline-block px-4 py-1 bg-accent/5 rounded-full text-accent font-semibold mb-4 text-sm">
                                            {testType === 'emotional-behavioral'
                                                ? (language === 'hi' ? 'चयनित: भावनात्मक और व्यवहार' : 'Selected: Emotional & Behavioral')
                                                : testType === 'academic-stress'
                                                    ? (language === 'hi' ? 'चयनित: शैक्षणिक तनाव' : 'Selected: Academic Stress')
                                                    : (language === 'hi' ? 'चयनित: पारिवारिक और डिजिटल' : 'Selected: Family & Digital')}
                                        </div>
                                        <h2 className="font-serif text-3xl md:text-5xl font-bold text-accent mb-6">
                                            {language === 'hi' ? 'कौन जवाब देगा?' : 'Who is responding?'}
                                        </h2>
                                        <p className="text-lg text-muted-foreground mb-2">
                                            {language === 'hi' ? `आयु समूह: ${ageGroup}` : `Age Group: ${ageGroup}`}
                                        </p>
                                        <p className="text-muted-foreground">
                                            {language === 'hi'
                                                ? 'कृपया चुनें कि कौन यह मूल्यांकन पूरा करेगा:'
                                                : 'Please select who will complete this assessment:'}
                                        </p>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
                                        {/* Student Card */}
                                        <Card
                                            className="group border border-border/50 hover:border-primary/50 transition-all duration-500 cursor-pointer hover:shadow-2xl hover:-translate-y-2 rounded-3xl bg-white overflow-hidden"
                                            onClick={() => setRespondentType('student')}
                                        >
                                            <CardContent className="p-10 text-center h-full flex flex-col justify-center relative">
                                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-transparent transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                                                <div className="w-24 h-24 rounded-full bg-primary/5 flex items-center justify-center mx-auto mb-8 group-hover:bg-primary transition-all duration-500 shadow-inner group-hover:shadow-lg">
                                                    <span className="text-5xl group-hover:scale-110 transition-transform duration-300">👦</span>
                                                </div>
                                                <h3 className="font-serif text-2xl font-bold text-accent mb-4 group-hover:text-primary transition-colors">
                                                    {language === 'hi' ? 'छात्र (स्वयं)' : 'Student (Self)'}
                                                </h3>
                                                <p className="text-muted-foreground leading-relaxed flex-grow text-lg mb-4">
                                                    {language === 'hi'
                                                        ? 'मैं प्रश्नों का उत्तर स्वयं दूंगा।'
                                                        : 'I will answer the questions myself.'}
                                                </p>
                                                <div className="text-sm text-primary font-medium bg-primary/5 py-2 px-4 rounded-full inline-block">
                                                    {language === 'hi' ? 'छात्रों के लिए अनुशंसित' : 'Recommended for students'}
                                                </div>
                                            </CardContent>
                                        </Card>

                                        {/* Parent Card */}
                                        <Card
                                            className="group border border-border/50 hover:border-secondary/50 transition-all duration-500 cursor-pointer hover:shadow-2xl hover:-translate-y-2 rounded-3xl bg-white overflow-hidden"
                                            onClick={() => setRespondentType('parent')}
                                        >
                                            <CardContent className="p-10 text-center h-full flex flex-col justify-center relative">
                                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-secondary to-transparent transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                                                <div className="w-24 h-24 rounded-full bg-secondary/5 flex items-center justify-center mx-auto mb-8 group-hover:bg-secondary transition-all duration-500 shadow-inner group-hover:shadow-lg">
                                                    <span className="text-5xl group-hover:scale-110 transition-transform duration-300">👨‍👩‍👧</span>
                                                </div>
                                                <h3 className="font-serif text-2xl font-bold text-accent mb-4 group-hover:text-secondary transition-colors">
                                                    {language === 'hi' ? 'माता-पिता / अभिभावक' : 'Parent / Guardian'}
                                                </h3>
                                                <p className="text-muted-foreground leading-relaxed flex-grow text-lg mb-4">
                                                    {language === 'hi'
                                                        ? 'मैं अपने बच्चे के लिए उत्तर दूंगा।'
                                                        : 'I will answer for my child.'}
                                                </p>
                                                <div className="text-sm text-secondary font-medium bg-secondary/5 py-2 px-4 rounded-full inline-block">
                                                    {language === 'hi' ? 'अवलोकन के लिए' : 'For observational report'}
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </div>

                                    <div className="mt-12 text-center">
                                        <Button
                                            onClick={() => setTestType(null)}
                                            variant="outline"
                                            size="lg"
                                            className="rounded-full px-8 border-2 hover:bg-accent hover:text-white transition-all"
                                        >
                                            <ArrowLeft className="w-4 h-4 mr-2" />
                                            {language === 'hi' ? 'वापस जाएं' : 'Go Back'}
                                        </Button>
                                    </div>
                                </div>
                            ) : (
                                // Show the appropriate assessment based on testType
                                <div className="animate-fade-in-up">
                                    {testType === 'emotional-behavioral' ? (
                                        <EmotionalBehavioralAssessment
                                            language={language}
                                            ageGroup={ageGroup as '7-9' | '10-12'}
                                            respondent={respondentType as 'student' | 'parent'}
                                            onBack={handleReset}
                                        />
                                    ) : testType === 'academic-stress' ? (
                                        <AcademicStressAssessment
                                            language={language}
                                            ageGroup={ageGroup as '7-9' | '10-12'}
                                            respondent={respondentType as 'student' | 'parent'}
                                            onBack={handleReset}
                                        />
                                    ) : (
                                        <FamilyDigitalAssessment
                                            language={language}
                                            ageGroup={ageGroup as '7-9' | '10-12'}
                                            respondent={respondentType as 'student' | 'parent'}
                                            onBack={handleReset}
                                        />
                                    )}
                                </div>
                            )
                        ) : null}

                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
