import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileAppShowcase } from "@/components/MobileAppShowcase";
import { Button } from "@/components/ui/button";
import { Download, Smartphone, Star, CheckCircle2 } from "lucide-react";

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
    return (
        <div className="min-h-screen">
            <Header />

            {/* Hero Section */}
            <section className="pt-20 pb-8 md:pt-24 md:pb-10 bg-gradient-to-br from-soft-teal via-background to-soft-orange min-h-[50vh] flex items-center">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-6">
                            <Smartphone className="w-4 h-4 text-primary" />
                            <span className="text-sm font-medium text-primary">Coming Soon</span>
                        </div>
                        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
                            The Decode Minds <span className="text-highlight">App</span>
                        </h1>
                        <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8">
                            Your personal growth companion. Take assessments, track mood, and get guidance - all in one place.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button className="btn-primary rounded-full px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg">
                                <Download className="mr-2 w-5 h-5" />
                                Download on iOS
                            </Button>
                            <Button variant="outline" className="rounded-full px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg">
                                <Download className="mr-2 w-5 h-5" />
                                Download on Android
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* App Showcase */}
            <section className="py-12 sm:py-16 md:py-20">
                <div className="container mx-auto px-4">
                    <MobileAppShowcase />
                </div>
            </section>

            {/* Features Section */}
            <section className="py-12 sm:py-16 md:py-20 bg-muted/30">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-12 text-center">
                            Everything You Need in <span className="text-highlight">One App</span>
                        </h2>

                        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                            {features.map((feature, index) => (
                                <div
                                    key={feature}
                                    className="flex items-start gap-3 p-4 bg-card rounded-xl animate-fade-in"
                                    style={{ animationDelay: `${index * 0.05}s` }}
                                >
                                    <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-primary flex-shrink-0 mt-0.5" />
                                    <span className="text-sm sm:text-base text-foreground">{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-12 sm:py-16 md:py-20">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-12 text-center">
                            What Users Are <span className="text-highlight">Saying</span>
                        </h2>

                        <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
                            {testimonials.map((testimonial, index) => (
                                <div
                                    key={testimonial.name}
                                    className="card-elevated p-6 animate-fade-in"
                                    style={{ animationDelay: `${index * 0.1}s` }}
                                >
                                    <div className="flex gap-1 mb-4">
                                        {[...Array(testimonial.rating)].map((_, i) => (
                                            <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                                        ))}
                                    </div>
                                    <p className="text-sm sm:text-base text-muted-foreground mb-4">
                                        "{testimonial.text}"
                                    </p>
                                    <div>
                                        <p className="font-semibold text-sm sm:text-base">{testimonial.name}</p>
                                        <p className="text-xs sm:text-sm text-muted-foreground">{testimonial.role}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-12 sm:py-16 md:py-20 bg-accent text-accent-foreground">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center">
                        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-accent-foreground">
                            Get Notified When We Launch
                        </h2>
                        <p className="text-base sm:text-lg text-accent-foreground/80 mb-6 sm:mb-8">
                            Be the first to know when the Decode Minds app is available for download
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 px-4 py-3 rounded-full border border-accent-foreground/20 bg-accent-foreground/10 text-accent-foreground placeholder:text-accent-foreground/50"
                            />
                            <Button className="btn-primary rounded-full px-6 py-3 whitespace-nowrap">
                                Notify Me
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
