import { Helmet } from "react-helmet-async";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Globe, CheckCircle2, ArrowRight, Video, Shield, Clock, Brain, GraduationCap, Baby, Heart, Star, MessageSquare, Mail } from "lucide-react";
import { useTranslation } from "react-i18next";

// ─── JSON-LD ──────────────────────────────────────────────────────────────────
const onlineServiceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Decode Minds — Online Counselling India",
    "url": "https://decodeminds.in/#/online-counselling",
    "telephone": "+91-98824-21008",
    "email": "connectdecodeminds@gmail.com",
    "description": "Online psychology and career counselling services by Decode Minds. Access certified psychometric career guidance, CBT mental wellness therapy, and parenting support from anywhere in India via secure video sessions.",
    "serviceType": [
        "Online Career Counselling",
        "Online Mental Health Therapy",
        "Online Psychometric Assessment",
        "Online Parenting Counselling",
        "Online Student Counselling"
    ],
    "areaServed": { "@type": "Country", "name": "India" },
    "availableChannel": {
        "@type": "ServiceChannel",
        "serviceType": "Online",
        "serviceUrl": "https://decodeminds.in/#/booking",
        "availableLanguage": ["English", "Hindi", "Marathi"]
    },
    "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "87",
        "bestRating": "5"
    }
};

const onlineBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://decodeminds.in/" },
        { "@type": "ListItem", "position": 2, "name": "Online Counselling", "item": "https://decodeminds.in/#/online-counselling" }
    ]
};

const useOnlineData = () => {
    const { t } = useTranslation();

    const onlineFaq = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": t("online.faq.1.q", "Is online counselling effective compared to in-person therapy?"),
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": t("online.faq.1.a", "Yes. Research consistently shows that online counselling (also called teletherapy or e-therapy) is equally effective as in-person therapy for anxiety, depression, stress, career guidance, and most psychological concerns. Decode Minds' online sessions follow the same clinical protocols as face-to-face consultations.")
                }
            },
            {
                "@type": "Question",
                "name": t("online.faq.2.q", "How do I start online counselling with Decode Minds?"),
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": t("online.faq.2.a", "Book your free 15-minute discovery call via our booking form. After the call, you will be matched with the right counsellor and scheduled for your first online session. Sessions are conducted via a secure video conferencing platform.")
                }
            },
            {
                "@type": "Question",
                "name": t("online.faq.3.q", "Which cities in India does Decode Minds serve online?"),
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": t("online.faq.3.a", "Decode Minds' online counselling services are available pan-India — including Mumbai, Pune, Delhi, Bengaluru, Chennai, Hyderabad, Kolkata, Ahmedabad, Nashik, and all other cities and towns across India.")
                }
            },
            {
                "@type": "Question",
                "name": t("online.faq.4.q", "Is online career counselling available in Hindi and Marathi?"),
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": t("online.faq.4.a", "Yes. Decode Minds offers online counselling sessions in English, Hindi, and Marathi, making our services accessible to students and families across India regardless of their preferred language.")
                }
            },
            {
                "@type": "Question",
                "name": t("online.faq.5.q", "Is my online counselling session completely private and confidential?"),
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": t("online.faq.5.a", "Absolutely. All online sessions at Decode Minds are conducted on a secure, encrypted platform. All information shared is bound by strict professional ethics and our Privacy Policy. No data is shared with third parties without your express consent.")
                }
            }
        ]
    };

    const features = [
        { icon: Video, title: t("online.features.1.title", "Secure Video Sessions"), desc: t("online.features.1.desc", "Encrypted, private video consultations — as confidential as an in-person session.") },
        { icon: Globe, title: t("online.features.2.title", "Pan-India Access"), desc: t("online.features.2.desc", "Available from any city, town, or village in India. No travel required.") },
        { icon: Clock, title: t("online.features.3.title", "Flexible Scheduling"), desc: t("online.features.3.desc", "Morning, evening, and weekend slots available to fit your study or work schedule.") },
        { icon: Shield, title: t("online.features.4.title", "100% Confidential"), desc: t("online.features.4.desc", "Strict professional ethics and an encrypted platform protect every conversation.") },
        { icon: Star, title: t("online.features.5.title", "Same Clinical Quality"), desc: t("online.features.5.desc", "Research-backed online therapy delivers outcomes identical to in-person care.") },
        { icon: Brain, title: t("online.features.6.title", "Multi-Language"), desc: t("online.features.6.desc", "Sessions in English, Hindi, and Marathi — whichever you're most comfortable in.") }
    ];

    const serviceList = [
        { icon: GraduationCap, title: t("online.services.1.title", "Online Career Counselling"), desc: t("online.services.1.desc", "Psychometric tests + RIASEC mapping + career roadmap — all online. For Class 8–12 students, graduates, and career changers."), link: "/career-counselling" },
        { icon: Brain, title: t("online.services.2.title", "Online Mental Wellness Therapy"), desc: t("online.services.2.desc", "CBT, anxiety management, depression counselling, anger control, and stress reduction — delivered via secure video in your private space."), link: "/mental-wellness" },
        { icon: Baby, title: t("online.services.3.title", "Online Parenting Guidance"), desc: t("online.services.3.desc", "Parent coaching, child behaviour consultations, and developmental milestone assessments — accessible to parents across India."), link: "/parenting-guidance" },
        { icon: Heart, title: t("online.services.4.title", "Online Relationship Counselling"), desc: t("online.services.4.desc", "Pre-marital compatibility analysis, marital harmony, and family conflict resolution via confidential online sessions."), link: "/mental-wellness" }
    ];

    return { onlineFaq, features, serviceList };
};

export default function OnlineCounsellingPage() {
    const { t } = useTranslation();
    const { onlineFaq, features, serviceList } = useOnlineData();
    return (
        <div className="min-h-screen bg-background">
            <Helmet>
                <title>Online Counselling Across India | Career, Mental Wellness &amp; Parenting — Decode Minds</title>
                <meta name="description" content="Access Decode Minds' certified online career counselling, CBT mental wellness therapy, and parenting guidance from anywhere in India. Secure video sessions in English, Hindi & Marathi. Book your free discovery call today." />
                <meta name="keywords" content="online counselling India, online career counselling India, online therapy India, online psychology India, online psychometric test India, best online counsellor India, mental health online India, online career guidance students" />
                <link rel="canonical" href="https://decodeminds.in/#/online-counselling" />
                <script type="application/ld+json">{JSON.stringify(onlineServiceSchema)}</script>
                <script type="application/ld+json">{JSON.stringify(onlineBreadcrumb)}</script>
                <script type="application/ld+json">{JSON.stringify(onlineFaq)}</script>
            </Helmet>

            <Header />

            <main className="pt-20">

                {/* ── Hero ──────────────────────────────────────────────────── */}
                <section className="relative pt-16 pb-20 md:pt-24 md:pb-28 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-white to-secondary/5 -z-10" />
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/8 rounded-full blur-[160px] -z-10" />

                    <div className="container mx-auto px-4">
                        {/* Breadcrumb */}
                        <nav className="text-sm text-muted-foreground mb-8 flex items-center gap-2" aria-label="Breadcrumb">
                            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                            <span>/</span>
                            <span className="text-accent font-medium">Online Counselling India</span>
                        </nav>

                        <div className="max-w-4xl mx-auto text-center space-y-6">
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-semibold">
                                <Globe className="w-3.5 h-3.5" />
                                Available Pan-India — Online
                            </div>

                            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-accent leading-tight tracking-tight">
                                {t("online.title")}
                            </h1>

                            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                                {t("online.subtitle")}
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                                <Link to="/booking">
                                    <Button className="btn-primary rounded-full px-8 py-6 text-base font-semibold shadow-button hover:shadow-elevated transition-all hover:scale-105 group">
                                        {t("online.cta")}
                                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </Link>
                                <a href="https://wa.me/919882421008" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-8 py-6 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold transition-all text-base shadow-md hover:shadow-lg border-none">
                                    <MessageSquare className="w-4 h-4" />
                                    WhatsApp Chat
                                </a>
                            </div>

                            {/* Social proof */}
                            <div className="flex flex-wrap justify-center gap-6 pt-6 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-500" /> No obligation</span>
                                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-500" /> 100% confidential</span>
                                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-500" /> Certified psychologists</span>
                                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-500" /> English, Hindi, Marathi</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── Why Online ────────────────────────────────────────────── */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4">
                        <div className="text-center max-w-3xl mx-auto mb-12">
                            <h2 className="font-serif text-3xl md:text-4xl font-bold text-accent mb-4">
                                Why Choose Online Counselling?
                            </h2>
                            <p className="text-muted-foreground text-lg">
                                Online counselling removes the barriers of geography, commute, and stigma — making expert psychological care accessible to every Indian.
                            </p>
                        </div>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
                            {features.map(f => (
                                <div key={f.title} className="bg-muted/30 rounded-2xl p-6 border border-border/50 hover:shadow-card transition-all group">
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                        <f.icon className="w-6 h-6 text-primary" />
                                    </div>
                                    <h3 className="font-bold text-accent mb-2">{f.title}</h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── Online Services ───────────────────────────────────────── */}
                <section className="py-20 bg-muted/30">
                    <div className="container mx-auto px-4">
                        <div className="text-center max-w-3xl mx-auto mb-12">
                            <h2 className="font-serif text-3xl md:text-4xl font-bold text-accent mb-4">
                                Our Online Services — Available Across India
                            </h2>
                            <p className="text-muted-foreground text-lg">
                                The same certified, evidence-based counselling — now accessible from Mumbai, Delhi, Hyderabad, Bengaluru, Chennai, Kolkata, and every city and town in between.
                            </p>
                        </div>
                        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                            {serviceList.map(svc => (
                                <div key={svc.title} className="bg-white rounded-3xl p-8 shadow-card border border-border/50 hover:shadow-elevated transition-all group">
                                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                        <svc.icon className="w-7 h-7 text-primary" />
                                    </div>
                                    <h3 className="font-serif text-xl font-bold text-accent mb-3">{svc.title}</h3>
                                    <p className="text-muted-foreground leading-relaxed mb-6 text-sm">{svc.desc}</p>
                                    <Link to={svc.link} className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all text-sm">
                                        Learn More <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── How It Works ──────────────────────────────────────────── */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4">
                        <div className="text-center max-w-3xl mx-auto mb-12">
                            <h2 className="font-serif text-3xl md:text-4xl font-bold text-accent mb-4">
                                How to Start Online Counselling with Decode Minds
                            </h2>
                        </div>
                        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
                            {[
                                { step: "01", title: "Book a Free Discovery Call", desc: "Fill in our 2-minute intake form and book your free 15-minute consultation online." },
                                { step: "02", title: "Match with Your Counsellor", desc: "Our team reviews your needs and connects you with the right certified psychologist." },
                                { step: "03", title: "Begin Your Sessions", desc: "Start your scheduled online sessions via our secure, encrypted video platform — from anywhere in India." }
                            ].map(s => (
                                <div key={s.step} className="text-center space-y-4">
                                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto text-2xl font-bold text-primary font-serif">
                                        {s.step}
                                    </div>
                                    <h3 className="font-serif text-lg font-bold text-accent">{s.title}</h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
                                </div>
                            ))}
                        </div>
                        <div className="text-center mt-10">
                            <Link to="/booking">
                                <Button className="btn-primary rounded-full px-10 py-6 font-semibold text-base shadow-button hover:shadow-elevated hover:scale-105 transition-all">
                                    Book Your Free Discovery Call
                                </Button>
                            </Link>
                        </div>
                    </div>
                </section>

                {/* ── FAQ ───────────────────────────────────────────────────── */}
                <section className="py-20 bg-muted/30">
                    <div className="container mx-auto px-4">
                        <div className="max-w-3xl mx-auto">
                            <h2 className="font-serif text-3xl font-bold text-accent mb-10 text-center">
                                Online Counselling FAQs
                            </h2>
                            <div className="space-y-6">
                                {onlineFaq.mainEntity.map(qa => (
                                    <article key={qa.name} className="bg-white rounded-2xl p-6 shadow-sm border border-border/50">
                                        <h3 className="font-bold text-accent mb-3 text-base">{qa.name}</h3>
                                        <p className="text-muted-foreground leading-relaxed text-sm">{qa.acceptedAnswer.text}</p>
                                    </article>
                                ))}
                            </div>
                            <div className="text-center mt-10">
                                <Link to="/faq">
                                    <Button variant="outline" className="rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-5">
                                        View All FAQs
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── CTA ───────────────────────────────────────────────────── */}
                <section className="py-20 bg-accent text-white">
                    <div className="container mx-auto px-4 text-center">
                        <div className="max-w-3xl mx-auto space-y-6">
                            <h2 className="font-serif text-3xl md:text-4xl font-bold">
                                Start Your Online Journey — From Anywhere in India
                            </h2>
                            <p className="text-white/80 text-lg">
                                Whether you're in Mumbai, Delhi, Hyderabad, or a small town — expert counselling is now one click away.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
                                <Link to="/booking">
                                    <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-10 py-6 font-semibold text-base shadow-lg hover:scale-105 transition-all">
                                        Book Online — It's Free to Start
                                    </Button>
                                </Link>
                                <a href="mailto:connectdecodeminds@gmail.com" className="inline-flex items-center justify-center gap-2 px-8 py-6 rounded-full border-2 border-white text-white hover:bg-white hover:text-accent font-semibold transition-all text-base">
                                    <Mail className="w-4 h-4" />
                                    Email Us
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

            </main>

            <Footer />
        </div>
    );
}
