import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, GraduationCap, TrendingUp, Palette, Download } from 'lucide-react';
import {
    scienceStreamQuestions,
    commerceStreamQuestions,
    artsStreamQuestions,
    calculateStreamScores,
    type StreamScores
} from '@/data/streamSelectionQuestions';

interface StreamSelectionAssessmentProps {
    language: 'en' | 'hi';
    onBack: () => void;
}

export const StreamSelectionAssessment = ({ language, onBack }: StreamSelectionAssessmentProps) => {
    const [step, setStep] = useState<'stream-choice' | 'info' | 'questions' | 'report'>('stream-choice');
    const [selectedStream, setSelectedStream] = useState<'science' | 'commerce' | 'arts' | null>(null);
    const [studentInfo, setStudentInfo] = useState({
        studentName: '',
        class: '10th',
        parentName: '',
        studentWhatsApp: '',
        parentWhatsApp: ''
    });
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [responses, setResponses] = useState<Record<number, number>>({});
    const [scores, setScores] = useState<StreamScores | null>(null);

    const getStreamQuestions = () => {
        if (!selectedStream) return [];
        switch (selectedStream) {
            case 'science':
                return scienceStreamQuestions[language];
            case 'commerce':
                return commerceStreamQuestions[language];
            case 'arts':
                return artsStreamQuestions[language];
        }
    };

    const questions = getStreamQuestions();

    const handleStreamSelect = (stream: 'science' | 'commerce' | 'arts') => {
        setSelectedStream(stream);
        setStep('info');
    };

    const handleInfoSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStep('questions');
    };

    const handleResponse = (questionId: number, value: number) => {
        setResponses(prev => ({ ...prev, [questionId]: value }));
    };

    const handleNext = () => {
        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(prev => prev + 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            // Calculate scores
            const calculatedScores = calculateStreamScores(responses, selectedStream!);
            setScores(calculatedScores);
            setStep('report');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const handlePrevious = () => {
        if (currentQuestion > 0) {
            setCurrentQuestion(prev => prev - 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const handleReset = () => {
        setStep('stream-choice');
        setSelectedStream(null);
        setCurrentQuestion(0);
        setResponses({});
        setScores(null);
        setStudentInfo({
            studentName: '',
            class: '10th',
            parentName: '',
            studentWhatsApp: '',
            parentWhatsApp: ''
        });
    };

    const progress = ((currentQuestion + 1) / questions.length) * 100;
    const currentQ = questions[currentQuestion];

    const getStreamIcon = (stream: string) => {
        switch (stream) {
            case 'science':
                return <GraduationCap className="w-12 h-12" />;
            case 'commerce':
                return <TrendingUp className="w-12 h-12" />;
            case 'arts':
                return <Palette className="w-12 h-12" />;
        }
    };

    const getStreamColor = (stream: string) => {
        switch (stream) {
            case 'science':
                return 'from-blue-500 to-cyan-500';
            case 'commerce':
                return 'from-green-500 to-emerald-500';
            case 'arts':
                return 'from-purple-500 to-pink-500';
        }
    };

    const getStreamName = (stream: string) => {
        if (language === 'hi') {
            switch (stream) {
                case 'science': return 'विज्ञान';
                case 'commerce': return 'वाणिज्य';
                case 'arts': return 'कला/मानविकी';
            }
        }
        switch (stream) {
            case 'science': return 'Science';
            case 'commerce': return 'Commerce';
            case 'arts': return 'Arts/Humanities';
        }
    };

    const getScienceCareerSuggestions = (overallPercentage: number) => {
        if (overallPercentage >= 80) {
            return [
                {
                    title: language === 'hi' ? 'इंजीनियरिंग और प्रौद्योगिकी' : 'Engineering & Technology',
                    what: language === 'hi' ? 'BE/BTech (कंप्यूटर, IT, मैकेनिकल, इलेक्ट्रॉनिक्स)' : 'BE/BTech (Computer, IT, Mechanical, Electronics)',
                    where: language === 'hi' ? 'सरकारी कॉलेज (COEP पुणे, ICT मुंबई), निजी कॉलेज (Symbiosis, MIT)' : 'Government colleges (COEP Pune, ICT Mumbai), Private (Symbiosis, MIT)',

                    next: language === 'hi' ? 'JEE Main/Advanced की तैयारी शुरू करें' : 'Prepare for JEE Main/Advanced'
                },
                {
                    title: language === 'hi' ? 'चिकित्सा और स्वास्थ्य विज्ञान' : 'Medicine & Health Sciences',
                    what: language === 'hi' ? 'MBBS, BSc नर्सिंग, फिजियोथेरेपी, पैरामेडिकल' : 'MBBS, BSc Nursing, Physiotherapy, Paramedical',
                    where: language === 'hi' ? 'सरकारी मेडिकल कॉलेज (AIIMS, KEM मुंबई), नर्सिंग संस्थान' : 'Government medical colleges (AIIMS, KEM Mumbai), Nursing institutes',

                    next: language === 'hi' ? 'NEET की तैयारी शुरू करें' : 'Prepare for NEET'
                },
                {
                    title: language === 'hi' ? 'विज्ञान अनुसंधान और विश्लेषण' : 'Science Research & Analytics',
                    what: language === 'hi' ? 'BSc (भौतिकी/रसायन/जीवन विज्ञान), MSc, PhD' : 'BSc (Physics/Chemistry/Life Sciences), MSc, PhD',
                    where: language === 'hi' ? 'विश्वविद्यालय, अनुसंधान संस्थान (TIFR, NCBS)' : 'Universities, Research institutes (TIFR, NCBS)',

                    next: language === 'hi' ? '11वीं-12वीं में मजबूत प्रोजेक्ट पोर्टफोलियो बनाएं' : 'Build strong project portfolio in 11th-12th'
                }
            ];
        } else if (overallPercentage >= 60) {
            return [
                {
                    title: language === 'hi' ? 'पैरामेडिकल और स्वास्थ्य सेवाएं' : 'Paramedical & Health Services',
                    what: language === 'hi' ? 'लैब टेक्नीशियन, रेडियोलॉजी, फार्मेसी डिप्लोमा' : 'Lab Technician, Radiology, Pharmacy Diploma',
                    where: language === 'hi' ? 'पैरामेडिकल संस्थान, सरकारी पॉलिटेक्निक' : 'Paramedical institutes, Government polytechnics',

                    next: language === 'hi' ? 'डिप्लोमा पाठ्यक्रमों का अन्वेषण करें' : 'Explore diploma courses'
                },
                {
                    title: language === 'hi' ? 'IT और कंप्यूटर डिप्लोमा' : 'IT & Computer Diplomas',
                    what: language === 'hi' ? 'Diploma in IT, Computer Engineering, Software' : 'Diploma in IT, Computer Engineering, Software',
                    where: language === 'hi' ? 'सरकारी पॉलिटेक्निक, MSBTE कॉलेज' : 'Government polytechnics, MSBTE colleges',

                    next: language === 'hi' ? 'कोडिंग कौशल बनाना शुरू करें' : 'Start building coding skills'
                },
                {
                    title: language === 'hi' ? 'BSc + कोचिंग समर्थन' : 'BSc + Coaching Support',
                    what: language === 'hi' ? 'BSc (सामान्य विज्ञान) + अतिरिक्त कोचिंग' : 'BSc (General Science) + Extra coaching',
                    where: language === 'hi' ? 'स्थानीय कॉलेज + ऑनलाइन कोचिंग' : 'Local colleges + Online coaching',

                    next: language === 'hi' ? 'गणित/विज्ञान में सुधार पर ध्यान दें' : 'Focus on improving Maths/Science'
                }
            ];
        } else {
            return [
                {
                    title: language === 'hi' ? 'व्यावसायिक/तकनीकी डिप्लोमा' : 'Vocational/Technical Diplomas',
                    what: language === 'hi' ? 'ITI (COPA, इलेक्ट्रीशियन, फिटर), पॉलिटेक्निक' : 'ITI (COPA, Electrician, Fitter), Polytechnic',
                    where: language === 'hi' ? 'सरकारी ITI, पॉलिटेक्निक संस्थान' : 'Government ITI, Polytechnic institutes',

                    next: language === 'hi' ? 'व्यावहारिक कौशल-आधारित पाठ्यक्रमों का अन्वेषण करें' : 'Explore practical skill-based courses'
                },
                {
                    title: language === 'hi' ? 'वाणिज्य/कला पर पुनर्विचार करें' : 'Reconsider Commerce/Arts',
                    what: language === 'hi' ? 'वाणिज्य या कला धारा का पुनर्मूल्यांकन' : 'Reassess Commerce or Arts stream',
                    where: language === 'hi' ? 'परामर्शदाता के साथ योग्यता परीक्षण' : 'Aptitude test with counsellor',

                    next: language === 'hi' ? 'परामर्श सत्र बुक करें' : 'Book counselling session'
                },
                {
                    title: language === 'hi' ? 'कौशल विकास कार्यक्रम' : 'Skill Development Programs',
                    what: language === 'hi' ? 'PMKVY, कौशल भारत, व्यावसायिक प्रशिक्षण' : 'PMKVY, Skill India, Vocational training',
                    where: language === 'hi' ? 'सरकारी कौशल केंद्र, ऑनलाइन प्लेटफॉर्म' : 'Government skill centers, Online platforms',

                    next: language === 'hi' ? 'अपनी रुचि के कौशल की पहचान करें' : 'Identify skills of interest'
                }
            ];
        }
    };

    const getCommerceCareerSuggestions = (overallPercentage: number) => {
        if (overallPercentage >= 80) {
            return [
                {
                    title: language === 'hi' ? 'चार्टर्ड अकाउंटेंसी और वित्त' : 'Chartered Accountancy & Finance',
                    what: language === 'hi' ? 'CA, CS, CFA, CMA, निवेश बैंकिंग' : 'CA, CS, CFA, CMA, Investment Banking',
                    where: language === 'hi' ? 'ICAI, ICSI, शीर्ष वाणिज्य कॉलेज (SRCC, NM)' : 'ICAI, ICSI, Top Commerce Colleges (SRCC, NM)',

                    next: language === 'hi' ? '11वीं-12वीं के साथ CA फाउंडेशन की तैयारी शुरू करें' : 'Start CA Foundation prep with 11th-12th'
                },
                {
                    title: language === 'hi' ? 'बैंकिंग और प्रबंधन' : 'Banking & Management',
                    what: language === 'hi' ? 'BBA/MBA, बैंक पीओ, वित्त प्रबंधक' : 'BBA/MBA, Bank PO, Finance Manager',
                    where: language === 'hi' ? 'IIMs (IPM पाठ्यक्रम), शीर्ष B-स्कूल' : 'IIMs (IPM course), Top B-Schools',

                    next: language === 'hi' ? 'प्रवेश परीक्षाओं (IPMAT, CUET) पर ध्यान दें' : 'Focus on entrance exams (IPMAT, CUET)'
                },
                {
                    title: language === 'hi' ? 'अर्थशास्त्र और विश्लेषण' : 'Economics & Analytics',
                    what: language === 'hi' ? 'BA/BSc अर्थशास्त्र, डेटा विश्लेषक, सांख्यिकीविद्' : 'BA/BSc Economics, Data Analyst, Statistician',
                    where: language === 'hi' ? 'दिल्ली स्कूल ऑफ इकोनॉमिक्स, ISI' : 'Delhi School of Economics, ISI',

                    next: language === 'hi' ? 'गणित और अर्थशास्त्र में मजबूत आधार बनाएं' : 'Build strong base in Maths & Economics'
                }
            ];
        } else if (overallPercentage >= 60) {
            return [
                {
                    title: language === 'hi' ? 'वाणिज्य और लेखा' : 'Commerce & Accounting',
                    what: language === 'hi' ? 'B.Com (Hons), कर सलाहकार, लेखाकार' : 'B.Com (Hons), Tax Consultant, Accountant',
                    where: language === 'hi' ? 'राज्य विश्वविद्यालय, अच्छे स्थानीय कॉलेज' : 'State Universities, Good local colleges',

                    next: language === 'hi' ? 'टैली/जीएसटी पाठ्यक्रमों के साथ B.Com करें' : 'Pursue B.Com with Tally/GST courses'
                },
                {
                    title: language === 'hi' ? 'डिजिटल मार्केटिंग और ई-कॉमर्स' : 'Digital Marketing & E-Commerce',
                    what: language === 'hi' ? 'सोशल मीडिया मैनेजर, ई-कॉमर्स विशेषज्ञ' : 'Social Media Manager, E-Commerce Specialist',
                    where: language === 'hi' ? 'ऑनलाइन प्रमाणन, व्यावहारिक इंटर्नशिप' : 'Online certifications, Practical internships',

                    next: language === 'hi' ? 'डिजिटल कौशल सीखना शुरू करें' : 'Start learning digital skills'
                },
                {
                    title: language === 'hi' ? 'बैंकिंग संचालन' : 'Banking Operations',
                    what: language === 'hi' ? 'बैंक क्लर्क, ग्राहक सेवा, ऋण प्रसंस्करण' : 'Bank Clerk, Customer Service, Loan Processing',
                    where: language === 'hi' ? 'IBPS परीक्षा, निजी बैंक नौकरियां' : 'IBPS Exams, Private Bank Jobs',

                    next: language === 'hi' ? 'तर्क और योग्यता में सुधार करें' : 'Improve reasoning & aptitude'
                }
            ];
        } else {
            return [
                {
                    title: language === 'hi' ? 'व्यावहारिक लेखा पाठ्यक्रम' : 'Practical Accounting Courses',
                    what: language === 'hi' ? 'प्रमाणित लेखाकार, वेतन-पत्रक विशेषज्ञ' : 'Certified Accountant, Payroll Specialist',
                    where: language === 'hi' ? 'कौशल विकास संस्थान' : 'Skill Development Institutes',

                    next: language === 'hi' ? 'कंप्यूटरीकृत लेखांकन सीखें' : 'Learn computerised accounting'
                },
                {
                    title: language === 'hi' ? 'खुदरा और बिक्री' : 'Retail & Sales',
                    what: language === 'hi' ? 'स्टोर मैनेजर, बिक्री कार्यकारी' : 'Store Manager, Sales Executive',
                    where: language === 'hi' ? 'खुदरा श्रृंखलाएं, प्रशिक्षण केंद्र' : 'Retail chains, Training centers',

                    next: language === 'hi' ? 'संचार कौशल पर काम करें' : 'Work on communication skills'
                },
                {
                    title: language === 'hi' ? 'अन्य विकल्पों पर पुनर्विचार करें' : 'Reconsider Other Options',
                    what: language === 'hi' ? 'कला या व्यावसायिक प्रशिक्षण का अन्वेषण करें' : 'Explore Arts or Vocational training',
                    where: language === 'hi' ? 'करियर काउंसलर' : 'Career Counsellor',

                    next: language === 'hi' ? 'परामर्श सत्र बुक करें' : 'Book counselling session'
                }
            ];
        }
    };

    const getArtsCareerSuggestions = (overallPercentage: number) => {
        if (overallPercentage >= 80) {
            return [
                {
                    title: language === 'hi' ? 'कानून और न्यायपालिका' : 'Law & Judiciary',
                    what: language === 'hi' ? 'BA LLB, कॉर्पोरेट वकील, न्यायाधीश' : 'BA LLB, Corporate Lawyer, Judge',
                    where: language === 'hi' ? 'NLU (CLAT), सिम्बायोसिस, शीर्ष कानून कॉलेज' : 'NLU (CLAT), Symbiosis, Top Law Colleges',
                    next: language === 'hi' ? 'CLAT/कानून प्रवेश परीक्षा के लिए तैयारी शुरू करें' : 'Start prep for CLAT/Law Entrance'
                },
                {
                    title: language === 'hi' ? 'मनोविज्ञान और परामर्श' : 'Psychology & Counselling',
                    what: language === 'hi' ? 'नैदानिक ​​मनोवैज्ञानिक, परामर्शदाता, एचआर' : 'Clinical Psychologist, Counsellor, HR',
                    where: language === 'hi' ? 'TISS, दिल्ली विश्वविद्यालय, निमहंस (बाद में)' : 'TISS, Delhi University, NIMHANS (later)',
                    next: language === 'hi' ? 'मनोविज्ञान विषयों का पता लगाएं' : 'Explore Psychology subjects'
                },
                {
                    title: language === 'hi' ? 'सिविल सेवा और नीति' : 'Civil Services & Policy',
                    what: language === 'hi' ? 'IAS, IPS, IFS, सार्वजनिक नीति विशेषज्ञ' : 'IAS, IPS, IFS, Public Policy Expert',
                    where: language === 'hi' ? 'BA (इतिहास/राजनीति) + यूपीएससी की तैयारी' : 'BA (History/Polity) + UPSC Prep',
                    next: language === 'hi' ? 'मजबूत सामान्य ज्ञान पढ़ने की आदत डालें' : 'Build strong GK reading habit'
                }
            ];
        } else if (overallPercentage >= 60) {
            return [
                {
                    title: language === 'hi' ? 'मीडिया और पत्रकारिता' : 'Media & Journalism',
                    what: language === 'hi' ? 'पत्रकार, समाचार एंकर, सामग्री लेखक' : 'Journalist, News Anchor, Content Writer',
                    where: language === 'hi' ? 'मीडिया स्कूल, मास कम्युनिकेशन कॉलेज' : 'Media Schools, Mass Comm Colleges',
                    next: language === 'hi' ? 'लिखना और ब्लॉगिंग शुरू करें' : 'Start writing and blogging'
                },
                {
                    title: language === 'hi' ? 'डिजाइन और रचनात्मक कला' : 'Design & Creative Arts',
                    what: language === 'hi' ? 'ग्राफिक डिजाइनर, फैशन डिजाइन, एनिमेशन' : 'Graphic Designer, Fashion Design, Animation',
                    where: language === 'hi' ? 'NID, NIFT, निजी डिजाइन स्कूल' : 'NID, NIFT, Private Design Schools',
                    next: language === 'hi' ? 'डिजाइन पोर्टफोलियो बनाना शुरू करें' : 'Start building design portfolio'
                },
                {
                    title: language === 'hi' ? 'शिक्षण और शिक्षा' : 'Teaching & Education',
                    what: language === 'hi' ? 'स्कूल शिक्षक, प्रोफेसर, शोधकर्ता' : 'School Teacher, Professor, Researcher',
                    where: language === 'hi' ? 'B.Ed, एम.ए., नेट/सेट' : 'B.Ed, M.A., NET/SET',
                    next: language === 'hi' ? 'पसंदीदा विषय में गहराई से उतरें' : 'Deep dive into favorite subject'
                }
            ];
        } else {
            return [
                {
                    title: language === 'hi' ? 'सामाजिक कार्य और एनजीओ' : 'Social Work & NGO',
                    what: language === 'hi' ? 'NGO कार्यकर्ता, सामुदायिक समन्वयक' : 'NGO Worker, Community Coordinator',
                    where: language === 'hi' ? 'BSW/MSW कॉलेज' : 'BSW/MSW Colleges',
                    next: language === 'hi' ? 'सामाजिक गतिविधियों में स्वयंसेवा करें' : 'Volunteer in social activities'
                },
                {
                    title: language === 'hi' ? 'आतिथ्य और यात्रा' : 'Hospitality & Travel',
                    what: language === 'hi' ? 'होटल प्रबंधन, टूर गाइड, इवेंट प्लानर' : 'Hotel Management, Tour Guide, Event Planner',
                    where: language === 'hi' ? 'होटल प्रबंधन संस्थान' : 'Hotel Management Institutes',
                    next: language === 'hi' ? 'संचार कौशल पर काम करें' : 'Work on communication skills'
                },
                {
                    title: language === 'hi' ? 'अन्य विकल्पों का अन्वेषण करें' : 'Explore Other Options',
                    what: language === 'hi' ? 'व्यावसायिक पाठ्यक्रम या करियर परामर्श' : 'Vocational courses or Career Counselling',
                    where: language === 'hi' ? 'कौशल केंद्र' : 'Skill Centers',
                    next: language === 'hi' ? 'परामर्श सत्र बुक करें' : 'Book counselling session'
                }
            ];
        }
    };

    // STREAM SELECTION SCREEN
    if (step === 'stream-choice') {
        return (
            <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/5 pt-28 pb-12 px-4">
                <div className="max-w-6xl mx-auto relative z-10">
                    <Button
                        variant="ghost"
                        onClick={onBack}
                        className="mb-8 hover:bg-primary/10 text-primary hover:text-primary transition-colors relative z-50"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        {language === 'hi' ? 'वापस जाएं' : 'Back'}
                    </Button>

                    <div className="text-center mb-16 animate-fade-in-up">
                        <h1 className="font-serif text-4xl md:text-6xl font-bold text-accent mb-6">
                            {language === 'hi' ? '10वीं के बाद सही धारा खोजें' : 'Find Your Correct Stream after 10th'}
                        </h1>
                        <div className="w-24 h-1 bg-gradient-to-r from-primary via-secondary to-orange-500 mx-auto rounded-full mb-6" />
                        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                            {language === 'hi'
                                ? 'तीन धाराओं में से चुनें और पता लगाएं कि कौन सी आपकी ताकत, रुचियों और करियर लक्ष्यों के लिए सबसे उपयुक्त है।'
                                : 'Choose from three streams and discover which one best suits your strengths, interests, and career goals.'}
                        </p>
                        <p className="text-sm text-muted-foreground mt-4">
                            {language === 'hi' ? '⏱️ अवधि: 25-30 मिनट | 📊 40 प्रश्न प्रति धारा' : '⏱️ Duration: 25-30 minutes | 📊 40 questions per stream'}
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Science Stream Card */}
                        <Card
                            className="group border-2 border-border/40 hover:border-blue-500/50 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 rounded-3xl bg-white overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <CardContent className="p-8 text-center relative z-10">
                                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 text-white">
                                    <GraduationCap className="w-12 h-12" />
                                </div>
                                <h3 className="font-serif text-2xl font-bold text-accent mb-4">
                                    {language === 'hi' ? 'विज्ञान धारा' : 'Science Stream'}
                                </h3>
                                <p className="text-muted-foreground leading-relaxed mb-6">
                                    {language === 'hi'
                                        ? 'डॉक्टर, इंजीनियर, शोधकर्ता, तकनीशियन - क्या विज्ञान वास्तव में आपके लिए सबसे अच्छा रास्ता है?'
                                        : 'Doctor, Engineer, Researcher, Technician - Is Science really your best road?'}
                                </p>
                                <div className="space-y-2 text-sm text-left">
                                    <p className="flex items-center gap-2">
                                        <span className="text-blue-500">✓</span>
                                        {language === 'hi' ? 'विज्ञान रुचि और योग्यता' : 'Science Interest & Aptitude'}
                                    </p>
                                    <p className="flex items-center gap-2">
                                        <span className="text-blue-500">✓</span>
                                        {language === 'hi' ? 'करियर सपने और वास्तविकता' : 'Career Dreams & Reality'}
                                    </p>
                                    <p className="flex items-center gap-2">
                                        <span className="text-blue-500">✓</span>
                                        {language === 'hi' ? 'तैयारी और समर्थन' : 'Readiness & Support'}
                                    </p>
                                </div>
                                <div
                                    className="mt-6 px-6 py-3 btn-primary rounded-full text-sm font-semibold shadow-md inline-flex items-center justify-center relative z-20 cursor-pointer"
                                    onClick={() => handleStreamSelect('science')}
                                >
                                    {language === 'hi' ? '🚀 अभी टेस्ट शुरू करें' : '🚀 Start your Test'}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Commerce Stream Card */}
                        <Card
                            className="group border-2 border-border/40 hover:border-green-500/50 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 rounded-3xl bg-white overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <CardContent className="p-8 text-center relative z-10">
                                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 text-white">
                                    <TrendingUp className="w-12 h-12" />
                                </div>
                                <h3 className="font-serif text-2xl font-bold text-accent mb-4">
                                    {language === 'hi' ? 'वाणिज्य धारा' : 'Commerce Stream'}
                                </h3>
                                <p className="text-muted-foreground leading-relaxed mb-6">
                                    {language === 'hi'
                                        ? 'सीए, बैंकर, लेखाकार - क्या वाणिज्य और लेखा आपके लिए सही रास्ता है?'
                                        : 'CA, Banker, Accountant - Is Commerce and Accounting the right road for you?'}
                                </p>
                                <div className="space-y-2 text-sm text-left">
                                    <p className="flex items-center gap-2">
                                        <span className="text-green-500">✓</span>
                                        {language === 'hi' ? 'संख्या और वित्त रुचि' : 'Number & Finance Interest'}
                                    </p>
                                    <p className="flex items-center gap-2">
                                        <span className="text-green-500">✓</span>
                                        {language === 'hi' ? 'करियर सपने और वास्तविकता' : 'Career Dreams & Reality'}
                                    </p>
                                    <p className="flex items-center gap-2">
                                        <span className="text-green-500">✓</span>
                                        {language === 'hi' ? 'व्यावहारिक फिट और समर्थन' : 'Practical Fit & Support'}
                                    </p>
                                </div>
                                <div
                                    className="mt-6 px-6 py-3 btn-primary rounded-full text-sm font-semibold shadow-md inline-flex items-center justify-center relative z-20 cursor-pointer"
                                    onClick={() => handleStreamSelect('commerce')}
                                >
                                    {language === 'hi' ? '🚀 अभी टेस्ट शुरू करें' : '🚀 Start your Test'}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Arts/Humanities Stream Card */}
                        <Card
                            className="group border-2 border-border/40 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 rounded-3xl bg-white overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <CardContent className="p-8 text-center relative z-10">
                                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-purple-600 to-violet-600 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 text-white">
                                    <Palette className="w-12 h-12" />
                                </div>
                                <h3 className="font-serif text-2xl font-bold text-accent mb-4">
                                    {language === 'hi' ? 'कला/मानविकी धारा' : 'Arts/Humanities Stream'}
                                </h3>
                                <p className="text-muted-foreground leading-relaxed mb-6">
                                    {language === 'hi'
                                        ? 'कानून, पत्रकारिता, डिजाइन, शिक्षण - क्या कला आपकी प्रतिभा के लिए सबसे अच्छी जगह है?'
                                        : 'Law, Journalism, Design, Teaching - Is Arts/Humanities the best space for your talent?'}
                                </p>
                                <div className="space-y-2 text-sm text-left">
                                    <p className="flex items-center gap-2">
                                        <span className="text-purple-500">✓</span>
                                        {language === 'hi' ? 'भाषा और सामाजिक रुचि' : 'Language & Social Interest'}
                                    </p>
                                    <p className="flex items-center gap-2">
                                        <span className="text-purple-500">✓</span>
                                        {language === 'hi' ? 'करियर सपने और वास्तविकता' : 'Career Dreams & Reality'}
                                    </p>
                                    <p className="flex items-center gap-2">
                                        <span className="text-purple-500">✓</span>
                                        {language === 'hi' ? 'तैयारी और समर्थन' : 'Readiness & Support'}
                                    </p>
                                </div>
                                <div
                                    className="mt-6 px-6 py-3 btn-primary rounded-full text-sm font-semibold shadow-md inline-flex items-center justify-center relative z-20 cursor-pointer"
                                    onClick={() => handleStreamSelect('arts')}
                                >
                                    {language === 'hi' ? '🚀 अभी टेस्ट शुरू करें' : '🚀 Start your Test'}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="mt-12 text-center">
                        <p className="text-sm text-muted-foreground italic">
                            {language === 'hi'
                                ? '💡 सुझाव: प्रत्येक परीक्षण स्वतंत्र है। आप बाद में अन्य धाराओं का भी परीक्षण कर सकते हैं।'
                                : '💡 Tip: Each test is independent. You can test other streams later too.'}
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    // STUDENT INFO SCREEN
    if (step === 'info') {
        return (
            <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/5 py-12 px-4">
                <div className="max-w-2xl mx-auto">
                    <Button
                        variant="ghost"
                        onClick={() => setStep('stream-choice')}
                        className="mb-8 hover:bg-primary/10"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        {language === 'hi' ? 'धारा चयन पर वापस जाएं' : 'Back to Stream Selection'}
                    </Button>

                    <Card className="rounded-3xl border-2 shadow-2xl">
                        <CardContent className="p-8 md:p-12">
                            <div className="text-center mb-8">
                                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${getStreamColor(selectedStream!)} flex items-center justify-center mx-auto mb-4 text-white`}>
                                    {getStreamIcon(selectedStream!)}
                                </div>
                                <h2 className="font-serif text-3xl font-bold text-accent mb-2">
                                    {getStreamName(selectedStream!)} {language === 'hi' ? 'फिट आकलन' : 'Fit Assessment'}
                                </h2>
                                <p className="text-muted-foreground">
                                    {language === 'hi' ? 'शुरू करने से पहले, कृपया अपना विवरण भरें' : 'Before we begin, please fill in your details'}
                                </p>
                            </div>

                            <form onSubmit={handleInfoSubmit} className="space-y-6">
                                <div>
                                    <Label htmlFor="studentName" className="text-base font-semibold">
                                        {language === 'hi' ? 'छात्र का नाम *' : 'Student Name *'}
                                    </Label>
                                    <Input
                                        id="studentName"
                                        value={studentInfo.studentName}
                                        onChange={(e) => setStudentInfo({ ...studentInfo, studentName: e.target.value })}
                                        placeholder={language === 'hi' ? 'पूरा नाम दर्ज करें' : 'Enter full name'}
                                        required
                                        className="mt-2 rounded-xl"
                                    />
                                </div>

                                <div>
                                    <Label htmlFor="class" className="text-base font-semibold">
                                        {language === 'hi' ? 'कक्षा *' : 'Class *'}
                                    </Label>
                                    <select
                                        id="class"
                                        value={studentInfo.class}
                                        onChange={(e) => setStudentInfo({ ...studentInfo, class: e.target.value })}
                                        className="mt-2 flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                        required
                                    >
                                        <option value="10th">{language === 'hi' ? '10वीं (वर्तमान)' : '10th (Current)'}</option>
                                        <option value="10th-passed">{language === 'hi' ? '10वीं (पास)' : '10th (Passed)'}</option>
                                    </select>
                                </div>

                                <div>
                                    <Label htmlFor="parentName" className="text-base font-semibold">
                                        {language === 'hi' ? 'माता-पिता/अभिभावक का नाम *' : 'Parent/Guardian Name *'}
                                    </Label>
                                    <Input
                                        id="parentName"
                                        value={studentInfo.parentName}
                                        onChange={(e) => setStudentInfo({ ...studentInfo, parentName: e.target.value })}
                                        placeholder={language === 'hi' ? 'माता-पिता का नाम दर्ज करें' : 'Enter parent name'}
                                        required
                                        className="mt-2 rounded-xl"
                                    />
                                </div>

                                <div>
                                    <Label htmlFor="studentWhatsApp" className="text-base font-semibold">
                                        {language === 'hi' ? 'छात्र का व्हाट्सएप नंबर *' : 'Student WhatsApp Number *'}
                                    </Label>
                                    <Input
                                        id="studentWhatsApp"
                                        type="tel"
                                        value={studentInfo.studentWhatsApp}
                                        onChange={(e) => setStudentInfo({ ...studentInfo, studentWhatsApp: e.target.value })}
                                        placeholder="98765-43210"
                                        required
                                        className="mt-2 rounded-xl"
                                    />
                                </div>

                                <div>
                                    <Label htmlFor="parentWhatsApp" className="text-base font-semibold">
                                        {language === 'hi' ? 'माता-पिता का व्हाट्सएप नंबर *' : 'Parent WhatsApp Number *'}
                                    </Label>
                                    <Input
                                        id="parentWhatsApp"
                                        type="tel"
                                        value={studentInfo.parentWhatsApp}
                                        onChange={(e) => setStudentInfo({ ...studentInfo, parentWhatsApp: e.target.value })}
                                        placeholder="98765-43210"
                                        required
                                        className="mt-2 rounded-xl"
                                    />
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full py-6 text-lg rounded-xl bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity"
                                >
                                    {language === 'hi' ? 'आकलन शुरू करें' : 'Start Assessment'}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        );
    }

    // QUESTIONS SCREEN
    if (step === 'questions') {
        const sectionNames = {
            1: language === 'hi' ? 'विज्ञान रुचि और योग्यता' : 'Science Interest & Aptitude',
            2: language === 'hi' ? 'करियर छवियां और सपने' : 'Career Images & Dreams',
            3: language === 'hi' ? 'तैयारी और वास्तविकता जांच' : 'Readiness & Reality Check',
            4: language === 'hi' ? 'जोखिम और चेतावनी संकेत' : 'Risk & Warning Signals'
        };

        // Group questions by section
        const currentSection = Math.floor(currentQuestion / 10) + 1;
        const sectionQuestions = questions.filter(q => q.section === currentSection);
        const answeredInSection = sectionQuestions.filter(q => responses[q.id]).length;
        const allSectionAnswered = answeredInSection === sectionQuestions.length;
        const overallProgress = (Object.keys(responses).length / questions.length) * 100;

        const scaleOptions = [
            { value: 1, label: language === 'hi' ? 'बिल्कुल असहमत' : 'Strongly Disagree', shortLabel: '1', color: 'red' },
            { value: 2, label: language === 'hi' ? 'असहमत' : 'Disagree', shortLabel: '2', color: 'purple' },
            { value: 3, label: language === 'hi' ? 'निश्चित नहीं' : 'Not Sure', shortLabel: '3', color: 'yellow' },
            { value: 4, label: language === 'hi' ? 'सहमत' : 'Agree', shortLabel: '4', color: 'green' },
            { value: 5, label: language === 'hi' ? 'पूर्णतः सहमत' : 'Strongly Agree', shortLabel: '5', color: 'blue' }
        ];

        const handleSectionNext = () => {
            if (currentSection < 4) {
                setCurrentQuestion(currentSection * 10);
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                // Calculate scores and show report
                const calculatedScores = calculateStreamScores(responses, selectedStream!);
                setScores(calculatedScores);
                setStep('report');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        };

        const handleSectionPrevious = () => {
            if (currentSection > 1) {
                setCurrentQuestion((currentSection - 2) * 10);
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        };

        return (
            <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/5 py-12 px-4">
                <div className="max-w-6xl mx-auto">
                    {/* Progress Bar */}
                    <div className="mb-8">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-semibold text-accent">
                                {language === 'hi' ? 'खंड' : 'Section'} {currentSection} / 4
                            </span>
                            <span className="text-sm font-semibold text-primary">
                                {Math.round(overallProgress)}% {language === 'hi' ? 'पूर्ण' : 'Complete'} ({Object.keys(responses).length}/{questions.length})
                            </span>
                        </div>
                        <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 transition-all duration-300 rounded-full"
                                style={{ width: `${overallProgress}%` }}
                            />
                        </div>
                    </div>

                    {/* Section Header */}
                    <div className="mb-8 text-center">
                        <div className="inline-block px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full text-lg font-bold mb-4">
                            {language === 'hi' ? 'खंड' : 'Section'} {currentSection}: {sectionNames[currentSection as keyof typeof sectionNames]}
                        </div>
                        <p className="text-muted-foreground">
                            {language === 'hi' ? `${answeredInSection} / ${sectionQuestions.length} प्रश्नों का उत्तर दिया गया` : `${answeredInSection} / ${sectionQuestions.length} questions answered`}
                        </p>
                    </div>

                    {/* Scale Legend - Desktop */}
                    <Card className="rounded-2xl border-2 mb-6 hidden md:block">
                        <CardContent className="p-4">
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-sm font-semibold text-muted-foreground whitespace-nowrap">
                                    {language === 'hi' ? 'पैमाना:' : 'Scale:'}
                                </span>
                                <div className="flex items-center gap-2 flex-wrap justify-end">
                                    {scaleOptions.map((option) => (
                                        <div key={option.value} className="flex items-center gap-1 text-xs">
                                            <div className={`w-6 h-6 rounded-full bg-${option.color}-500 text-white flex items-center justify-center font-bold`}>
                                                {option.value}
                                            </div>
                                            <span className="text-muted-foreground hidden lg:inline">{option.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Questions List */}
                    <Card className="rounded-3xl border-2 shadow-2xl mb-8">
                        <CardContent className="p-6 md:p-10">
                            <div className="space-y-8">
                                {sectionQuestions.map((question, index) => (
                                    <div key={question.id} className="pb-8 border-b border-border last:border-0 last:pb-0">
                                        {/* Question Number and Text */}
                                        <div className="mb-4">
                                            <div className="flex gap-3 items-start">
                                                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm">
                                                    {(currentSection - 1) * 10 + index + 1}
                                                </span>
                                                <p className="text-base md:text-lg font-semibold text-accent leading-relaxed flex-1">
                                                    {language === 'hi' ? question.textHi : question.text}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Answer Options - Desktop: Inline, Mobile: Stacked */}
                                        <div className="ml-11">
                                            {/* Desktop View - Inline Radio Buttons with Labels */}
                                            <div className="hidden md:flex items-center gap-2 flex-wrap">
                                                {scaleOptions.map((option) => {
                                                    const isSelected = responses[question.id] === option.value;
                                                    const colorClasses = {
                                                        red: isSelected ? 'border-red-500 bg-red-500 text-black' : 'border-border hover:border-red-300 hover:bg-red-50/50',
                                                        purple: isSelected ? 'border-purple-500 bg-purple-500 text-black' : 'border-border hover:border-purple-300 hover:bg-purple-50/50',
                                                        yellow: isSelected ? 'border-amber-500 bg-amber-500 text-black' : 'border-border hover:border-amber-300 hover:bg-amber-50/50',
                                                        green: isSelected ? 'border-green-500 bg-green-500 text-black' : 'border-border hover:border-green-300 hover:bg-green-50/50',
                                                        blue: isSelected ? 'border-blue-500 bg-blue-500 text-black' : 'border-border hover:border-blue-300 hover:bg-blue-50/50'
                                                    };

                                                    return (
                                                        <label
                                                            key={option.value}
                                                            className={`flex items-center gap-2 px-3 py-2 rounded-xl border-2 cursor-pointer transition-all duration-200 ${colorClasses[option.color as keyof typeof colorClasses]} ${isSelected ? 'shadow-md scale-105' : ''}`}
                                                        >
                                                            <input
                                                                type="radio"
                                                                name={`question-${question.id}`}
                                                                value={option.value}
                                                                checked={isSelected}
                                                                onChange={() => handleResponse(question.id, option.value)}
                                                                className="w-4 h-4 accent-blue-500"
                                                            />
                                                            <span className="text-xs font-medium whitespace-nowrap">
                                                                {option.label}
                                                            </span>
                                                            {isSelected && (
                                                                <span className="text-sm font-bold text-black">✓</span>
                                                            )}
                                                        </label>
                                                    );
                                                })}
                                            </div>

                                            {/* Mobile View - Stacked with Labels */}
                                            <div className="md:hidden space-y-2">
                                                {scaleOptions.map((option) => {
                                                    const isSelected = responses[question.id] === option.value;
                                                    const colorClasses = {
                                                        red: isSelected ? 'border-red-500 bg-red-500' : 'border-border hover:border-red-300',
                                                        purple: isSelected ? 'border-purple-500 bg-purple-500' : 'border-border hover:border-purple-300',
                                                        yellow: isSelected ? 'border-amber-500 bg-amber-500' : 'border-border hover:border-amber-300',
                                                        green: isSelected ? 'border-green-500 bg-green-500' : 'border-border hover:border-green-300',
                                                        blue: isSelected ? 'border-blue-500 bg-blue-500' : 'border-border hover:border-blue-300'
                                                    };
                                                    const textColorClasses = {
                                                        red: 'text-black',
                                                        purple: 'text-black',
                                                        yellow: 'text-black',
                                                        green: 'text-black',
                                                        blue: 'text-black'
                                                    };

                                                    return (
                                                        <label
                                                            key={option.value}
                                                            className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all duration-200 ${colorClasses[option.color as keyof typeof colorClasses]} ${isSelected ? 'shadow-md' : ''}`}
                                                        >
                                                            <input
                                                                type="radio"
                                                                name={`question-${question.id}`}
                                                                value={option.value}
                                                                checked={isSelected}
                                                                onChange={() => handleResponse(question.id, option.value)}
                                                                className="w-5 h-5 accent-blue-500"
                                                            />
                                                            <span className={`text-sm font-medium flex-1 ${isSelected ? textColorClasses[option.color as keyof typeof textColorClasses] : 'text-accent'}`}>
                                                                {option.label}
                                                            </span>
                                                            {isSelected && (
                                                                <span className="text-lg">✓</span>
                                                            )}
                                                        </label>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Navigation Buttons */}
                    <div className="flex gap-4">
                        <Button
                            onClick={handleSectionPrevious}
                            disabled={currentSection === 1}
                            variant="outline"
                            className="flex-1 py-6 text-lg rounded-xl"
                        >
                            <ArrowLeft className="w-5 h-5 mr-2" />
                            {language === 'hi' ? 'पिछला खंड' : 'Previous Section'}
                        </Button>
                        <Button
                            onClick={handleSectionNext}
                            disabled={!allSectionAnswered}
                            className="flex-1 py-6 text-lg rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 hover:opacity-90 disabled:opacity-50"
                        >
                            {currentSection === 4
                                ? (language === 'hi' ? 'रिपोर्ट देखें' : 'View Report')
                                : (language === 'hi' ? 'अगला खंड' : 'Next Section')}
                            {!allSectionAnswered && (
                                <span className="ml-2 text-xs">
                                    ({answeredInSection}/{sectionQuestions.length})
                                </span>
                            )}
                        </Button>
                    </div>

                    {/* Helper Text */}
                    {!allSectionAnswered && (
                        <p className="text-center text-sm text-muted-foreground mt-4">
                            {language === 'hi'
                                ? '⚠️ कृपया अगले खंड पर जाने से पहले सभी प्रश्नों का उत्तर दें'
                                : '⚠️ Please answer all questions before proceeding to the next section'}
                        </p>
                    )}
                </div>
            </div>
        );
    }

    // REPORT SCREEN
    if (step === 'report' && scores) {
        let careerSuggestions: any[] = [];

        if (selectedStream === 'commerce') {
            careerSuggestions = getCommerceCareerSuggestions(scores.overallPercentage);
        } else if (selectedStream === 'arts') {
            careerSuggestions = getArtsCareerSuggestions(scores.overallPercentage);
        } else {
            careerSuggestions = getScienceCareerSuggestions(scores.overallPercentage);
        }

        const reportTitle = language === 'hi'
            ? `आपकी ${getStreamName(selectedStream!)} फिट रिपोर्ट`
            : `Your ${getStreamName(selectedStream!)} Fit Report`;

        let gradientClass = 'from-blue-500 to-cyan-500';
        let bgGradientClass = 'from-blue-50 to-cyan-50';
        let borderClass = 'border-blue-200';

        if (selectedStream === 'commerce') {
            gradientClass = 'from-green-500 to-emerald-500';
            bgGradientClass = 'from-green-50 to-emerald-50';
            borderClass = 'border-green-200';
        } else if (selectedStream === 'arts') {
            gradientClass = 'from-purple-500 to-pink-500';
            bgGradientClass = 'from-purple-50 to-pink-50';
            borderClass = 'border-purple-200';
        }

        return (
            <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/5 py-12 px-4">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-12">
                        <h1 className="font-serif text-4xl md:text-5xl font-bold text-accent mb-4">
                            {reportTitle}
                        </h1>
                        <p className="text-muted-foreground">
                            {studentInfo.studentName} | {language === 'hi' ? 'कक्षा' : 'Class'}: {studentInfo.class}
                        </p>
                    </div>

                    {/* Overall Score Card */}
                    <Card className="rounded-3xl border-2 shadow-2xl mb-8">
                        <CardContent className="p-8 md:p-12">
                            <div className="text-center mb-8">
                                <div className={`inline-block px-6 py-3 bg-gradient-to-r ${gradientClass} text-white rounded-full text-2xl font-bold mb-4`}>
                                    {scores.overallPercentage}%
                                </div>
                                <h2 className="text-3xl font-bold mb-2">{scores.color} {language === 'hi' ? scores.bandHi : scores.band}</h2>
                                <p className="text-lg text-muted-foreground">
                                    {language === 'hi' ? scores.interpretationHi : scores.interpretation}
                                </p>
                            </div>

                            <div className="grid md:grid-cols-3 gap-6 mb-8">
                                <div className="text-center p-6 bg-blue-50 rounded-2xl">
                                    <div className="text-3xl font-bold text-blue-600 mb-2">{scores.fitPercentage}%</div>
                                    <div className="text-sm text-muted-foreground">{language === 'hi' ? 'फिट स्कोर' : 'Fit Score'}</div>
                                </div>
                                <div className="text-center p-6 bg-green-50 rounded-2xl">
                                    <div className="text-3xl font-bold text-green-600 mb-2">{scores.riskPercentage}%</div>
                                    <div className="text-sm text-muted-foreground">{language === 'hi' ? 'जोखिम स्कोर' : 'Risk Score'}</div>
                                </div>
                                <div className="text-center p-6 bg-purple-50 rounded-2xl">
                                    <div className="text-3xl font-bold text-purple-600 mb-2">{scores.totalScore}/200</div>
                                    <div className="text-sm text-muted-foreground">{language === 'hi' ? 'कुल स्कोर' : 'Total Score'}</div>
                                </div>
                            </div>

                            {/* Section Breakdown */}
                            <div className="space-y-4">
                                <h3 className="text-xl font-bold mb-4">{language === 'hi' ? 'खंड विवरण' : 'Section Breakdown'}</h3>
                                {[
                                    { name: language === 'hi' ? 'रुचि और योग्यता' : 'Interest & Aptitude', score: scores.section1Score, max: 50 },
                                    { name: language === 'hi' ? 'करियर सपने और वास्तविकता' : 'Career Dreams & Reality', score: scores.section2Score, max: 50 },
                                    { name: language === 'hi' ? 'तैयारी और समर्थन' : 'Readiness & Support', score: scores.section3Score, max: 50 },
                                    { name: language === 'hi' ? 'जोखिम संकेत (कम बेहतर)' : 'Risk Signals (Lower Better)', score: scores.section4Score, max: 50 }
                                ].map((section, index) => (
                                    <div key={index}>
                                        <div className="flex justify-between mb-2">
                                            <span className="font-semibold">{section.name}</span>
                                            <span className="text-muted-foreground">{section.score}/{section.max}</span>
                                        </div>
                                        <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full bg-gradient-to-r ${gradientClass} rounded-full`}
                                                style={{ width: `${(section.score / section.max) * 100}%` }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Career Suggestions */}
                    <Card className="rounded-3xl border-2 shadow-2xl mb-8">
                        <CardContent className="p-8 md:p-12">
                            <h2 className="text-3xl font-bold mb-8 text-center">
                                {language === 'hi' ? '🚀 आपके लिए शीर्ष करियर पथ' : '🚀 Top Career Paths for You'}
                            </h2>
                            <div className="grid md:grid-cols-3 gap-6">
                                {careerSuggestions.map((career, index) => (
                                    <div key={index} className={`p-6 bg-gradient-to-br ${bgGradientClass} rounded-2xl border-2 ${borderClass}`}>
                                        <div className="text-2xl font-bold mb-2">{index + 1}. {career.title}</div>
                                        <div className="space-y-2 text-sm">
                                            <p><strong>{language === 'hi' ? 'क्या:' : 'What:'}</strong> {career.what}</p>
                                            <p><strong>{language === 'hi' ? 'कहाँ:' : 'Where:'}</strong> {career.where}</p>

                                            <p className="text-blue-600 font-semibold"><strong>{language === 'hi' ? 'अगला कदम:' : 'Next Step:'}</strong> {career.next}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Action Buttons */}
                    <div className="flex gap-4">
                        <Button
                            onClick={handleReset}
                            variant="outline"
                            className="flex-1 py-6 text-lg rounded-xl"
                        >
                            {language === 'hi' ? 'नया परीक्षण लें' : 'Take New Test'}
                        </Button>
                        <Button
                            onClick={() => alert(language === 'hi' ? 'पीडीएफ डाउनलोड जल्द आ रहा है!' : 'PDF download coming soon!')}
                            className={`flex-1 py-6 text-lg rounded-xl bg-gradient-to-r ${gradientClass}`}
                        >
                            <Download className="w-5 h-5 mr-2" />
                            {language === 'hi' ? 'पीडीएफ डाउनलोड करें' : 'Download PDF'}
                        </Button>
                    </div>
                </div>
            </div>
        );
    }

    return null;
};
