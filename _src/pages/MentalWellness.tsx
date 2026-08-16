import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Breadcrumb } from "@/components/Breadcrumb";
import { useTranslation } from "react-i18next";
import {
    Brain,
    Heart,
    Users,
    CheckCircle2,
    ArrowRight,
    Star,
    Shield,
    Globe,
    Smile,
    Activity,
    MessageCircle,
    RefreshCw,
    ChevronRight,
    Target
} from "lucide-react";

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */

const useWellnessData = () => {
    const { t } = useTranslation();

    const phases = [
        {
            number: "01",
            icon: MessageCircle,
            title: t("wellness.phases.1.title", "The Discovery Session"),
            points: [
                t("wellness.phases.1.points.1", "Provides a confidential, judgment-free initial consultation"),
                t("wellness.phases.1.points.2", "Focuses on identifying core 'mental knots' and emotional landscapes")
            ],
            color: "text-primary",
            bg: "bg-primary/10",
            border: "border-primary/20",
            accent: "bg-primary",
        },
        {
            number: "02",
            icon: Activity,
            title: t("wellness.phases.2.title", "Clinical Root Cause Analysis"),
            points: [
                t("wellness.phases.2.points.1", "Uses specialized psychometric tools to identify root causes instead of treating symptoms"),
                t("wellness.phases.2.points.2", "Uncovers underlying psychological patterns causing ongoing distress")
            ],
            color: "text-secondary",
            bg: "bg-secondary/10",
            border: "border-secondary/20",
            accent: "bg-secondary",
        },
        {
            number: "03",
            icon: Target,
            title: t("wellness.phases.3.title", "Actionable Strategy"),
            points: [
                t("wellness.phases.3.points.1", "Provides highly structured, proactive Cognitive Behavioral Techniques (CBT)"),
                t("wellness.phases.3.points.2", "Equips you with actionable frameworks to build immediate resilience")
            ],
            color: "text-accent",
            bg: "bg-accent/10",
            border: "border-accent/20",
            accent: "bg-accent",
        },
        {
            number: "04",
            icon: Smile,
            title: t("wellness.phases.4.title", "Sustainable Growth"),
            points: [
                t("wellness.phases.4.points.1", "Monitors ongoing progress to maintain long-term emotional equilibrium"),
                t("wellness.phases.4.points.2", "Assists you in consistently advancing toward your true potential")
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
            title: t("wellness.whyUs.1.title", "Led by Clinical Expertise"),
            points: [
                t("wellness.whyUs.1.points.1", "Sessions led by certified expert psychologists, not sales/marketing coaches"),
                t("wellness.whyUs.1.points.2", "Relies on data-backed, evidence-based methodologies instead of toxic positivity")
            ],
            color: "text-primary",
            bg: "bg-primary/8",
        },
        {
            icon: Heart,
            emoji: "❤️",
            title: t("wellness.whyUs.2.title", "Deep Empathy"),
            points: [
                t("wellness.whyUs.2.points.1", "Provides a safe, non-judgmental, and highly confidential environment"),
                t("wellness.whyUs.2.points.2", "Validates your struggles while navigating your healing journey with care")
            ],
            color: "text-secondary",
            bg: "bg-secondary/8",
        },
        {
            icon: Users,
            emoji: "🤝",
            title: t("wellness.whyUs.3.title", "Systemic Approach"),
            points: [
                t("wellness.whyUs.3.points.1", "Analyzes personal, career, and household environments to see the full picture"),
                t("wellness.whyUs.3.points.2", "Provides holistic and systemic coping solutions rather than isolated advice")
            ],
            color: "text-accent",
            bg: "bg-accent/8",
        },
        {
            icon: Globe,
            emoji: "🌍",
            title: t("wellness.whyUs.4.title", "Pan-India Access"),
            points: [
                t("wellness.whyUs.4.points.1", "Provides high-quality professional clinical counselling anywhere in India"),
                t("wellness.whyUs.4.points.2", "Conducted via seamless, secure online therapy video channels")
            ],
            color: "text-primary",
            bg: "bg-primary/8",
        },
        {
            icon: Shield,
            emoji: "🛡️",
            title: t("wellness.whyUs.5.title", "Absolute Confidentiality"),
            points: [
                t("wellness.whyUs.5.points.1", "Secures all assessments, sessions, and records with advanced privacy controls"),
                t("wellness.whyUs.5.points.2", "Follows strict ethical compliance and therapist-client privilege rules")
            ],
            color: "text-secondary",
            bg: "bg-secondary/8",
        },
    ];

    const modules = [
        {
            icon: Brain,
            tag: t("wellness.modules.1.tag", "Individual Care"),
            title: t("wellness.modules.1.title", "Expert Mental Wellness"),
            description: t("wellness.modules.1.desc", "Reclaim your peace of mind. We tackle clinical challenges using structured, evidence-based psychological interventions."),
            points: [
                t("wellness.modules.1.points.1", "Stress & Anxiety Management"),
                t("wellness.modules.1.points.2", "Depression Counselling"),
                t("wellness.modules.1.points.3", "Cognitive Behavioral Techniques")
            ],
            color: "from-primary/20 to-primary/5",
            iconColor: "text-primary",
            iconBg: "bg-primary/10",
            badge: "bg-primary/10 text-primary",
            hoverBg: "hover:bg-primary",
        },
        {
            icon: Heart,
            tag: t("wellness.modules.2.tag", "Personal Growth"),
            title: t("wellness.modules.2.title", "Emotional & Social Wellness"),
            description: t("wellness.modules.2.desc", "Build emotional fortitude. Learn to navigate complex social dynamics and forge a stronger, more resilient self-identity."),
            points: [
                t("wellness.modules.2.points.1", "Anger Management"),
                t("wellness.modules.2.points.2", "Overcoming Social Phobia"),
                t("wellness.modules.2.points.3", "Building Resilience & Self-Esteem")
            ],
            color: "from-secondary/20 to-secondary/5",
            iconColor: "text-secondary",
            iconBg: "bg-secondary/10",
            badge: "bg-secondary/10 text-secondary",
            hoverBg: "hover:bg-secondary",
        },
        {
            icon: Users,
            tag: t("wellness.modules.3.tag", "Couples & Families"),
            title: t("wellness.modules.3.title", "Relationship Harmony"),
            description: t("wellness.modules.3.desc", "Restore broken bonds and build foundational trust. We guide couples and families through conflict toward profound understanding."),
            points: [
                t("wellness.modules.3.points.1", "Pre-Marital Compatibility"),
                t("wellness.modules.3.points.2", "Marital Counselling"),
                t("wellness.modules.3.points.3", "Family Conflict Resolution")
            ],
            color: "from-accent/20 to-accent/5",
            iconColor: "text-accent",
            iconBg: "bg-accent/10",
            badge: "bg-accent/10 text-accent",
            hoverBg: "hover:bg-accent",
        },
        {
            icon: Heart,
            tag: t("wellness.modules.4.tag", "Maternal Care"),
            title: t("wellness.modules.4.title", "Pre & Post Maternity Wellness"),
            description: t("wellness.modules.4.desc", "Navigating the emotional shifts of parenthood. Dedicated support for anxiety, depression, and well-being before and after birth."),
            points: [
                t("wellness.modules.4.points.1", "Postpartum Depression Support"),
                t("wellness.modules.4.points.2", "Pregnancy Anxiety Management"),
                t("wellness.modules.4.points.3", "Transitioning to Motherhood")
            ],
            color: "from-primary/20 to-primary/5",
            iconColor: "text-primary",
            iconBg: "bg-primary/10",
            badge: "bg-primary/10 text-primary",
            hoverBg: "hover:bg-primary",
        },
    ];

    const wellnessFaqData = [
        {
            q: t("wellness.faq.1.q", "What types of mental health challenges do you address?"),
            a: t("wellness.faq.1.a", "We provide CBT and evidence-based counselling for stress management, anxiety, mild-to-moderate depression, social anxiety, anger control, emotional regulation, relationship challenges, and general lifestyle adjustments.")
        },
        {
            q: t("wellness.faq.2.q", "What is Cognitive Behavioral Therapy (CBT)?"),
            a: t("wellness.faq.2.a", "CBT is a highly structured, goal-oriented talk therapy that helps you identify and change negative or unhelpful thought and behavior patterns. It focuses on practical problem-solving in the present, equipping you with actionable coping skills.")
        },
        {
            q: t("wellness.faq.3.q", "Is online therapy as effective as in-person therapy?"),
            a: t("wellness.faq.3.a", "Yes. Numerous international clinical studies confirm that online video therapy generates identical treatment outcomes for anxiety, depression, and stress management as traditional in-person clinical consultations.")
        },
        {
            q: t("wellness.faq.4.q", "Are the sessions confidential?"),
            a: t("wellness.faq.4.a", "Absolutely. Confidentiality is the cornerstone of psychological practice. All information shared during sessions and via assessments is strictly protected and bound by strict ethical standards of professional psychologist-client privilege.")
        },
        {
            q: t("wellness.faq.5.q", "How do I start counselling with Decode Minds?"),
            a: t("wellness.faq.5.a", "You start by booking a free 15-minute discovery call through our website. During this call, our psychologist understands your concerns and helps match you with the right support or counseling roadmap.")
        }
    ];

    const wellnessFaqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": wellnessFaqData.map(item => ({
            "@type": "Question",
            "name": item.q,
            "acceptedAnswer": { "@type": "Answer", "text": item.a }
        }))
    };

    return { phases, whyUs, modules, wellnessFaqData, wellnessFaqSchema };
};

const wellnessBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://decodeminds.in/" },
        { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://decodeminds.in/#/services" },
        { "@type": "ListItem", "position": 3, "name": "Mental Wellness", "item": "https://decodeminds.in/#/mental-wellness" }
    ]
};

export default function MentalWellness() {
    const { t } = useTranslation();
    const { phases, whyUs, modules, wellnessFaqData, wellnessFaqSchema } = useWellnessData();

    return (
        <div className="min-h-screen bg-background flex flex-col font-sans selection:bg-primary/20">
            <Helmet>
                <title>{t("wellness.metaTitle", "Mental Wellness Counselling — CBT, Stress & Anxiety Therapy | Decode Minds")}</title>
                <meta name="description" content={t("wellness.metaDescription", "Expert clinical mental wellness counselling at Decode Minds. We use Cognitive Behavioral Therapy (CBT) and holistic psychological support to help you manage anxiety, depression, anger, and relationship challenges across India.")} />
                <script type="application/ld+json">{JSON.stringify(wellnessBreadcrumb)}</script>
                <script type="application/ld+json">{JSON.stringify(wellnessFaqSchema)}</script>
            </Helmet>

            <Header />

            <main className="flex-grow pt-24 pb-0">
                {/* ── HERO ────────────────────────────────── */}
                <section className="relative px-4 pb-20 pt-16 md:pt-24 overflow-hidden">
                    {/* Background layers */}
                    <div className="absolute inset-0 bg-gradient-to-br from-soft-teal/50 via-white to-soft-orange/40 -z-10" />
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[140px] -translate-y-1/2 translate-x-1/3 -z-10" />
                    <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/3 -z-10" />

                    {/* Floating decorative dots */}
                    <div className="absolute top-32 left-16 w-3 h-3 bg-primary/40 rounded-full animate-pulse hidden md:block" />
                    <div className="absolute top-48 right-24 w-2 h-2 bg-secondary/50 rounded-full animate-pulse hidden md:block" style={{ animationDelay: "1s" }} />
                    <div className="absolute bottom-24 left-1/4 w-2 h-2 bg-accent/40 rounded-full animate-pulse hidden md:block" style={{ animationDelay: "2s" }} />

                    <div className="container mx-auto text-center relative z-10 max-w-4xl">
                        <Breadcrumb
                            className="mb-8 justify-center"
                            items={[
                                { label: t("nav.home", "Home"), to: "/" },
                                { label: t("nav.services", "Services"), to: "/services" },
                                { label: t("nav.mentalWellness", "Mental Wellness") }
                            ]}
                        />
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="space-y-8"
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-semibold">
                                <Star className="w-3.5 h-3.5 fill-current" />
                                {t("mental.heroTag")}
                            </div>

                            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-accent leading-[1.1] tracking-tight">
                                {t("mental.heroTitle")}
                            </h1>

                            <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-2xl mx-auto font-light">
                                {t("mental.heroDesc")}
                            </p>

                            <div className="pt-4 flex justify-center">
                                <Link to="/booking" >
                                    <Button className="btn-primary rounded-full px-10 py-7 text-lg shadow-button hover:shadow-elevated transition-all hover:scale-105 active:scale-95 font-semibold group">
                                        {t("common.bookCall", "Book Your Free Discovery Call")}
                                        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* ── HOW IT WORKS ────────────────────────── */}
                <section className="py-20 md:py-28 bg-white relative overflow-hidden">
                    <div className="absolute top-1/2 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                    <div className="container mx-auto px-4">
                        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20 space-y-4">
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-accent/10 rounded-full text-accent text-xs font-bold uppercase tracking-widest">
                                {t("mental.signsTag")}
                            </div>
                            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-accent leading-tight">
                                {t("mental.signsTitle")}
                            </h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                {t("mental.signsDesc")}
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
                                        <div className="absolute -top-4 left-8 px-3 py-1 bg-accent text-white text-xs font-bold rounded-full tracking-widest">
                                            {t("wellness.phaseLabel", "Phase")} {phase.number}
                                        </div>

                                        <div className={`w-14 h-14 rounded-2xl ${phase.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform mt-2`}>
                                            <phase.icon className={`w-7 h-7 ${phase.color}`} />
                                        </div>

                                        <h3 className="font-serif text-lg font-bold text-accent mb-3 leading-snug">
                                            {phase.title}
                                        </h3>
                                        <ul className="space-y-2 mt-2 flex-grow">
                                            {phase.points.map((pt, j) => (
                                                <li key={j} className="flex items-start gap-2.5 text-xs text-muted-foreground">
                                                    <CheckCircle2 className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 ${phase.color}`} />
                                                    <span>{pt}</span>
                                                </li>
                                            ))}
                                        </ul>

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
                                {t("mental.conditionsTag")}
                            </div>
                            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-accent leading-tight">
                                {t("mental.conditionsTitle")}
                            </h2>
                            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                                {t("mental.conditionsDesc")}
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
                                {t("wellness.corePillarsTag", "Core Pillars")}
                            </div>
                            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-accent leading-tight">
                                {t("wellness.corePillarsTitle", "Comprehensive Wellness Support")}
                            </h2>
                            <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                            {modules.map((mod, i) => (
                                <div
                                    key={i}
                                    className={`group relative rounded-[2.5rem] overflow-hidden border border-border/50 shadow-card hover:shadow-elevated hover:-translate-y-3 transition-all duration-500 bg-gradient-to-br ${mod.color} bg-white`}
                                >
                                    <div className={`h-1.5 w-full bg-gradient-to-r ${mod.color.replace("from-", "from-").replace("/20", "").replace("/5", "")}`} />

                                    <div className="p-8 bg-white">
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
                                                    {t("wellness.getStarted", "Get Started")}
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

                {/* ── INTERNAL/CLINICAL CALLOUT ────────────────── */}
                <section className="py-16 md:py-20 bg-accent relative overflow-hidden">
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
                    <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-secondary/20 rounded-full blur-[100px] pointer-events-none" />

                    <div className="container mx-auto px-4 relative z-10">
                        <div className="max-w-5xl mx-auto text-center space-y-8">
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-white/80 text-sm font-semibold border border-white/10">
                                <Shield className="w-4 h-4" />
                                {t("wellness.clinicalPhilosophyTag", "Our Clinical Philosophy")}
                            </div>
                            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white leading-tight">
                                {t("wellness.clinicalPhilosophyTitle", "Integrated Cognitive Behavioral Therapy")}
                            </h2>
                            <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
                                {t("wellness.clinicalPhilosophyDesc", "We utilize scientifically matched strategies customized for your unique mental landscape. Rather than just offering a listening ear, we map out ")} <strong className="text-primary">{t("wellness.clinicalPhilosophyDescHighlight", "sustainable coping mechanisms")}</strong> {t("wellness.clinicalPhilosophyDescTail", "and long-term emotional intelligence skills.")}
                            </p>

                            <div className="flex flex-wrap justify-center gap-3 pt-2">
                                {[t("wellness.aptitudeChips.1", "Stress Management"), t("wellness.aptitudeChips.2", "Anger Control"), t("wellness.aptitudeChips.3", "Anxiety Reduction"), t("wellness.aptitudeChips.4", "Behavioral Adjustment"), t("wellness.aptitudeChips.5", "Emotional Agility")].map((apt, i) => (
                                    <span
                                        key={i}
                                        className="px-5 py-2.5 bg-white/10 border border-white/20 rounded-full text-white text-sm font-semibold hover:bg-primary/30 hover:border-primary/50 transition-all cursor-default"
                                    >
                                        {apt}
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
                                {t("wellness.faqTitle", "Mental Wellness FAQs")}
                            </h2>
                            <div className="space-y-6">
                                {wellnessFaqData.map(qa => (
                                    <article key={qa.q} className="bg-white rounded-2xl p-6 shadow-sm border border-border/50 text-left">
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
                            <div className="flex justify-center">
                                <div className="w-20 h-20 bg-primary/10 rounded-[2rem] flex items-center justify-center border border-primary/20">
                                    <RefreshCw className="w-9 h-9 text-primary" />
                                </div>
                            </div>

                            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-accent leading-tight">
                                {t("mental.ctaTitle")}
                            </h2>

                            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                                {t("mental.ctaDesc")}
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2 items-center">
                                <Link to="/booking" >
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
                                    {t("wellness.chatWhatsApp", "Chat on WhatsApp")}
                                </a>
                            </div>

                            <p className="text-sm text-muted-foreground">
                                ✓ {t("wellness.noObligation", "No obligation")} &nbsp;·&nbsp; ✓ {t("wellness.confidential", "100% Confidential")} &nbsp;·&nbsp; ✓ {t("wellness.panIndia", "Available Pan-India")}
                            </p>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
