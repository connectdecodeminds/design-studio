import { Helmet } from "react-helmet-async";
import { Award, Brain, Heart, MapPin, Mail, GraduationCap, Target, Compass } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import logo from "@/assets/decode-minds-logo.png";

export default function AboutPage() {
    const { t } = useTranslation();

    const pillars = [
        {
            icon: Award,
            title: t("aboutPage.cred1"),
            description: t("aboutPage.cred1Desc"),
            color: "text-primary",
            bg: "bg-primary/10"
        },
        {
            icon: Brain,
            title: t("aboutPage.cred2"),
            description: t("aboutPage.cred2Desc"),
            color: "text-accent",
            bg: "bg-accent/10"
        },
        {
            icon: Heart,
            title: t("aboutPage.cred3"),
            description: t("aboutPage.cred3Desc"),
            color: "text-secondary",
            bg: "bg-secondary/10"
        },
    ];

    const stats = [];

    return (
        <div className="min-h-screen bg-background">
            <Helmet>
                <title>About Decode Minds | Our Story, Mission &amp; Expert Psychology Team</title>
                <meta name="description" content="Learn about Decode Minds — a premier psychology and career counselling organisation in Nashik, India. Discover our evidence-based methodology, certified psychologists, and commitment to revealing your true potential." />
            </Helmet>
            <Header />

            {/* Hero Section */}
            <section className="relative pt-20 pb-12 md:pt-32 md:pb-20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-soft-teal/40 via-white to-soft-orange/30 -z-10" />
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 -z-10" />

                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold mb-6 text-accent leading-[1.15] tracking-tight">
                            {t("aboutPage.heroTitle")}
                        </h1>
                        <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto opacity-90">
                            {t("aboutPage.heroDesc")}
                        </p>
                    </div>
                </div>
            </section>

            {/* Our Story & Mission Section */}
            <section className="py-12 md:py-16 relative">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                        {/* Left: Organization Showcase */}
                        <div className="relative order-2 lg:order-1">
                            <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-elevated border border-border/50 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-2xl" />

                                <div className="flex flex-col items-center text-center space-y-8 relative z-10">
                                    <div className="w-40 h-40 rounded-3xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center p-6 border border-white shadow-inner">
                                        <img src={logo} alt="Decode Minds" className="w-full h-full object-contain" />
                                    </div>

                                    <div className="space-y-4">
                                        <h3 className="font-serif text-2xl md:text-3xl font-bold text-accent">
                                            {t("aboutPage.orgTitle")}
                                        </h3>
                                        <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
                                        <p className="text-muted-foreground leading-relaxed italic">
                                            "{t("common.revealingPotential")}"
                                        </p>
                                    </div>

                                    <div className="w-full space-y-4 pt-6 border-t border-border/50">
                                        <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-2xl hover:bg-muted transition-colors">
                                            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm">
                                                <Mail className="w-5 h-5 text-primary" />
                                            </div>
                                            <span className="text-sm font-medium">connectdecodeminds@gmail.com</span>
                                        </div>
                                        <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-2xl hover:bg-muted transition-colors">
                                            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm">
                                                <MapPin className="w-5 h-5 text-primary" />
                                            </div>
                                            <div className="text-left">
                                                <span className="text-sm font-medium">Headquarters</span>
                                                <p className="text-[10px] font-bold text-primary uppercase tracking-tighter">Nashik, India</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right: The Narrative */}
                        <div className="space-y-10 order-1 lg:order-2">
                            <div className="space-y-6">
                                <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-accent leading-tight">
                                    {t("aboutPage.storyTitle")}
                                </h2>
                                <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                                    <p>{t("aboutPage.p1")}</p>
                                    <p>{t("aboutPage.p2")}</p>
                                    <p>{t("aboutPage.p3")}</p>
                                </div>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-6">
                                <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-8 rounded-3xl border border-primary/20 shadow-sm hover:shadow-md transition-all group relative overflow-hidden h-full">
                                    <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-bl-full -z-10 group-hover:scale-110 transition-transform" />
                                    <Target className="w-10 h-10 text-primary mb-6" />
                                    <h4 className="font-serif text-xl font-bold text-accent mb-3">{t("aboutPage.visionTitle")}</h4>
                                    <p className="text-sm text-muted-foreground italic leading-relaxed">{t("aboutPage.visionDesc")}</p>
                                </div>
                                <div className="bg-gradient-to-br from-secondary/10 to-secondary/5 p-8 rounded-3xl border border-secondary/20 shadow-sm hover:shadow-md transition-all group relative overflow-hidden h-full">
                                    <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/10 rounded-bl-full -z-10 group-hover:scale-110 transition-transform" />
                                    <Compass className="w-10 h-10 text-secondary mb-6" />
                                    <h4 className="font-serif text-xl font-bold text-accent mb-3">Our Method</h4>
                                    <p className="text-sm text-muted-foreground italic leading-relaxed">We pair scientifically validated psychometric assessments with deeply empathetic human counselling to unlock clarity and drive actionable transformation.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-16 md:py-24 bg-white relative overflow-hidden">
                <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-x-1/2" />

                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
                        {/* Image Side */}
                        <div className="w-full lg:w-[45%] relative">
                            <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl z-10 group">
                                <img
                                    src="https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg"
                                    alt={`${t("aboutPage.founderName")} - Lead Expert`}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-accent/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                                    <div className="text-white space-y-2">
                                        <p className="font-bold text-lg">{t("aboutPage.founderName")}</p>
                                        <p className="text-sm opacity-90">Decoding Minds since 2018</p>
                                    </div>
                                </div>
                            </div>

                            {/* Decorative Frame */}
                            <div className="absolute -inset-4 border-2 border-primary/20 rounded-[3.5rem] -z-10 translate-x-2 translate-y-2" />

                            {/* Experience Badge */}
                            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-3xl shadow-elevated z-20 border border-border animate-bounce-slow">
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-primary">5+</div>
                                    <div className="text-[10px] uppercase tracking-widest font-bold text-accent">Years Experience</div>
                                </div>
                            </div>
                        </div>

                        {/* Content Side */}
                        <div className="w-full lg:w-[55%] space-y-10">
                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2 text-primary">
                                        <div className="w-8 h-[2px] bg-primary" />
                                        <span className="text-sm font-bold uppercase tracking-widest">{t("aboutPage.founderTitle")}</span>
                                    </div>
                                    <h2 className="font-serif text-4xl md:text-5xl font-bold text-accent leading-tight">
                                        {t("aboutPage.founderName")}
                                    </h2>
                                    <p className="text-xl font-medium text-primary/80">{t("aboutPage.founderRole")}</p>
                                </div>

                                <div className="flex flex-wrap gap-3">
                                    <span className="px-4 py-1.5 bg-muted rounded-full text-xs font-bold text-accent border border-border flex items-center gap-2">
                                        <Award className="w-3 h-3 text-primary" /> {t("aboutPage.badge1")}
                                    </span>
                                    <span className="px-4 py-1.5 bg-muted rounded-full text-xs font-bold text-accent border border-border flex items-center gap-2">
                                        <GraduationCap className="w-3 h-3 text-primary" /> {t("aboutPage.badge2")}
                                    </span>
                                    <span className="px-4 py-1.5 bg-muted rounded-full text-xs font-bold text-accent border border-border flex items-center gap-2">
                                        <Target className="w-3 h-3 text-primary" /> {t("aboutPage.badge3")}
                                    </span>
                                </div>

                                <div className="space-y-6">
                                    <p className="text-lg text-muted-foreground leading-relaxed italic border-l-4 border-secondary/30 pl-6">
                                        "{t("aboutPage.founderPhilosophy")}"
                                    </p>
                                    <p className="text-lg text-muted-foreground leading-relaxed">
                                        {t("aboutPage.founderBio")}
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-6 items-center pt-4">
                                <Link to="/booking">
                                    <Button className="btn-primary rounded-full px-10 py-7 text-lg shadow-button hover:shadow-elevated transition-all hover:scale-105 active:scale-95">
                                        {t("common.bookCall")}
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Pillars / Why Us */}
            <section className="py-24 md:py-32 bg-muted/30">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
                        <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-accent mb-6">
                            {t("aboutPage.whyTitle")}
                        </h2>
                        <div className="w-20 h-1 bg-secondary mx-auto rounded-full" />
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {pillars.map((pillar, index) => (
                            <div
                                key={index}
                                className="bg-white p-10 rounded-[2.5rem] shadow-card border border-border/50 hover:shadow-elevated transition-all duration-500 group text-center"
                            >
                                <div className={`w-16 h-16 rounded-2xl ${pillar.bg} flex items-center justify-center mb-8 mx-auto group-hover:scale-110 transition-transform`}>
                                    <pillar.icon className={`w-8 h-8 ${pillar.color}`} />
                                </div>
                                <h3 className="font-serif text-xl font-bold text-accent mb-4">
                                    {pillar.title}
                                </h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    {pillar.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-24 md:py-32 bg-gray-50 relative overflow-hidden border-t border-border/50">
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <div className="max-w-4xl mx-auto space-y-8">
                        <div className="space-y-4">
                            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-accent leading-tight">
                                Ready to Reveal Your Potential?
                            </h2>
                            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                                Embark on a transformative journey toward expert psychological clarity and data-driven career empowerment today.
                            </p>
                        </div>

                        <div className="pt-4">
                            <Link to="/booking">
                                <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-10 py-7 text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95 font-bold">
                                    {t("aboutPage.startJourney")}
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
