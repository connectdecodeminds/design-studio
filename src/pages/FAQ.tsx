import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

// ─────────────────────────────────────────────────────────────────────────────
// GEO-OPTIMIZED FAQ PAGE
// All Q&A text is rendered directly in the DOM — no accordion / JS-gated content.
// Structure: <section> → <article> → <h3> (question) → <p> (answer-first).
// This ensures full text is readable by AI crawlers without interaction.
// ─────────────────────────────────────────────────────────────────────────────

import { useTranslation } from "react-i18next";

const useFaqData = () => {
    const { t } = useTranslation();

    const faqData = [
        {
            category: t("faq.cat1.title", "About Decode Minds"),
            id: "about-decode-minds",
            questions: [
                {
                    id: "what-makes-decode-minds-different",
                    q: t("faq.q1.q", "What makes Decode Minds different from typical counseling services in India?"),
                    a: t("faq.q1.a", "Decode Minds combines scientific psychometric assessments with evidence-based psychology to deliver clear, personalised career and mental wellness guidance — not generic advice. Unlike traditional coaching, every recommendation is backed by certified psychometric data and delivered by licensed psychologists, ensuring each client gets a structured, measurable path forward rather than motivational suggestions."),
                    extra: [
                        t("faq.q1.e1", "Certified psychologists lead all assessments and sessions."),
                        t("faq.q1.e2", "360° life approach covering career, mental health, and parenting."),
                        t("faq.q1.e3", "Psychometric tools map root causes, not just surface symptoms."),
                    ]
                },
                {
                    id: "is-decode-minds-right-for-confusion",
                    q: t("faq.q2.q", "Is Decode Minds the right place if I feel confused but don't know exactly why?"),
                    a: t("faq.q2.a", "Yes — most clients arrive without a precise question, only a sense of being stuck or uncertain. Decode Minds' structured discovery process uncovers underlying psychological patterns, clarifies priorities, and builds a step-by-step direction. You do not need to arrive with ready-made problems; our methodology helps you identify them."),
                },
                {
                    id: "does-decode-minds-offer-online-sessions",
                    q: t("faq.q3.q", "Does Decode Minds offer online counseling sessions across India?"),
                    a: t("faq.q3.a", "Yes. Decode Minds serves clients across India through video-based online sessions in addition to in-person sessions at our Nashik office. Clients from Pune, Mumbai, Delhi, Bengaluru, and other cities regularly access our career counselling, mental wellness, and parenting guidance services digitally."),
                },
            ]
        },
        {
            category: t("faq.cat2.title", "Career Counselling & Academic Guidance"),
            id: "career-counselling",
            questions: [
                {
                    id: "how-to-choose-right-career-india",
                    q: t("faq.q4.q", "How do I choose the right career in India as a student?"),
                    a: t("faq.q4.a", "Choosing the right career in India requires understanding your natural aptitude, personality traits, and long-term vision — not just board exam scores or peer pressure. At Decode Minds we use certified psychometric assessments (aptitude, personality, and interest inventories) to map your unique profile to career paths that align with both your strengths and the current job market."),
                    extra: [
                        t("faq.q4.e1", "Stream selection counselling for Class 9–10 students."),
                        t("faq.q4.e2", "Subject combination guidance for Class 11–12."),
                        t("faq.q4.e3", "College and specialisation mapping for graduation and post-graduation."),
                    ]
                },
                {
                    id: "when-to-see-career-counselor",
                    q: t("faq.q5.q", "When is the right time to see a career counselor?"),
                    a: t("faq.q5.a", "The best time to seek career counselling is before a major academic decision — such as stream selection in Class 9-10, subject choices in Class 11, or college/course selection after board exams. However, working professionals experiencing career transitions, burnout, or stagnation also benefit significantly from structured counselling. Early clarity prevents years of confusion and costly corrections."),
                },
                {
                    id: "career-counselling-for-working-professionals",
                    q: t("faq.q6.q", "Can career counseling help working professionals and not just students?"),
                    a: t("faq.q6.a", "Absolutely. Many Decode Minds clients are mid-career professionals seeking direction during job transitions, skill upgrades, or entrepreneurship planning. Structured psychological reflection often reveals unexplored strengths and opportunities that are difficult to identify when working from within the situation."),
                },
                {
                    id: "what-is-psychometric-testing",
                    q: t("faq.q7.q", "What is psychometric testing and how does it help in career selection?"),
                    a: t("faq.q7.a", "Psychometric testing is a scientifically validated method of measuring an individual's cognitive abilities, personality traits, and vocational interests through standardised assessments. At Decode Minds, psychometric results form the foundation of every career recommendation — removing guesswork and replacing it with data-driven clarity on which career paths will align with your natural wiring."),
                },
            ]
        },
        {
            category: t("faq.cat3.title", "Psychology, Therapy & Mental Wellness"),
            id: "psychology-therapy",
            questions: [
                {
                    id: "difference-therapy-coaching",
                    q: t("faq.q8.q", "What is the difference between therapy and coaching at Decode Minds?"),
                    a: t("faq.q8.a", "Therapy at Decode Minds focuses on resolving emotional distress, healing underlying psychological patterns, and supporting mental health — including anxiety, depression, and relationship difficulties. Coaching focuses on structured goal achievement, career clarity, and performance improvement. Our approach blends both disciplines so clients gain emotional insight and actionable direction simultaneously."),
                },
                {
                    id: "how-psychology-helps-career-decisions",
                    q: t("faq.q9.q", "How can psychology help with career decisions and academic performance?"),
                    a: t("faq.q9.a", "Career choices are not purely rational — they are deeply influenced by personality, motivation, fear of failure, social conditioning, and self-belief. Understanding these psychological factors allows students and professionals to make choices that are genuinely aligned rather than externally driven, resulting in greater satisfaction, performance, and long-term success."),
                },
                {
                    id: "serious-mental-health-needed-to-book",
                    q: t("faq.q10.q", "Do I need to have a serious mental health diagnosis to book a session at Decode Minds?"),
                    a: t("faq.q10.a", "No. The majority of Decode Minds clients do not have clinical diagnoses. Many people come simply to improve self-awareness, gain career clarity, manage exam stress, or strengthen decision-making. Sessions are designed to be accessible to anyone seeking structured psychological support — not only those in crisis."),
                },
                {
                    id: "parenting-counselling-what-covered",
                    q: t("faq.q11.q", "What does parenting and child guidance counselling cover at Decode Minds?"),
                    a: t("faq.q11.a", "Decode Minds' parenting and child guidance service addresses emotional and behavioral challenges in children aged 5–18, academic stress management, screen-time and digital dependency, learning difficulties, and parent-child communication strategies. All recommendations are rooted in child development psychology and psychometric assessments tailored to the child's age group."),
                },
            ]
        },
        {
            category: t("faq.cat4.title", "Booking, Sessions & Process"),
            id: "booking-sessions",
            questions: [
                {
                    id: "what-happens-first-session",
                    q: t("faq.q12.q", "What happens during the first session at Decode Minds?"),
                    a: t("faq.q12.a", "The first session is a structured Discovery Call — a 45-to-60-minute conversation in which our psychologist explores your challenges, goals, and current life context. You leave the first session with initial clarity and a recommended assessment or counselling roadmap, not just a discussion. The session is confidential and judgment-free."),
                },
                {
                    id: "how-many-sessions-needed",
                    q: t("faq.q13.q", "How many counselling sessions will I need to see results?"),
                    a: t("faq.q13.a", "Many clients experience meaningful clarity within 3–5 structured sessions. Complex cases involving deep-rooted emotional patterns or multi-layered career decisions may involve a longer engagement. Every programme is tailored to the individual's pace — there are no fixed packages that force unnecessary sessions."),
                },
                {
                    id: "is-everything-confidential",
                    q: t("faq.q14.q", "Is my information and everything discussed in sessions completely confidential?"),
                    a: t("faq.q14.a", "Yes. All client information, assessment results, and session content are held under strict professional ethics and complete confidentiality. Decode Minds does not share client data with third parties. Confidentiality is a non-negotiable foundation of our practice."),
                },
                {
                    id: "how-to-book-discovery-call",
                    q: t("faq.q15.q", "How do I book a free discovery call with Decode Minds?"),
                    a: t("faq.q15.a", "You can book your free 15-minute discovery call by completing the online intake form available on our website at decodeminds.in/booking or by contacting us directly via WhatsApp at +91 98824 21008. We recommend submitting the intake form at least 24 hours before your scheduled call so our counsellor can prepare meaningful insights for your session."),
                },
            ]
        }
    ];

    // Build JSON-LD FAQPage schema from the same data source
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqData.flatMap(cat =>
            cat.questions.map(item => ({
                "@type": "Question",
                "name": item.q,
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": item.a + (item.extra ? " " + item.extra.join(" ") : "")
                }
            }))
        )
    };

    return { faqData, faqSchema };
};

const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Decode Minds",
    "alternateName": "DecodeMindsCounselling",
    "url": "https://decodeminds.in",
    "logo": "https://decodeminds.in/apple-icon.png",
    "description": "Decode Minds is a premier psychology, career counselling, and mental wellness organisation headquartered in Nashik, Maharashtra, India. We serve students, families, and professionals with certified psychometric assessments, evidence-based counselling, parenting guidance, and academic career mapping.",
    "foundingLocation": {
        "@type": "Place",
        "name": "Nashik, Maharashtra, India"
    },
    "address": {
        "@type": "PostalAddress",
        "streetAddress": "M-15, Business Square, Canada Corner",
        "addressLocality": "Nashik",
        "addressRegion": "Maharashtra",
        "addressCountry": "IN"
    },
    "contactPoint": [
        {
            "@type": "ContactPoint",
            "telephone": "+91-98824-21008",
            "contactType": "customer support",
            "availableLanguage": ["English", "Hindi", "Marathi"],
            "areaServed": "IN"
        },
        {
            "@type": "ContactPoint",
            "email": "connectdecodeminds@gmail.com",
            "contactType": "customer support"
        }
    ],
    "sameAs": [
        "https://www.instagram.com/decode_minds",
        "https://www.linkedin.com/in/decode-minds-6b60823aa",
        "https://youtube.com/@decode_minds2026"
    ],
    "serviceArea": {
        "@type": "Country",
        "name": "India"
    },
    "knowsAbout": [
        "Career Counselling",
        "Psychometric Testing",
        "Clinical Psychology",
        "Child Development",
        "Parenting Guidance",
        "Mental Wellness",
        "Academic Stress Counselling",
        "Stream Selection Guidance",
        "Adolescent Counselling",
        "Family Counselling"
    ]
};

const FAQ = () => {
    const { faqData, faqSchema } = useFaqData();
    return (
        <div className="min-h-screen bg-background flex flex-col font-sans selection:bg-primary/20">
            <Helmet>
                <title>FAQ – Decode Minds | Career Counselling & Psychology Questions Answered</title>
                <meta
                    name="description"
                    content="Answers to the most common questions about career counselling, psychometric assessments, mental wellness therapy, and parenting guidance at Decode Minds, Nashik India."
                />
                <meta
                    name="keywords"
                    content="career counselling FAQ India, psychometric testing questions, mental wellness counselling FAQ, parenting guidance questions, Decode Minds FAQ, psychology counselling Nashik"
                />
                <script type="application/ld+json">
                    {JSON.stringify(faqSchema)}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify(organizationSchema)}
                </script>
            </Helmet>

            <Header />

            <main className="flex-grow pt-24 pb-16">

                {/* ── Hero Section ────────────────────────────────────────── */}
                <section className="relative px-4 pb-16 pt-8 md:pt-12 overflow-hidden" aria-labelledby="faq-hero-heading">
                    <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl opacity-50 pointer-events-none" />
                    <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-secondary/5 rounded-full blur-3xl opacity-50 pointer-events-none" />

                    <div className="container mx-auto text-center relative z-10 max-w-4xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <span className="inline-block px-4 py-1.5 rounded-full bg-accent text-primary text-sm font-medium mb-6 border border-primary/20">
                                Frequently Asked Questions
                            </span>
                            <h1
                                id="faq-hero-heading"
                                className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-accent mb-6 leading-tight"
                            >
                                Clarity for Your <span className="text-primary italic">Journey</span>
                            </h1>
                            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                                Find direct answers to common questions about our career counselling, psychometric assessments, mental wellness therapy, and parenting guidance services across India.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* ── FAQ Content — GEO-Optimized Semantic HTML ───────────── */}
                {/*
                    IMPORTANT: All answers are rendered directly in the DOM.
                    No accordion, no JS-gated visibility. Every <p> is always
                    in the raw HTML for AI crawler / RAG chunk extraction.
                */}
                <section className="px-4 pb-20" aria-label="Frequently asked questions">
                    <div className="container mx-auto max-w-3xl">
                        <div className="space-y-14">
                            {faqData.map((cat, catIdx) => (
                                <motion.section
                                    key={cat.id}
                                    id={cat.id}
                                    aria-labelledby={`category-heading-${cat.id}`}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: catIdx * 0.08 }}
                                    className="bg-white/50 backdrop-blur-sm rounded-3xl p-6 md:p-10 border border-white/40 shadow-sm"
                                >
                                    {/* Category heading */}
                                    <h2
                                        id={`category-heading-${cat.id}`}
                                        className="font-serif text-2xl font-bold text-accent mb-8 pb-4 border-b border-border/30"
                                    >
                                        {cat.category}
                                    </h2>

                                    {/* Q&A Articles — always visible in DOM */}
                                    <div className="space-y-8">
                                        {cat.questions.map((item) => (
                                            <article
                                                key={item.id}
                                                id={item.id}
                                                className="group"
                                                aria-label={item.q}
                                            >
                                                {/* Long-tail query heading */}
                                                <h3 className="font-semibold text-lg text-accent mb-3 leading-snug group-hover:text-primary transition-colors">
                                                    {item.q}
                                                </h3>

                                                {/* Answer-First: direct answer immediately after heading */}
                                                <p className="text-muted-foreground text-base leading-relaxed mb-3">
                                                    {item.a}
                                                </p>

                                                {/* Supporting detail list (optional) */}
                                                {item.extra && (
                                                    <ul className="mt-3 space-y-1.5 pl-1">
                                                        {item.extra.map((point, pIdx) => (
                                                            <li
                                                                key={pIdx}
                                                                className="flex items-start gap-2 text-sm text-muted-foreground"
                                                            >
                                                                <span className="text-primary mt-0.5 shrink-0">✔</span>
                                                                <span>{point}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                )}

                                                {/* Visual divider between questions */}
                                                <div className="mt-6 border-b border-border/20 last:border-0" />
                                            </article>
                                        ))}
                                    </div>
                                </motion.section>
                            ))}
                        </div>

                        {/* ── CTA Section ───────────────────────────────────── */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.97 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="mt-16 bg-white/50 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/40 shadow-sm relative overflow-hidden"
                        >
                            <div className="max-w-3xl mx-auto text-center">
                                <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                                    ✨ Clarity Starts With One Conversation
                                </span>

                                <h2 className="font-serif text-3xl font-bold text-accent mb-4 leading-tight">
                                    Still have questions? Let's talk.
                                </h2>

                                <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-xl mx-auto">
                                    Whether you're choosing a career, navigating change, or seeking parenting guidance — one meaningful conversation with our psychologists can shift your perspective more than endless overthinking.
                                </p>

                                <div className="bg-accent/5 rounded-2xl p-6 mb-10 border border-accent/10 text-left">
                                    <h3 className="font-semibold text-accent mb-4 text-center">Every Decode Minds session gives you:</h3>
                                    <ul className="space-y-3">
                                        {[
                                            "A safe, confidential space to speak openly",
                                            "Psychological insights into your patterns and motivations",
                                            "Practical, personalised clarity — not generic advice",
                                            "A structured roadmap based on certified psychometric data",
                                        ].map((point, idx) => (
                                            <li key={idx} className="flex items-start gap-3 text-muted-foreground text-sm">
                                                <span className="text-primary mt-0.5 shrink-0">✔</span>
                                                <span>{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
                                    <Link
                                        to="/booking"
                                        className="px-8 py-3 bg-primary text-white font-semibold rounded-full hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/25 hover:-translate-y-1"
                                    >
                                        Book Your Free Discovery Call
                                    </Link>
                                    <a
                                        href="https://wa.me/919882421008"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-8 py-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold rounded-full transition-all hover:-translate-y-1 shadow-md hover:shadow-lg border-none"
                                    >
                                        Talk to Our Team on WhatsApp
                                    </a>
                                </div>

                                <p className="text-sm text-muted-foreground/60 italic font-medium">
                                    "Guided conversations. Real clarity. Thoughtful growth."
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default FAQ;
