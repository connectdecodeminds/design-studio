import { Award, Brain, Heart, MapPin, Mail, Phone, GraduationCap, Users, Star } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import counselorImage from "@/assets/counselor-atul.png";
import logo from "@/assets/decode-minds-logo.png";

const credentials = [
    {
        icon: Award,
        title: "Certified Clinician",
        description: "(Not just a coach)",
    },
    {
        icon: Brain,
        title: "Neuro-Science Based Approach",
        description: "Evidence-driven methods",
    },
    {
        icon: Heart,
        title: "Holistic Life Strategy",
        description: "Mind, career & wellbeing",
    },
];

const stats = [
    { icon: Users, value: "500+", label: "Clients Helped" },
    { icon: GraduationCap, value: "1000+", label: "Assessments Conducted" },
    { icon: Star, value: "4.9/5", label: "Client Satisfaction" },
];

export default function AboutPage() {
    return (
        <div className="min-h-screen">
            <Header />

            {/* Hero Section */}
            <section className="pt-24 pb-12 md:pt-32 md:pb-16 bg-gradient-to-br from-soft-teal via-background to-soft-orange">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center">
                        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
                            About <span className="text-highlight">Decode Minds</span>
                        </h1>
                        <p className="text-base sm:text-lg md:text-xl text-muted-foreground">
                            Leading provider of Clinical Psychology & Career Guidance services dedicated to revealing human potential.
                        </p>
                    </div>
                </div>
            </section>

            {/* Main About Section */}
            <section className="py-12 sm:py-16 md:py-20 lg:py-24">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
                        {/* Left Column - Image & Contact */}
                        <div className="relative">
                            <div className="bg-accent rounded-3xl p-8 sm:p-10 md:p-12 shadow-elevated overflow-hidden text-center relative">
                                {/* Decorative background */}
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full -mr-16 -mt-16 blur-3xl opacity-50" />

                                <div className="flex flex-col items-center gap-6 relative z-10">
                                    <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-3xl bg-white/10 flex items-center justify-center border-4 border-primary/30 shadow-inner">
                                        <img
                                            src={logo}
                                            alt="Decode Minds Logo"
                                            className="w-24 h-24 sm:w-32 sm:h-32 object-contain"
                                        />
                                    </div>
                                    <div className="text-accent-foreground">
                                        <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold mb-3">
                                            Our Organization
                                        </h3>
                                        <p className="text-primary font-medium mb-4 text-base sm:text-lg uppercase tracking-wider">
                                            Revealing Your True Potential
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-8 space-y-4 text-accent-foreground relative z-10 border-t border-white/10 pt-8 max-w-sm mx-auto">
                                    <div className="flex items-center gap-4 group">
                                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary transition-colors">
                                            <Mail className="w-5 h-5 text-primary group-hover:text-white" />
                                        </div>
                                        <span className="text-sm sm:text-base font-medium">connectdecodeminds@gmail.com</span>
                                    </div>
                                    <div className="flex items-center gap-4 group">
                                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary transition-colors">
                                            <MapPin className="w-5 h-5 text-primary group-hover:text-white" />
                                        </div>
                                        <div className="text-left">
                                            <p className="text-xs font-semibold uppercase tracking-tighter opacity-70">Headquarters</p>
                                            <span className="text-sm sm:text-base font-medium leading-tight">Nashik, Maharashtra, India</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Story */}
                        <div className="space-y-8 sm:space-y-10">
                            <div>
                                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-6 sm:mb-8 leading-tight">
                                    Our <span className="text-gradient">Story</span>
                                </h2>
                                <div className="space-y-6 text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
                                    <p>
                                        Decode Minds was established with a singular vision: to bridge the gap between scientific psychological insights and practical career development.
                                    </p>
                                    <p>
                                        Our organization brings together years of clinical expertise and educational guidance to create a holistic ecosystem for mental wellbeing and professional success.
                                    </p>
                                    <p>
                                        We specialize in neuro-science based approaches to counseling and career planning, ensuring that every individual who engages with us receives evidence-backed, personalized support that honors their unique psychological profile.
                                    </p>
                                </div>
                            </div>

                            <Link to="/booking">
                                <Button className="btn-primary rounded-full px-8 sm:px-12 py-6 sm:py-7 text-lg sm:text-xl w-full sm:w-auto shadow-button hover:shadow-elevated transition-all hover:scale-105 active:scale-95">
                                    Start Your Growth Journey
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-12 sm:py-16 md:py-20 bg-muted/30">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto">
                        {stats.map((stat, index) => (
                            <div
                                key={stat.label}
                                className="bg-white rounded-2xl p-6 sm:p-8 text-center animate-fade-in shadow-sm hover:shadow-md transition-all border border-border/50"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <stat.icon className="w-10 h-10 sm:w-12 sm:h-12 text-primary mx-auto mb-4" />
                                <div className="font-serif text-3xl sm:text-4xl font-bold text-accent mb-1">{stat.value}</div>
                                <div className="text-sm font-medium uppercase tracking-widest text-muted-foreground">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Credentials Section */}
            <section className="py-12 sm:py-16 md:py-20">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-12 text-center">
                            Why Choose <span className="text-gradient">Decode Minds?</span>
                        </h2>

                        <div className="grid gap-6 sm:gap-8">
                            {credentials.map((credential, index) => (
                                <div
                                    key={credential.title}
                                    className="card-elevated p-6 sm:p-8 flex items-start gap-4 sm:gap-6 animate-fade-in"
                                    style={{ animationDelay: `${index * 0.1}s` }}
                                >
                                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-soft-teal flex items-center justify-center flex-shrink-0">
                                        <credential.icon className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-lg sm:text-xl text-accent mb-2">
                                            {credential.title}
                                        </h4>
                                        <p className="text-sm sm:text-base text-muted-foreground">{credential.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
