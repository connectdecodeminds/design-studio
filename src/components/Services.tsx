import { ArrowRight, Brain, GraduationCap, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export function Services() {
    const { t } = useTranslation();

    const services = [
        {
            icon: GraduationCap,
            title: t("services.careerTitle"),
            description: t("services.careerDesc"),
            color: "primary",
            cta: t("services.findPath"),
        },
        {
            icon: Heart,
            title: t("services.mentalTitle"),
            description: t("services.mentalDesc"),
            color: "accent",
            cta: t("services.healGrow"),
        },
        {
            icon: Brain,
            title: t("services.parentingTitle"),
            description: t("services.parentingDesc"),
            color: "primary",
            cta: t("services.nurtureGrowth"),
        },
    ];

    return (
        <section id="services" className="py-16 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-accent mb-4">
                        {t("services.title")}
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        {t("services.subtitle")}
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <div
                            key={service.title}
                            className="bg-white rounded-2xl p-5 sm:p-6 border border-border/50 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center group"
                        >
                            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-colors ${service.color === "primary" ? "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white" :
                                service.color === "secondary" ? "bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-white" :
                                    "bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white"
                                }`}>
                                <service.icon className="w-8 h-8" />
                            </div>

                            <h3 className="font-serif text-lg font-bold mb-2 text-accent">{service.title}</h3>
                            <p className="text-sm text-muted-foreground mb-6 flex-grow">{service.description}</p>

                            <Link to="/services" className="w-full">
                                <Button variant="outline" className="w-full rounded-full group-hover:border-primary group-hover:text-primary">
                                    {service.cta} <ArrowRight className="ml-2 w-4 h-4" />
                                </Button>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
