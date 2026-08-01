import { PhoneCall, FileText, Map, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export function Methodology() {
    const { t } = useTranslation();

    const steps = [
        {
            icon: PhoneCall,
            step: `${t("methodology.step")} 1`,
            title: t("methodology.step1"),
            description: t("methodology.step1Desc"),
        },
        {
            icon: FileText,
            step: `${t("methodology.step")} 2`,
            title: t("methodology.step2"),
            description: t("methodology.step2Desc"),
        },
        {
            icon: Map,
            step: `${t("methodology.step")} 3`,
            title: t("methodology.step3"),
            description: t("methodology.step3Desc"),
        },
    ];
    return (
        <section className="py-16 md:py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-accent mb-6">
                        {t("methodology.title")}
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        {t("methodology.subtitle")}
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-primary/20 via-primary/50 to-primary/20 -z-10" />

                    {steps.map((item, index) => (
                        <div key={item.step} className="flex flex-col items-center text-center group">
                            <div className="w-24 h-24 rounded-full bg-white border-4 border-primary/10 flex items-center justify-center mb-6 shadow-sm group-hover:border-primary group-hover:scale-110 transition-all duration-300 relative z-10">
                                <div className="w-20 h-20 rounded-full bg-primary/5 flex items-center justify-center">
                                    <item.icon className="w-8 h-8 text-primary" />
                                </div>
                            </div>
                            <span className="text-sm font-bold text-primary tracking-wider uppercase mb-2">{item.step}</span>
                            <h3 className="font-serif text-xl font-bold text-accent mb-3">{item.title}</h3>
                            <p className="text-muted-foreground leading-relaxed max-w-xs">{item.description}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <Link to="/booking" target="_blank" rel="noopener noreferrer">
                        <Button size="lg" className="rounded-full px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all">
                            {t("common.bookCall")}
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
