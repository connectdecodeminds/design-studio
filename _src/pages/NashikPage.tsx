import { Helmet } from "react-helmet-async";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { MapPin, MessageSquare, Mail, Clock, CheckCircle2, ArrowRight, Star, Brain, Heart, GraduationCap, Baby } from "lucide-react";
import { useTranslation } from "react-i18next";

// ─── JSON-LD: LocalBusiness + location-specific BreadcrumbList ───────────────
const nashikLocalSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService", "MentalHealthBusiness"],
    "name": "Decode Minds Nashik",
    "url": "https://decodeminds.in/#/nashik",
    "telephone": "+91-98824-21008",
    "email": "connectdecodeminds@gmail.com",
    "image": "https://decodeminds.in/apple-icon.png",
    "priceRange": "₹₹",
    "description": "Decode Minds is Nashik's leading psychology and career counselling centre, offering certified psychometric career guidance, CBT-based mental wellness therapy, and parenting support to students, professionals, and families in Nashik, Maharashtra.",
    "address": {
        "@type": "PostalAddress",
        "streetAddress": "M-15, Business Square, Canada Corner",
        "addressLocality": "Nashik",
        "addressRegion": "Maharashtra",
        "postalCode": "422001",
        "addressCountry": "IN"
    },
    "geo": {
        "@type": "GeoCoordinates",
        "latitude": 19.9975,
        "longitude": 73.7898
    },
    "openingHoursSpecification": [
        {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            "opens": "09:00",
            "closes": "20:00"
        },
        {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": "Saturday",
            "opens": "09:00",
            "closes": "17:00"
        }
    ],
    "areaServed": [
        { "@type": "City", "name": "Nashik" },
        { "@type": "City", "name": "Nandgaon" },
        { "@type": "City", "name": "Sinnar" },
        { "@type": "State", "name": "Maharashtra" }
    ],
    "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "87",
        "bestRating": "5"
    }
};

const nashikBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://decodeminds.in/" },
        { "@type": "ListItem", "position": 2, "name": "Nashik Counselling", "item": "https://decodeminds.in/#/nashik" }
    ]
};

const useNashikData = () => {
    const { t } = useTranslation();

    const nashikFaq = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": t("nashik.faq.1.q", "Where is Decode Minds located in Nashik?"),
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": t("nashik.faq.1.a", "Decode Minds serves clients across Nashik, Maharashtra. Sessions are available both online and in-person. Contact us at +91-98824-21008 or connectdecodeminds@gmail.com to confirm our current session location and availability in your area of Nashik.")
                }
            },
            {
                "@type": "Question",
                "name": t("nashik.faq.2.q", "What counselling services does Decode Minds offer in Nashik?"),
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": t("nashik.faq.2.a", "In Nashik, Decode Minds offers career counselling with psychometric testing, mental wellness therapy (CBT for anxiety, depression, stress), parenting and child development guidance, and adolescent counselling for students from Class 8 through college.")
                }
            },
            {
                "@type": "Question",
                "name": t("nashik.faq.3.q", "Is the best career counsellor in Nashik available online?"),
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": t("nashik.faq.3.a", "Yes. Decode Minds offers online counselling sessions accessible to Nashik residents who prefer digital consultation. All online sessions are conducted over a secure video platform and are fully confidential.")
                }
            },
            {
                "@type": "Question",
                "name": t("nashik.faq.4.q", "What is the fee for counselling in Nashik at Decode Minds?"),
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": t("nashik.faq.4.a", "Decode Minds offers a free 15-minute discovery call to understand your needs before recommending a programme. Session fees vary by service type. Contact us at +91-98824-21008 for current pricing and package details.")
                }
            }
        ]
    };

    const services = [
        {
            icon: GraduationCap,
            title: t("nashik.services.1.title", "Career Counselling & Psychometric Testing"),
            desc: t("nashik.services.1.desc", "RIASEC-based stream selection, college mapping, and career clarity for students in Nashik's top schools (Class 8–12, graduates)."),
            link: "/career-counselling",
            color: "text-primary",
            bg: "bg-primary/10"
        },
        {
            icon: Brain,
            title: t("nashik.services.2.title", "Mental Wellness & CBT Therapy"),
            desc: t("nashik.services.2.desc", "Cognitive Behavioral Therapy for Nashik residents managing anxiety, exam stress, depression, anger, and relationship difficulties."),
            link: "/mental-wellness",
            color: "text-secondary",
            bg: "bg-secondary/10"
        },
        {
            icon: Baby,
            title: t("nashik.services.3.title", "Parenting & Child Development"),
            desc: t("nashik.services.3.desc", "Evidence-based parenting coaching and child behaviour assessments for families in Nashik, tailored to local cultural context."),
            link: "/parenting-guidance",
            color: "text-accent",
            bg: "bg-accent/10"
        },
        {
            icon: Heart,
            title: t("nashik.services.4.title", "Relationship & Family Counselling"),
            desc: t("nashik.services.4.desc", "Pre-marital compatibility, marital harmony, and family conflict resolution for couples and families across Nashik district."),
            link: "/mental-wellness",
            color: "text-primary",
            bg: "bg-primary/10"
        }
    ];

    return { nashikFaq, services };
};

const keywords = [
    "Career counsellor in Nashik",
    "Psychologist in Nashik",
    "Mental health counselling Nashik",
    "Best career counselling centre Nashik",
    "Stream selection guidance Nashik",
    "Child psychologist Nashik",
    "Anxiety counselling Nashik",
    "Psychometric test Nashik",
    "Parenting counsellor Nashik"
];

export default function NashikPage() {
    const { t } = useTranslation();
    const { nashikFaq, services } = useNashikData();
    return (
        <div className="min-h-screen bg-background">
            <Helmet>
                <title>Career Counselling &amp; Psychology in Nashik | Decode Minds — Nashik's #1 Counselling Centre</title>
                <meta name="description" content="Decode Minds is Nashik's leading psychology and career counselling centre. Get certified psychometric career guidance, CBT mental wellness therapy, and expert parenting support for students and families in Nashik, Maharashtra." />
                <meta name="keywords" content="career counsellor Nashik, psychologist Nashik, mental health counselling Nashik, child psychologist Nashik, stream selection Nashik, anxiety therapy Nashik, career guidance Nashik students" />
                <meta name="geo.region" content="IN-MH" />
                <meta name="geo.placename" content="Nashik, Maharashtra, India" />
                <meta name="geo.position" content="19.9975;73.7898" />
                <meta name="ICBM" content="19.9975, 73.7898" />
                <link rel="canonical" href="https://decodeminds.in/#/nashik" />
                <script type="application/ld+json">{JSON.stringify(nashikLocalSchema)}</script>
                <script type="application/ld+json">{JSON.stringify(nashikBreadcrumb)}</script>
                <script type="application/ld+json">{JSON.stringify(nashikFaq)}</script>
            </Helmet>

            <Header />

            <main className="pt-20">

                {/* ── Hero ──────────────────────────────────────────────────── */}
                <section className="relative pt-16 pb-20 md:pt-24 md:pb-28 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-soft-teal/40 via-white to-soft-orange/30 -z-10" />
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[140px] -translate-y-1/3 translate-x-1/3 -z-10" />

                    <div className="container mx-auto px-4">
                        {/* Breadcrumb */}
                        <nav className="text-sm text-muted-foreground mb-8 flex items-center gap-2" aria-label="Breadcrumb">
                            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                            <span>/</span>
                            <span className="text-accent font-medium">Nashik</span>
                        </nav>

                        <div className="max-w-4xl mx-auto text-center space-y-6">
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-semibold">
                                <MapPin className="w-3.5 h-3.5" />
                                M-15, Business Square, Canada Corner, Nashik
                            </div>

                            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-accent leading-tight tracking-tight">
                                Nashik's Leading{" "}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Career Counselling</span>
                                {" "}&amp; Psychology Centre
                            </h1>

                            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                                Decode Minds brings <strong>certified psychometric career guidance</strong>, <strong>CBT-based mental wellness therapy</strong>, and <strong>expert parenting support</strong> to students, professionals, and families across Nashik — both in-person and online.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                                <Link to="/booking">
                                    <Button className="btn-primary rounded-full px-8 py-6 text-base font-semibold shadow-button hover:shadow-elevated transition-all hover:scale-105 group">
                                        Book Your Free Discovery Call
                                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </Link>
                                <a href="https://wa.me/919882421008" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-8 py-6 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold transition-all text-base shadow-md hover:shadow-lg border-none">
                                    <MessageSquare className="w-4 h-4" />
                                    WhatsApp Chat
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── Trust Indicators ──────────────────────────────────────── */}
                <section className="py-8 bg-white border-y border-border/50">
                    <div className="container mx-auto px-4">
                        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                            {[
                                { value: "500+", label: "Students Guided" },
                                { value: "4.9★", label: "Average Rating" },
                                { value: "3+", label: "Years in Nashik" },
                                { value: "100%", label: "Confidential" }
                            ].map(stat => (
                                <div key={stat.label} className="space-y-1">
                                    <div className="text-2xl md:text-3xl font-bold text-primary">{stat.value}</div>
                                    <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── Services in Nashik ────────────────────────────────────── */}
                <section className="py-20 md:py-24">
                    <div className="container mx-auto px-4">
                        <div className="text-center max-w-3xl mx-auto mb-12">
                            <h2 className="font-serif text-3xl md:text-4xl font-bold text-accent mb-4">
                                Our Counselling Services in Nashik
                            </h2>
                            <p className="text-muted-foreground text-lg leading-relaxed">
                                Decode Minds serves Nashik's students, parents, and professionals with a full spectrum of evidence-based psychological and career counselling services.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                            {services.map(svc => (
                                <div key={svc.title} className="bg-white rounded-3xl p-8 shadow-card border border-border/50 hover:shadow-elevated transition-all group">
                                    <div className={`w-14 h-14 rounded-2xl ${svc.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                        <svc.icon className={`w-7 h-7 ${svc.color}`} />
                                    </div>
                                    <h3 className="font-serif text-xl font-bold text-accent mb-3">{svc.title}</h3>
                                    <p className="text-muted-foreground leading-relaxed mb-6">{svc.desc}</p>
                                    <Link to={svc.link} className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all text-sm">
                                        Learn More <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── Why Choose Decode Minds in Nashik ────────────────────── */}
                <section className="py-20 bg-muted/30">
                    <div className="container mx-auto px-4">
                        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
                            <div className="space-y-6">
                                <h2 className="font-serif text-3xl md:text-4xl font-bold text-accent leading-tight">
                                    Why Nashik Families &amp; Students Choose Decode Minds
                                </h2>
                                <p className="text-muted-foreground leading-relaxed text-lg">
                                    Unlike generic online platforms, Decode Minds combines clinical psychological expertise with a deep understanding of the Nashik academic and cultural environment — from competitive exam pressure to local career opportunities.
                                </p>
                                <ul className="space-y-4">
                                    {[
                                        "Certified psychologists — not just career consultants",
                                        "Psychometric tests validated for Indian students",
                                        "Available in English, Hindi & Marathi",
                                        "Online + in-person sessions across Nashik",
                                        "Specialized stream selection for SSC, HSC students",
                                        "Parent-student joint counselling available"
                                    ].map(point => (
                                        <li key={point} className="flex items-start gap-3 text-base text-foreground">
                                            <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Contact Card */}
                            <div className="bg-white rounded-3xl p-8 shadow-elevated border border-border/50">
                                <h3 className="font-serif text-2xl font-bold text-accent mb-6">Get in Touch — Nashik</h3>
                                <div className="space-y-5">
                                    <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-2xl">
                                        <MessageSquare className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                                        <div>
                                            <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">WhatsApp</div>
                                            <a href="https://wa.me/919882421008" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#25D366] hover:text-[#20bd5a] transition-colors text-sm">Chat on WhatsApp</a>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-2xl">
                                        <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                                        <div>
                                            <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">Email</div>
                                            <a href="mailto:connectdecodeminds@gmail.com" className="font-semibold text-accent hover:text-primary transition-colors text-sm">connectdecodeminds@gmail.com</a>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-2xl">
                                        <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                                        <div>
                                            <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">Location</div>
                                            <p className="font-semibold text-accent">M-15, Business Square, Canada Corner, Nashik, Maharashtra — 422001</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-2xl">
                                        <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                                        <div>
                                            <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">Hours</div>
                                            <p className="font-semibold text-accent">Mon–Fri: 9 AM – 8 PM</p>
                                            <p className="text-sm text-muted-foreground">Sat: 9 AM – 5 PM</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-8">
                                    <Link to="/booking">
                                        <Button className="btn-primary w-full rounded-full py-6 font-semibold text-base">
                                            Book Your Free Discovery Call
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── SEO Keyword Tags ──────────────────────────────────────── */}
                <section className="py-12 bg-white border-t border-border/50">
                    <div className="container mx-auto px-4">
                        <div className="max-w-4xl mx-auto">
                            <h2 className="font-serif text-2xl font-bold text-accent mb-6 text-center">We Help Nashik Residents Search For:</h2>
                            <div className="flex flex-wrap justify-center gap-3">
                                {keywords.map(kw => (
                                    <span key={kw} className="px-4 py-2 bg-muted rounded-full text-sm font-medium text-accent border border-border/50 hover:bg-primary/10 hover:border-primary/30 transition-colors cursor-default">
                                        {kw}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── Google Map / Local Presence ───────────────────────────── */}
                <section className="py-16 bg-white border-t border-border/50">
                    <div className="container mx-auto px-4">
                        <div className="max-w-5xl mx-auto space-y-8">
                            <div className="text-center max-w-3xl mx-auto">
                                <h2 className="font-serif text-3xl font-bold text-accent mb-4">Our Nashik Presence</h2>
                                <p className="text-muted-foreground">Serving student clusters, institutions, and families across the entire Nashik district, Maharashtra.</p>
                            </div>
                            <div className="w-full h-[400px] rounded-3xl overflow-hidden shadow-elevated border border-border/50">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119937.28823157582!2d73.7121703!3d19.9975767!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdd902e861d8a43%3A0xe54e69d7b4cd0c9!2sNashik%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen={true}
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="Decode Minds Nashik Service Area Map"
                                    className="filter saturate-75 brightness-95 contrast-100"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── FAQ — Nashik Specific ─────────────────────────────────── */}
                <section className="py-20 bg-muted/30">
                    <div className="container mx-auto px-4">
                        <div className="max-w-3xl mx-auto">
                            <h2 className="font-serif text-3xl font-bold text-accent mb-10 text-center">
                                Frequently Asked Questions — Nashik
                            </h2>
                            <div className="space-y-6">
                                {nashikFaq.mainEntity.map(qa => (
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

                {/* ── Final CTA ─────────────────────────────────────────────── */}
                <section className="py-20 bg-accent text-white">
                    <div className="container mx-auto px-4 text-center">
                        <div className="max-w-3xl mx-auto space-y-6">
                            <h2 className="font-serif text-3xl md:text-4xl font-bold">
                                Ready to Begin Your Journey in Nashik?
                            </h2>
                            <p className="text-white/80 text-lg leading-relaxed">
                                Join hundreds of Nashik students, parents, and professionals who have found clarity and direction with Decode Minds.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                                <Link to="/booking">
                                    <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-10 py-6 font-semibold text-base shadow-lg hover:scale-105 transition-all">
                                        {t("local.cta")}
                                    </Button>
                                </Link>
                                <Link to="/services">
                                    <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-accent rounded-full px-10 py-6 font-semibold text-base transition-all">
                                        View All Services
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

            </main>

            <Footer />
        </div>
    );
}
