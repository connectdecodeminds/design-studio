
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumb } from "@/components/Breadcrumb";
import { useTranslation } from "react-i18next";
import {
    Brain,
    Users,
    BarChart3,
    FileText,
    CheckCircle2,
    ArrowRight,
    Star,
    Shield,
    Globe,
    HeartPulse,
    Lightbulb,
    GraduationCap,
    Briefcase,
    RefreshCw,
    ChevronRight,
    MessageSquare,
} from "lucide-react";

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */

const useCareerData = () => {
    const { t } = useTranslation();

    const phases = [
        {
            number: "01",
            icon: BarChart3,
            title: t("career.phases.1.title", "Multi-Dimensional Assessment"),
            points: [
                t("career.phases.1.points.1", "Completion of our proprietary test inventory by parent and student"),
                t("career.phases.1.points.2", "Measures cognitive aptitude 'engine' plus core interest areas")
            ],
            color: "text-primary",
            bg: "bg-primary/10",
            border: "border-primary/20",
            accent: "bg-primary",
        },
        {
            number: "02",
            icon: Users,
            title: t("career.phases.2.title", "The Perception Gap Analysis"),
            points: [
                t("career.phases.2.points.1", "Compares parent observations with student self-reported expectations"),
                t("career.phases.2.points.2", "Identifies alignment and divergence between home and student reality")
            ],
            color: "text-secondary",
            bg: "bg-secondary/10",
            border: "border-secondary/20",
            accent: "bg-secondary",
        },
        {
            number: "03",
            icon: Brain,
            title: t("career.phases.3.title", "The Expert Deep-Dive"),
            points: [
                t("career.phases.3.points.1", "Personal consultation session with a certified expert counselor"),
                t("career.phases.3.points.2", "Evaluates personality traits, lifestyle fit, and emotional resilience")
            ],
            color: "text-accent",
            bg: "bg-accent/10",
            border: "border-accent/20",
            accent: "bg-accent",
        },
        {
            number: "04",
            icon: FileText,
            title: t("career.phases.4.title", "Your Master Roadmap"),
            points: [
                t("career.phases.4.points.1", "Delivery of a comprehensive, scientific assessment report"),
                t("career.phases.4.points.2", "Provides a permanent guide for stream selection and college shortlisting")
            ],
            color: "text-primary",
            bg: "bg-primary/10",
            border: "border-primary/20",
            accent: "bg-primary",
        },
    ];

    const whyUs = [
        {
            icon: Brain,
            emoji: "🧠",
            title: t("career.whyUs.1.title", "Led by Clinical Expertise"),
            points: [
                t("career.whyUs.1.points.1", "Sessions led by certified expert psychologists, not sales/marketing consultants"),
                t("career.whyUs.1.points.2", "Integrates psychological and behavioral science to ensure long-term professional fit")
            ],
            color: "text-primary",
            bg: "bg-primary/8",
        },
        {
            icon: Users,
            emoji: "⚖️",
            title: t("career.whyUs.2.title", "The Parent-Student Synergy"),
            points: [
                t("career.whyUs.2.points.1", "Recognizes that in India, career choices are collaborative family decisions"),
                t("career.whyUs.2.points.2", "Uses a dedicated Perception Gap Analysis to align both perspectives objectively")
            ],
            color: "text-secondary",
            bg: "bg-secondary/8",
        },
        {
            icon: BarChart3,
            emoji: "📊",
            title: t("career.whyUs.3.title", "Beyond Simple Interests"),
            points: [
                t("career.whyUs.3.points.1", "Moves past basic interest surveys that only look at superficial likes"),
                t("career.whyUs.3.points.2", "Maps RIASEC Interests directly against five critical Cognitive Aptitudes")
            ],
            color: "text-accent",
            bg: "bg-accent/8",
        },
        {
            icon: Globe,
            emoji: "🎯",
            title: t("career.whyUs.4.title", "Pan-India Digital Counseling"),
            points: [
                t("career.whyUs.4.points.1", "Provides secure and seamless digital counselling for all regions of India"),
                t("career.whyUs.4.points.2", "Allows scheduling from home using a safe, encrypted web portal")
            ],
            color: "text-primary",
            bg: "bg-primary/8",
        },
        {
            icon: HeartPulse,
            emoji: "🩹",
            title: t("career.whyUs.5.title", "A Holistic Safety Net"),
            points: [
                t("career.whyUs.5.points.1", "Screens for early signs of academic burnout and exam performance anxiety"),
                t("career.whyUs.5.points.2", "Prepares students with stress management tools for demanding environments")
            ],
            color: "text-secondary",
            bg: "bg-secondary/8",
        },
    ];

    const modules = [
        {
            icon: GraduationCap,
            tag: t("career.modules.1.tag", "Class 8–10"),
            title: t("career.modules.1.title", "Stream Selection"),
            description: t("career.modules.1.desc", "Build the right foundation. Decide between PCM, PCB, Commerce, and Humanities with data, not guesswork."),
            points: [
                t("career.modules.1.points.1", "Psychometric stream mapping"),
                t("career.modules.1.points.2", "Aptitude vs. interest alignment"),
                t("career.modules.1.points.3", "Parent-student synergy report")
            ],
            color: "from-primary/20 to-primary/5",
            iconColor: "text-primary",
            iconBg: "bg-primary/10",
            badge: "bg-primary/10 text-primary",
            hoverBg: "hover:bg-primary",
        },
        {
            icon: Lightbulb,
            tag: t("career.modules.2.tag", "Class 11–12"),
            title: t("career.modules.2.title", "Career Launch"),
            description: t("career.modules.2.desc", "Navigate the transition from school to college. Shortlist courses and prepare for the emotional demands of competitive exams."),
            points: [
                t("career.modules.2.points.1", "College shortlisting strategy"),
                t("career.modules.2.points.2", "Entrance exam readiness"),
                t("career.modules.2.points.3", "Emotional resilience coaching")
            ],
            color: "from-secondary/20 to-secondary/5",
            iconColor: "text-secondary",
            iconBg: "bg-secondary/10",
            badge: "bg-secondary/10 text-secondary",
            hoverBg: "hover:bg-secondary",
        },
        {
            icon: Star,
            tag: t("career.modules.3.tag", "College / UG"),
            title: t("career.modules.3.title", "Higher Education & Early Career"),
            description: t("career.modules.3.desc", "Map your path post-graduation. Specialization checks and transitioning from campus to corporate life."),
            points: [
                t("career.modules.3.points.1", "Graduation & Post-Graduation strategy"),
                t("career.modules.3.points.2", "Specialization Checks"),
                t("career.modules.3.points.3", "Campus to Corporate Transition")
            ],
            color: "from-primary/20 to-primary/5",
            iconColor: "text-primary",
            iconBg: "bg-primary/10",
            badge: "bg-primary/10 text-primary",
            hoverBg: "hover:bg-primary",
        },
        {
            icon: Briefcase,
            tag: t("career.modules.4.tag", "Working Professionals"),
            title: t("career.modules.4.title", "Professional Pivot"),
            description: t("career.modules.4.desc", "For those seeking a mid-career shift or greater clarity based on their evolving psychological profile."),
            points: [
                t("career.modules.4.points.1", "Career transition mapping"),
                t("career.modules.4.points.2", "Higher education guidance"),
                t("career.modules.4.points.3", "Professional personality deep-dive")
            ],
            color: "from-accent/20 to-accent/5",
            iconColor: "text-accent",
            iconBg: "bg-accent/10",
            badge: "bg-accent/10 text-accent",
            hoverBg: "hover:bg-accent",
        },
    ];

    const trusts = [
        { label: t("career.trusts.1", "Students Guided"), value: "500+" },
        { label: t("career.trusts.2", "Cities Served"), value: "30+" },
        { label: t("career.trusts.3", "Client Satisfaction"), value: "98%" },
        { label: t("career.trusts.4", "Scientific Reports Delivered"), value: "1000+" },
    ];

    const careerFaqData = [
        {
            q: t("career.faq.1.q", "What is psychometric career counselling?"),
            a: t("career.faq.1.a", "Psychometric career counselling uses scientifically validated psychological tests — such as RIASEC Interest Inventories and Cognitive Aptitude Assessments — to objectively measure your strengths, interests, and personality traits. A trained psychologist then interprets the results to recommend the most suitable career paths for you, going far beyond a simple self-reported quiz.")
        },
        {
            q: t("career.faq.2.q", "Who is career counselling for?"),
            a: t("career.faq.2.a", "Career counselling at Decode Minds is designed for: students in Class 8–10 (stream selection), Class 11–12 (college and entrance exam planning), graduates (job vs higher education decisions), and working professionals seeking a career change or clarity about their growth path.")
        },
        {
            q: t("career.faq.3.q", "How is Decode Minds different from other career counselling services in India?"),
            a: t("career.faq.3.a", "Unlike platforms that rely on a single automated test, Decode Minds uses a 4-phase process: Multi-Dimensional Assessment → Perception Gap Analysis (parent vs student comparison) → Expert Deep-Dive consultation → Master Roadmap report. Our sessions are led by qualified psychologists, not consultants.")
        },
        {
            q: t("career.faq.4.q", "How long does a career counselling session take?"),
            a: t("career.faq.4.a", "The complete Decode Minds career counselling programme typically spans around 1 weeks and includes: online psychometric test completion (45–60 min), a parent parallel assessment, 45 - 60 minute Expert consultation session, and delivery of the comprehensive career report.")
        },
        {
            q: t("career.faq.5.q", "Can I get online career counselling from Decode Minds?"),
            a: t("career.faq.5.a", "Yes. Decode Minds offers fully online career counselling sessions accessible from anywhere in India — including Mumbai, Pune, Delhi, Bengaluru, Hyderabad, and beyond. All sessions are conducted via a secure, encrypted video platform.")
        }
    ];

    const careerFaqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": careerFaqData.map(item => ({
            "@type": "Question",
            "name": item.q,
            "acceptedAnswer": { "@type": "Answer", "text": item.a }
        }))
    };

    return { phases, whyUs, modules, trusts, careerFaqData, careerFaqSchema };
};

const careerBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://decodeminds.in/" },
        { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://decodeminds.in/#/services" },
        { "@type": "ListItem", "position": 3, "name": "Career Counselling", "item": "https://decodeminds.in/#/career-counselling" }
    ]
};

export default function CareerCounselling() {
    const { t } = useTranslation();
    const { phases, whyUs, modules, trusts, careerFaqData, careerFaqSchema } = useCareerData();

    return (
        <div className="min-h-screen bg-background">
            <Helmet>
                <title>{t("career.title")}</title>
                <meta name="description" content={t("career.meta")} />
                <script type="application/ld+json">{JSON.stringify(careerBreadcrumb)}</script>
                <script type="application/ld+json">{JSON.stringify(careerFaqSchema)}</script>
            </Helmet>
            <Header />

            {/* ── HERO ────────────────────────────────── */}
            <section className="relative pt-24 pb-20 md:pt-36 md:pb-32 overflow-hidden">
                {/* Background layers */}
                <div className="absolute inset-0 bg-gradient-to-br from-soft-teal/50 via-white to-soft-orange/40 -z-10" />
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[140px] -translate-y-1/2 translate-x-1/3 -z-10" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/3 -z-10" />

                {/* Floating decorative dots */}
                <div className="absolute top-32 left-16 w-3 h-3 bg-primary/40 rounded-full animate-pulse hidden md:block" />
                <div className="absolute top-48 right-24 w-2 h-2 bg-secondary/50 rounded-full animate-pulse hidden md:block" style={{ animationDelay: "1s" }} />
                <div className="absolute bottom-24 left-1/4 w-2 h-2 bg-accent/40 rounded-full animate-pulse hidden md:block" style={{ animationDelay: "2s" }} />

                <div className="container mx-auto px-4">
                    <Breadcrumb
                        className="mb-8"
                        items={[
                            { label: "Home", to: "/" },
                            { label: "Services", to: "/services" },
                            { label: "Career Counselling" }
                        ]}
                    />
                    <div className="max-w-4xl mx-auto text-center space-y-8">
                        {/* Tag */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-semibold">
                            <Star className="w-3.5 h-3.5 fill-current" />
                            {t("career.heroTag")}
                        </div>

                        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-accent leading-[1.1] tracking-tight">
                            {t("career.heroTitle1")}{" "}
                            <span className="relative inline-block">
                                <span className="relative z-10 text-primary">{t("career.heroTitleHighlight")}</span>
                                <span className="absolute bottom-1 left-0 w-full h-3 bg-primary/15 rounded-full -z-0" />
                            </span>{" "}
                            <br className="hidden sm:block" />
                            {t("career.heroTitle2")}
                        </h1>

                        <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-2xl mx-auto font-light">
                            {t("career.heroDesc")}
                        </p>




                    </div>
                </div>
            </section>

            {/* ── HOW IT WORKS ────────────────────────── */}
            <section id="how-it-works" className="py-20 md:py-28 bg-white relative overflow-hidden">

                <div className="absolute top-1/2 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20 space-y-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-accent/10 rounded-full text-accent text-xs font-bold uppercase tracking-widest">
                            {t("career.processTag")}
                        </div>
                        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-accent leading-tight">
                            {t("career.processTitle")}
                        </h2>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            {t("career.processDesc")}
                        </p>
                        <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
                    </div>

                    {/* Timeline grid */}
                    <div className="relative">
                        {/* Connector line (desktop) */}
                        <div className="hidden lg:block absolute top-20 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-primary via-secondary to-accent opacity-20 z-0" />

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 relative z-10">
                            {phases.map((phase, i) => (
                                <div
                                    key={i}
                                    className="group relative bg-white rounded-[2rem] p-8 border border-border/60 shadow-card hover:shadow-elevated hover:-translate-y-2 transition-all duration-500 flex flex-col"
                                >
                                    {/* Phase number */}
                                    <div className="absolute -top-4 left-8 px-3 py-1 bg-accent text-white text-xs font-bold rounded-full tracking-widest">
                                        Phase {phase.number}
                                    </div>

                                    {/* Icon */}
                                    <div className={`w-14 h-14 rounded-2xl ${phase.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform mt-2`}>
                                        <phase.icon className={`w-7 h-7 ${phase.color}`} />
                                    </div>

                                    <h3 className="font-serif text-lg font-bold text-accent mb-3 leading-snug">
                                        {phase.title}
                                    </h3>
                                    <ul className="space-y-2 mt-2 flex-1">
                                        {phase.points.map((pt, j) => (
                                            <li key={j} className="flex items-start gap-2 text-xs text-muted-foreground">
                                                <CheckCircle2 className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 ${phase.color}`} />
                                                <span>{pt}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    {/* Bottom accent bar */}
                                    <div className={`mt-6 h-1 w-10 rounded-full ${phase.accent} group-hover:w-full transition-all duration-500`} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── WHY DECODE MINDS ────────────────────── */}
            <section className="py-20 md:py-28 bg-muted/30 relative overflow-hidden">
                <div className="absolute left-0 top-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute right-0 bottom-1/4 w-80 h-80 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20 space-y-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/10 rounded-full text-primary text-xs font-bold uppercase tracking-widest">
                            {t("career.whyTag")}
                        </div>
                        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-accent leading-tight">
                            {t("career.whyTitle")}
                        </h2>
                        <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                            {t("career.whyDesc")}
                        </p>
                        <div className="w-20 h-1 bg-secondary mx-auto rounded-full" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                        {whyUs.map((item, i) => (
                            <div
                                key={i}
                                className={`group bg-white rounded-[2rem] p-8 border border-border/50 shadow-card hover:shadow-elevated hover:-translate-y-2 transition-all duration-500 ${i === 4 ? "md:col-span-2 lg:col-span-1" : ""}`}
                            >
                                <div className="flex items-start gap-4 mb-5">
                                    <span className="text-3xl">{item.emoji}</span>
                                    <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                                        <item.icon className={`w-5 h-5 ${item.color}`} />
                                    </div>
                                </div>
                                <h3 className="font-serif text-xl font-bold text-accent mb-3">{item.title}</h3>
                                <ul className="space-y-2.5 mt-4">
                                    {item.points.map((pt, j) => (
                                        <li key={j} className="flex items-start gap-3 text-sm text-muted-foreground">
                                            <CheckCircle2 className={`w-4 h-4 mt-0.5 flex-shrink-0 ${item.color}`} />
                                            <span>{pt}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── SPECIALIZATION MODULES ──────────────── */}
            <section className="py-20 md:py-28 bg-white relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-soft-teal/20 via-transparent to-soft-orange/20 pointer-events-none" />

                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20 space-y-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-secondary/10 rounded-full text-secondary text-xs font-bold uppercase tracking-widest">
                            {t("career.specializationTag")}
                        </div>
                        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-accent leading-tight">
                            {t("career.specializationTitle1")}<br className="hidden sm:block" /> {t("career.specializationTitle2")}
                        </h2>
                        <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
                        {modules.map((mod, i) => (
                            <div
                                key={i}
                                className={`group relative rounded-[2.5rem] overflow-hidden border border-border/50 shadow-card hover:shadow-elevated hover:-translate-y-3 transition-all duration-500 bg-gradient-to-br ${mod.color} bg-white`}
                            >
                                {/* Top stripe */}
                                <div className={`h-1.5 w-full bg-gradient-to-r ${mod.color.replace("from-", "from-").replace("/20", "").replace("/5", "")}`} />

                                <div className="p-8 bg-white">
                                    {/* Tag */}
                                    <span className={`inline-block text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-6 ${mod.badge}`}>
                                        {mod.tag}
                                    </span>

                                    <div className={`w-14 h-14 rounded-2xl ${mod.iconBg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                        <mod.icon className={`w-7 h-7 ${mod.iconColor}`} />
                                    </div>

                                    <h3 className="font-serif text-2xl font-bold text-accent mb-3">{mod.title}</h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed mb-6">{mod.description}</p>

                                    <ul className="space-y-2.5">
                                        {mod.points.map((pt, j) => (
                                            <li key={j} className="flex items-center gap-3 text-sm text-muted-foreground">
                                                <CheckCircle2 className={`w-4 h-4 flex-shrink-0 ${mod.iconColor}`} />
                                                {pt}
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="mt-8">
                                        <Link to="/booking" >
                                            <Button
                                                variant="ghost"
                                                className={`w-full rounded-xl border-2 ${mod.iconColor} border-current ${mod.hoverBg} hover:text-white group/btn transition-all font-semibold`}
                                            >
                                                Get Started
                                                <ChevronRight className="ml-1 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── RIASEC VISUAL CALLOUT ────────────────── */}
            <section className="py-16 md:py-20 bg-accent relative overflow-hidden">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-secondary/20 rounded-full blur-[100px] pointer-events-none" />

                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-5xl mx-auto text-center space-y-8">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-white/80 text-sm font-semibold border border-white/10">
                            <Shield className="w-4 h-4" />
                            {t("career.frameworkTag")}
                        </div>
                        <h2 className="font-serif text-3xl md:text-4xl font-bold text-white leading-tight">
                            {t("career.frameworkTitle")}
                        </h2>
                        <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
                            {t("career.frameworkDesc")}
                        </p>

                        {/* Aptitude pills */}
                        <div className="flex flex-wrap justify-center gap-3 pt-2">
                            {["Numerical", "Verbal", "Spatial", "Logical", "Organizational"].map((apt, i) => (
                                <span
                                    key={i}
                                    className="px-5 py-2.5 bg-white/10 border border-white/20 rounded-full text-white text-sm font-semibold hover:bg-primary/30 hover:border-primary/50 transition-all cursor-default"
                                >
                                    {apt}
                                </span>
                            ))}
                        </div>

                        <div className="flex flex-wrap justify-center gap-3">
                            {["Realistic", "Investigative", "Artistic", "Social", "Enterprising", "Conventional"].map((r, i) => (
                                <span key={i} className="px-4 py-2 bg-primary/20 border border-primary/30 rounded-full text-primary text-xs font-bold uppercase tracking-wider hover:bg-primary/40 transition-all cursor-default">
                                    {r}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── FAQ SECTION ─────────────────────────── */}
            <section className="py-20 bg-muted/30 border-y border-border/50">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto">
                        <h2 className="font-serif text-3xl font-bold text-accent mb-10 text-center">
                            {t("career.faqTitle")}
                        </h2>
                        <div className="space-y-6">
                            {careerFaqData.map(qa => (
                                <article key={qa.q} className="bg-white rounded-2xl p-6 shadow-sm border border-border/50">
                                    <h3 className="font-bold text-accent mb-3 text-base">{qa.q}</h3>
                                    <p className="text-muted-foreground leading-relaxed text-sm">{qa.a}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── FINAL CTA ───────────────────────────── */}
            <section className="py-24 md:py-32 relative overflow-hidden bg-gradient-to-br from-soft-teal/30 via-white to-soft-orange/30">
                <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[100px] translate-x-1/3 translate-y-1/3 pointer-events-none" />

                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-3xl mx-auto text-center space-y-8">
                        {/* Icon badge */}
                        <div className="flex justify-center">
                            <div className="w-20 h-20 bg-primary/10 rounded-[2rem] flex items-center justify-center border border-primary/20">
                                <RefreshCw className="w-9 h-9 text-primary" />
                            </div>
                        </div>

                        <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-accent leading-tight">
                            {t("career.ctaTitle1")}{" "}
                            <br className="hidden sm:block" />
                            <span className="text-primary">{t("career.ctaTitleHighlight")}</span> {t("career.ctaTitle2")}
                        </h2>

                        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                            {t("career.ctaDesc")}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2 items-center">
                            <Link to="/booking" className="w-full sm:w-auto">
                                <Button className="btn-primary rounded-full px-10 py-7 text-lg shadow-button hover:shadow-elevated transition-all hover:scale-105 active:scale-95 font-semibold group w-full sm:w-auto">
                                    {t("common.bookCall", "Book Your Free Discovery Call")}
                                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </Link>
                            <a
                                href="https://wa.me/919882421008"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-8 py-4 bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold rounded-full transition-all hover:scale-105 active:scale-95 w-full sm:w-auto h-14 flex items-center justify-center shadow-md hover:shadow-lg border-none"
                            >
                                <MessageSquare className="w-5 h-5 mr-2" />
                                Chat on WhatsApp
                            </a>
                        </div>

                        <p className="text-sm text-muted-foreground">
                            ✓ No obligation &nbsp;·&nbsp; ✓ 100% Confidential &nbsp;·&nbsp; ✓ Available Pan-India
                        </p>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
