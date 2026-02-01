
import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileAppShowcase } from "@/components/MobileAppShowcase";
import { Button } from "@/components/ui/button";
import { Download, Smartphone, Star, CheckCircle2 } from "lucide-react";
import { useTranslation } from "react-i18next";

const features = [
    "Take psychometric assessments anytime",
    "Track your mood and habits daily",
    "View detailed reports with charts",
    "Get personalized action plans",
    "Access counseling session notes",
    "Receive push notifications for reminders",
    "Offline mode for assessments",
    "Secure data encryption",
];

const testimonials = [
    {
        name: "Priya S.",
        role: "Class 12 Student",
        text: "The app helped me track my progress and stay motivated. The mood tracker is amazing!",
        rating: 5,
    },
    {
        name: "Rahul M.",
        role: "College Student",
        text: "Taking assessments on my phone was so convenient. The reports are very detailed.",
        rating: 5,
    },
    {
        name: "Anita K.",
        role: "Parent",
        text: "I can easily track my child's progress and see their session notes. Very helpful!",
        rating: 5,
    },
];

export default function MobileApp() {
    const { t } = useTranslation();

    return (
        <div className="min-h-screen bg-background">
            <Header />

            {/* Hero Section */}
            <section className="pt-24 pb-12 md:pt-32 md:pb-20 bg-gradient-to-br from-soft-teal/30 via-background to-soft-orange/30 overflow-hidden relative">
                {/* Background Blobs */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 -z-10" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 -z-10" />

                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-primary/20 px-4 py-2 rounded-full mb-8 shadow-sm animate-fade-in-up">
                            <Smartphone className="w-4 h-4 text-primary" />
                            <span className="text-sm font-medium text-foreground">{t("mobileAppPage.comingSoon")}</span>
                        </div>
                        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                            {t("mobileAppPage.heroTitle")}
                        </h1>
                        <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                            {t("mobileAppPage.heroDesc")}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                            <Button className="btn-primary rounded-full px-8 py-7 text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all w-full sm:w-auto min-w-[200px]">
                                <Download className="mr-2 w-6 h-6" />
                                <span>{t("mobileAppPage.downloadiOS")}</span>
                            </Button>
                            <Button variant="outline" className="rounded-full px-8 py-7 text-lg border-2 hover:bg-white/50 backdrop-blur-sm w-full sm:w-auto min-w-[200px] transition-all hover:scale-105">
                                <Download className="mr-2 w-6 h-6" />
                                <span>{t("mobileAppPage.downloadAndroid")}</span>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* App Showcase */}
            <section className="py-16 md:py-24 relative overflow-hidden">
                <div className="container mx-auto px-4">
                    <MobileAppShowcase />
                </div>
            </section>

            {/* Features Section */}
            <section className="py-16 md:py-24 bg-gradient-to-b from-white to-soft-teal/10">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold mb-6">
                                {t("mobileAppPage.featuresTitle")}
                            </h2>
                            <p className="text-lg text-muted-foreground">{t("mobileAppPage.featuresDesc")}</p>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
                            {features.map((feature, index) => (
                                <div
                                    key={feature}
                                    className="group flex items-start gap-4 p-6 bg-white rounded-2xl shadow-card border border-border/50 hover:shadow-elevated hover:border-primary/30 transition-all duration-300"
                                >
                                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                        <CheckCircle2 className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-base mb-1 text-foreground">Feature {index + 1}</h3>
                                        <p className="text-muted-foreground leading-relaxed">{feature}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold mb-16 text-center">
                            {t("mobileAppPage.feedbackTitle")}
                        </h2>

                        <div className="grid md:grid-cols-3 gap-8">
                            {testimonials.map((testimonial, index) => (
                                <div
                                    key={testimonial.name}
                                    className="bg-white p-8 rounded-3xl shadow-lg border border-border/50 hover:-translate-y-2 transition-transform duration-300"
                                >
                                    <div className="flex gap-1 mb-6">
                                        {[...Array(testimonial.rating)].map((_, i) => (
                                            <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                                        ))}
                                    </div>
                                    <p className="text-lg text-muted-foreground mb-8 italic leading-relaxed">
                                        "{testimonial.text}"
                                    </p>
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary opacity-80" />
                                        <div>
                                            <p className="font-bold text-base">{testimonial.name}</p>
                                            <p className="text-sm text-primary font-medium">{testimonial.role}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-primary text-primary-foreground relative overflow-hidden">
                {/* Decorative circles */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-black/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-3xl mx-auto text-center">
                        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold mb-6">
                            {t("mobileAppPage.beFirst")}
                        </h2>
                        <p className="text-lg sm:text-xl text-primary-foreground/90 mb-10 max-w-xl mx-auto">
                            {t("mobileAppPage.joinWaitlist")}
                        </p>
                        <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto bg-white/10 p-2 rounded-full sm:pl-6 backdrop-blur-sm border border-white/20" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder={t("mobileAppPage.emailPlaceholder")}
                                className="flex-1 bg-transparent border-none text-white placeholder:text-white/60 focus:ring-0 px-4 py-3 text-lg outline-none"
                            />
                            <Button type="submit" className="bg-white text-primary hover:bg-white/90 rounded-full px-8 py-6 text-lg font-bold shadow-md transition-all hover:scale-105">
                                {t("mobileAppPage.notifyMe")}
                            </Button>
                        </form>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
