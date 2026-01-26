import { Award, Brain, Heart, Users, Star, TrendingUp } from "lucide-react";

const features = [
    {
        icon: Award,
        title: "Certified Clinician",
        description: "(Not just a coach)",
        color: "primary",
    },
    {
        icon: Brain,
        title: "Neuro-Science Based Approach",
        description: "Evidence-driven methods",
        color: "secondary",
    },
    {
        icon: Heart,
        title: "Holistic Life Strategy",
        description: "Mind, career & wellbeing",
        color: "accent",
    },
    {
        icon: Users,
        title: "500+ Students Guided",
        description: "Proven track record",
        color: "primary",
    },
    {
        icon: Star,
        title: "4.9/5 Client Satisfaction",
        description: "Highly rated services",
        color: "secondary",
    },
    {
        icon: TrendingUp,
        title: "Personalized Action Plans",
        description: "Tailored to your needs",
        color: "accent",
    },
];

export function WhyChooseUs() {
    return (
        <section className="py-8 sm:py-12 md:py-16 bg-gradient-to-br from-soft-teal/30 via-white to-soft-orange/30 min-h-[60vh] flex items-center">
            <div className="container mx-auto px-4">
                <div className="text-center mb-10 sm:mb-14">
                    <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-accent mb-4">
                        Why Choose <span className="text-primary">Decode Minds?</span>
                    </h2>
                    <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
                        Professional guidance backed by clinical expertise and a genuine passion for helping you discover your true potential
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={feature.title}
                            className="bg-white rounded-2xl p-6 sm:p-8 shadow-card hover:shadow-elevated transition-all duration-300 border border-border/50 hover:border-primary/30 group animate-fade-in"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="flex items-start gap-4 sm:gap-5">
                                <div
                                    className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110 ${feature.color === "primary"
                                        ? "bg-primary/10 border-2 border-primary"
                                        : feature.color === "secondary"
                                            ? "bg-secondary/10 border-2 border-secondary"
                                            : "bg-accent/10 border-2 border-accent"
                                        }`}
                                >
                                    <feature.icon
                                        className={`w-7 h-7 sm:w-8 sm:h-8 ${feature.color === "primary"
                                            ? "text-primary"
                                            : feature.color === "secondary"
                                                ? "text-secondary"
                                                : "text-accent"
                                            }`}
                                    />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-serif text-lg sm:text-xl font-bold text-accent mb-1 group-hover:text-primary transition-colors">
                                        {feature.title}
                                    </h3>
                                    <p className="text-sm sm:text-base text-muted-foreground">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
