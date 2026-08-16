import { Award, Brain, Heart, Users, Star, TrendingUp } from "lucide-react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";

export function WhyChooseUs() {
    const { t } = useTranslation();

    const features = [
        {
            icon: Brain,
            title: t("whyChooseUs.scientificTitle"),
            description: t("whyChooseUs.scientificDesc"),
            color: "primary",
        },
        {
            icon: Heart,
            title: t("whyChooseUs.holisticTitle"),
            description: t("whyChooseUs.holisticDesc"),
            color: "secondary",
        },
        {
            icon: Award,
            title: t("whyChooseUs.expertTitle"),
            description: t("whyChooseUs.expertDesc"),
            color: "accent",
        },
    ];
    return (
        <section className="py-20 md:py-32 relative overflow-hidden bg-white">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 -z-10" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 -z-10" />

            <div className="container mx-auto px-4">
                <div className="text-center mb-16 md:mb-24 animate-fade-in">
                    <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold text-accent mb-6">
                        {t("whyChooseUs.title")}
                    </h2>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-8" />
                    <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                        {t("whyChooseUs.subtitle")}
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
                    {features.map((feature, index) => (
                        <div
                            key={feature.title}
                            className="group bg-white rounded-[2.5rem] p-10 shadow-card hover:shadow-elevated transition-all duration-500 border border-border/50 hover:border-primary/20 hover:-translate-y-3 relative overflow-hidden"
                            style={{ animationDelay: `${index * 150}ms` }}
                        >
                            {/* Decorative number or icon bg */}
                            <div className="absolute top-6 right-6 text-6xl font-serif font-black text-muted/20 select-none group-hover:text-primary/10 transition-colors">
                                0{index + 1}
                            </div>

                            <div className="relative z-10 text-center">
                                <div
                                    className={cn(
                                        "w-20 h-20 rounded-2xl flex items-center justify-center mb-10 mx-auto transition-all duration-500 group-hover:rotate-6 shadow-sm",
                                        feature.color === "primary" ? "bg-primary/10 text-primary" :
                                            feature.color === "secondary" ? "bg-secondary/10 text-secondary" :
                                                "bg-accent/10 text-accent"
                                    )}
                                >
                                    <feature.icon className="w-10 h-10" />
                                </div>

                                <h3 className="font-serif text-2xl font-bold text-accent mb-4 group-hover:text-primary transition-colors">
                                    {feature.title}
                                </h3>
                                <p className="text-muted-foreground leading-relaxed text-lg">
                                    {feature.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
