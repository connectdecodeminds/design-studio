import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Breadcrumb } from "@/components/Breadcrumb";
import { useTranslation } from "react-i18next";
import {
    Baby,
    Heart,
    Users,
    CheckCircle2,
    ArrowRight,
    Brain,
    Star,
    Shield,
    Globe,
    Smile,
    Activity,
    MessageCircle,
    RefreshCw,
    ChevronRight,
    Puzzle
} from "lucide-react";

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */

const useParentingData = () => {
    const { t } = useTranslation();

    const phases = [
        {
            number: "01",
            icon: MessageCircle,
            title: t("parenting.phases.1.title", "Parent Consultation"),
            points: [
                t("parenting.phases.1.points.1", "Judgment-free dialogue to understand underlying household dynamics"),
                t("parenting.phases.1.points.2", "Focuses on identifying behavioral patterns, academic struggles, and parenting concerns")
            ],
            color: "text-primary",
            bg: "bg-primary/10",
            border: "border-primary/20",
            accent: "bg-primary",
        },
        {
            number: "02",
            icon: Activity,
            title: t("parenting.phases.2.title", "Child Assessment"),
            points: [
                t("parenting.phases.2.points.1", "Gentle and age-appropriate interactions tailored to the child's comfort"),
                t("parenting.phases.2.points.2", "Scientific psychometric evaluations to map emotional milestones and anxiety root causes")
            ],
            color: "text-secondary",
            bg: "bg-secondary/10",
            border: "border-secondary/20",
            accent: "bg-secondary",
        },
        {
            number: "03",
            icon: Puzzle,
            title: t("parenting.phases.3.title", "Bridge Building"),
            points: [
                t("parenting.phases.3.points.1", "Reconciles the child's inner perspective with realistic parental expectations"),
                t("parenting.phases.3.points.2", "Develops customized communication systems to foster a cooperative home environment")
            ],
            color: "text-accent",
            bg: "bg-accent/10",
            border: "border-accent/20",
            accent: "bg-accent",
        },
        {
            number: "04",
            icon: Smile,
            title: t("parenting.phases.4.title", "Structured Support"),
            points: [
                t("parenting.phases.4.points.1", "Equips parents with actionable positive reinforcement and boundary-setting strategies"),
                t("parenting.phases.4.points.2", "Focuses on nurturing long-term emotional intelligence and self-regulation in children")
            ],
            color: "text-primary",
            bg: "bg-primary/10",
            border: "border-primary/20",
            accent: "bg-primary",
        },
    ];

    const whyUs = [
        {
            icon: Users,
            emoji: "👨‍👩‍👧",
            title: t("parenting.whyUs.1.title", "Family-Centric Approach"),
            description: t("parenting.whyUs.1.desc", "We believe the environment shapes the child. By guiding the guardians alongside the child, we ensure holistic and sustainable behavioral changes."),
            color: "text-primary",
            bg: "bg-primary/8",
        },
        {
            icon: Heart,
            emoji: "❤️",
            title: t("parenting.whyUs.2.title", "Empathetic Coaching"),
            description: t("parenting.whyUs.2.desc", "Parenting is challenging. We provide a profoundly safe space free of judgment, acknowledging the difficulties and celebrating small victories."),
            color: "text-secondary",
            bg: "bg-secondary/8",
        },
        {
            icon: Brain,
            emoji: "🧠",
            title: t("parenting.whyUs.3.title", "Clinical Frameworks"),
            description: t("parenting.whyUs.3.desc", "Relying on established child psychology and cognitive behavioral techniques, we offer scientifically backed strategies rather than generic advice."),
            color: "text-accent",
            bg: "bg-accent/8",
        },
    ];

    const modules = [
        {
            icon: Heart,
            tag: t("parenting.modules.1.tag", "For Guardians"),
            title: t("parenting.modules.1.title", "Parenting & Developmental Coaching"),
            description: t("parenting.modules.1.desc", "Equipping you with the right tools to navigate the complex journey of raising a resilient, emotionally secure child."),
            points: [
                t("parenting.modules.1.points.1", "Guidance on positive reinforcement"),
                t("parenting.modules.1.points.2", "Handling tantrums effectively"),
                t("parenting.modules.1.points.3", "Ensuring key emotional milestones")
            ],
            color: "from-primary/20 to-primary/5",
            iconColor: "text-primary",
            iconBg: "bg-primary/10",
            badge: "bg-primary/10 text-primary",
            hoverBg: "hover:bg-primary",
        },
        {
            icon: Baby,
            tag: t("parenting.modules.2.tag", "For the Child"),
            title: t("parenting.modules.2.title", "Child Guidance & Behavior"),
            description: t("parenting.modules.2.desc", "Helping children understand their emotions, channel their energy productively, and build strong foundations."),
            points: [
                t("parenting.modules.2.points.1", "Focus and discipline"),
                t("parenting.modules.2.points.2", "Building social confidence"),
                t("parenting.modules.2.points.3", "Nurturing Emotional Intelligence")
            ],
            color: "from-secondary/20 to-secondary/5",
            iconColor: "text-secondary",
            iconBg: "bg-secondary/10",
            badge: "bg-secondary/10 text-secondary",
            hoverBg: "hover:bg-secondary",
        },
        {
            icon: Puzzle,
            tag: t("parenting.modules.3.tag", "Ages 1-5"),
            title: t("parenting.modules.3.title", "Early Childhood Development"),
            description: t("parenting.modules.3.desc", "Foundational behavioral support and developmental milestone assessments for early years."),
            points: [
                t("parenting.modules.3.points.1", "Developmental milestone assessment"),
                t("parenting.modules.3.points.2", "Play therapy & behavior foundations"),
                t("parenting.modules.3.points.3", "Positive parenting coaching")
            ],
            color: "from-primary/20 to-primary/5",
            iconColor: "text-primary",
            iconBg: "bg-primary/10",
            badge: "bg-primary/10 text-primary",
            hoverBg: "hover:bg-primary",
        },
        {
            icon: Smile,
            tag: t("parenting.modules.4.tag", "Ages 6-12"),
            title: t("parenting.modules.4.title", "Primary School Support"),
            description: t("parenting.modules.4.desc", "Navigating early academic challenges and establishing core emotional intelligence."),
            points: [
                t("parenting.modules.4.points.1", "Emotional Intelligence (EQ) for kids"),
                t("parenting.modules.4.points.2", "Academic interest exploration"),
                t("parenting.modules.4.points.3", "Social skills building")
            ],
            color: "from-secondary/20 to-secondary/5",
            iconColor: "text-secondary",
            iconBg: "bg-secondary/10",
            badge: "bg-secondary/10 text-secondary",
            hoverBg: "hover:bg-secondary",
        },
    ];

    const parentingFaqData = [
        {
            q: t("parenting.faq.1.q", "What is parenting and child guidance counselling?"),
            a: t("parenting.faq.1.a", "Parenting counselling is a supportive, research-backed guidance process that helps parents understand their child's developmental and emotional needs. It equips guardians with techniques to manage behavioral concerns, handle electronic screen addiction, establish boundaries, and reduce academic test stress in children aged 1–18.")
        },
        {
            q: t("parenting.faq.2.q", "Do you counsel the parent, the child, or both?"),
            a: t("parenting.faq.2.a", "We believe in a systemic, family-centric approach. Depending on the child's age, sessions may involve parents alone, children alone, or joint sessions to address communication gaps and build a cooperative home environment.")
        },
        {
            q: t("parenting.faq.3.q", "What types of child behavior concerns do you address?"),
            a: t("parenting.faq.3.a", "We address tantrums, screen/gaming addiction, academic exam anxiety, social isolation, ADHD/attention issues, school refusal behavior, aggression, sibling rivalry, and developmental adjustments.")
        },
        {
            q: t("parenting.faq.4.q", "Is child counselling effective online?"),
            a: t("parenting.faq.4.a", "Yes. For younger children, counselling often focuses heavily on coaching parents in positive parenting strategies, which is extremely effective online. For older children and adolescents, online video counselling provides a comfortable, private format they respond very well to.")
        },
        {
            q: t("parenting.faq.5.q", "How many sessions are typically required?"),
            a: t("parenting.faq.5.a", "Every family is unique. We start with a 15-minute discovery call, followed by a comprehensive assessment session. We then develop a customized 4-session or 8-session workspace depending on your family's needs.")
        }
    ];

    const parentingFaqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": parentingFaqData.map(item => ({
            "@type": "Question",
            "name": item.q,
            "acceptedAnswer": { "@type": "Answer", "text": item.a }
        }))
    };

    return { phases, whyUs, modules, parentingFaqData, parentingFaqSchema };
};

const parentingBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://decodeminds.in/" },
        { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://decodeminds.in/#/services" },
        { "@type": "ListItem", "position": 3, "name": "Parenting", "item": "https://decodeminds.in/#/parenting-guidance" }
    ]
};

export default function ParentingGuidance() {
    const { t } = useTranslation();
    const { phases, whyUs, modules, parentingFaqData, parentingFaqSchema } = useParentingData();

    return (
        <div className="min-h-screen bg-background flex flex-col font-sans selection:bg-primary/20">
            <Helmet>
                <title>{t("parenting.metaTitle", "Parenting & Child Guidance | Decode Minds")}</title>
                <meta name="description" content={t("parenting.metaDescription", "Guiding the guardians to help the child. Expert parenting coaching and child behavioral guidance.")} />
                <script type="application/ld+json">{JSON.stringify(parentingBreadcrumb)}</script>
                <script type="application/ld+json">{JSON.stringify(parentingFaqSchema)}</script>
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
                                { label: "Home", to: "/" },
                                { label: "Services", to: "/services" },
                                { label: "Parenting Guidance" }
                            ]}
                        />
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="space-y-8"
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-semibold uppercase tracking-wide">
                                <Star className="w-3.5 h-3.5 fill-current" />
                                {t("parenting.heroTag")}
                            </div>

                            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-accent leading-[1.1] tracking-tight">
                                {t("parenting.heroTitle")}
                            </h1>

                            <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-2xl mx-auto font-light">
                                {t("parenting.heroDesc")}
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

                {/* ── SPECIALIZATION MODULES ──────────────── */}
                <section className="py-20 md:py-28 bg-white relative overflow-hidden">
                    <div className="absolute top-1/2 left-0 w-72 h-72 bg-secondary/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2 pointer-events-none" />

                    <div className="container mx-auto px-4 relative z-10">
                        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20 space-y-4">
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-secondary/10 rounded-full text-secondary text-xs font-bold uppercase tracking-widest">
                                {t("parenting.modulesTag")}
                            </div>
                            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-accent leading-tight">
                                {t("parenting.modulesTitle")}
                            </h2>
                            <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
                            {modules.map((mod, i) => (
                                <div
                                    key={i}
                                    className={`group relative rounded-[2.5rem] overflow-hidden border border-border/50 shadow-card hover:shadow-elevated hover:-translate-y-3 transition-all duration-500 bg-gradient-to-br ${mod.color} bg-white`}
                                >
                                    <div className={`h-1.5 w-full bg-gradient-to-r ${mod.color.replace("from-", "from-").replace("/20", "").replace("/5", "")}`} />

                                    <div className="p-8 bg-white h-full flex flex-col">
                                        <span className={`inline-block text-[10px] self-start font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-6 ${mod.badge}`}>
                                            {mod.tag}
                                        </span>

                                        <div className={`w-14 h-14 rounded-2xl ${mod.iconBg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                            <mod.icon className={`w-7 h-7 ${mod.iconColor}`} />
                                        </div>

                                        <h3 className="font-serif text-2xl font-bold text-accent mb-3">{mod.title}</h3>
                                        <p className="text-muted-foreground text-sm leading-relaxed mb-6">{mod.description}</p>

                                        <ul className="space-y-3 mb-8">
                                            {mod.points.map((pt, j) => (
                                                <li key={j} className="flex items-center gap-3 text-sm text-muted-foreground">
                                                    <CheckCircle2 className={`w-5 h-5 flex-shrink-0 ${mod.iconColor}`} />
                                                    {pt}
                                                </li>
                                            ))}
                                        </ul>

                                        <div className="mt-auto">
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

                {/* ── HOW IT WORKS ────────────────────────── */}
                <section className="py-20 md:py-28 bg-muted/30 relative overflow-hidden">
                    <div className="absolute top-1/2 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                    <div className="container mx-auto px-4">
                        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20 space-y-4">
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-accent/10 rounded-full text-accent text-xs font-bold uppercase tracking-widest">
                                {t("parenting.processTag", "The Process")}
                            </div>
                            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-accent leading-tight">
                                {t("parenting.processTitle", "Healing Step-by-Step")}
                            </h2>
                            <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
                        </div>

                        <div className="relative">
                            <div className="hidden lg:block absolute top-20 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-primary via-secondary to-accent opacity-20 z-0" />

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 relative z-10">
                                {phases.map((phase, i) => (
                                    <div
                                        key={i}
                                        className="group relative bg-white rounded-[2rem] p-8 border border-border/60 shadow-card hover:shadow-elevated hover:-translate-y-2 transition-all duration-500 flex flex-col"
                                    >
                                        <div className="absolute -top-4 left-8 px-3 py-1 bg-accent text-white text-xs font-bold rounded-full tracking-widest">
                                            Phase {phase.number}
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

                {/* ── INTERNAL/CLINICAL CALLOUT ────────────────── */}
                <section className="py-16 md:py-20 bg-accent relative overflow-hidden">
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
                    <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-secondary/20 rounded-full blur-[100px] pointer-events-none" />

                    <div className="container mx-auto px-4 relative z-10">
                        <div className="max-w-5xl mx-auto text-center space-y-8">
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-white/80 text-sm font-semibold border border-white/10">
                                <Shield className="w-4 h-4" />
                                {t("parenting.clinicalPhilosophyTag", "Our Clinical Philosophy")}
                            </div>
                            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white leading-tight">
                                {t("parenting.clinicalPhilosophyTitle", "Integrated Family Intelligence")}
                            </h2>
                            <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
                                {t("parenting.clinicalPhilosophyDescMain", "A child's emotional landscape is directly influenced by their environment. We don't isolate the child; we connect their behaviors to familial dynamics, providing ")}
                                <strong className="text-primary">{t("parenting.clinicalPhilosophyDescHighlight", "unified, systemic solutions")}</strong>{t("parenting.clinicalPhilosophyDescSuffix", ".")}
                            </p>

                            <div className="flex flex-wrap justify-center gap-3 pt-2">
                                {[
                                    t("parenting.aptitudeChips.1", "Positive Reinforcement"),
                                    t("parenting.aptitudeChips.2", "Active Listening"),
                                    t("parenting.aptitudeChips.3", "Behavioral Boundaries"),
                                    t("parenting.aptitudeChips.4", "Emotional Validation"),
                                    t("parenting.aptitudeChips.5", "Collaborative Problem Solving")
                                ].map((apt, i) => (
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
                                {t("parenting.faqTitle", "Parenting & Child Guidance FAQs")}
                            </h2>
                            <div className="space-y-6">
                                {parentingFaqData.map(qa => (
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
                                {t("parenting.ctaTitle")}
                            </h2>

                            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                                {t("parenting.ctaDesc")}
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
                                    Chat on WhatsApp
                                </a>
                            </div>

                            <p className="text-sm text-muted-foreground">
                                ✓ No obligation &nbsp;·&nbsp; ✓ 100% Confidential &nbsp;·&nbsp; ✓ Available Pan-India
                            </p>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
