
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { IntakeForm } from "@/components/IntakeForm";
import { Phone, Mail } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Booking() {
    const { t } = useTranslation();

    return (
        <div className="min-h-screen bg-gray-50">
            <Header />

            {/* Hero Section */}
            <section className="pt-24 pb-12 md:pt-32 md:pb-16 bg-gradient-to-br from-soft-teal/30 via-background to-soft-orange/30">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center">
                        <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                            {t("bookingPage.heroTitle")}
                        </h1>
                        <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-8">
                            {t("bookingPage.heroDesc")}
                        </p>
                    </div>
                </div>
            </section>

            {/* Intake Form Section */}
            <section className="py-12 relative z-10 -mt-8">
                <div className="container mx-auto px-4">
                    <IntakeForm />
                </div>
            </section>

            {/* Contact Info */}
            <section className="py-12 sm:py-16 bg-white border-t border-border">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center">
                        <h3 className="font-serif text-lg sm:text-xl font-bold mb-6">
                            {t("bookingPage.talkFirst")}
                        </h3>
                        <p className="text-sm sm:text-base text-muted-foreground mb-8">
                            {t("bookingPage.talkFirstDesc")}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 justify-center items-center">
                            <div className="flex flex-col gap-1">
                                <a href="tel:+917020555468" className="flex items-center gap-2 text-sm sm:text-base hover:text-primary transition-colors">
                                    <Phone className="w-5 h-5 text-primary" />
                                    <span>+91 70205 55468</span>
                                </a>
                            </div>
                            <a href="mailto:connectdecodeminds@gmail.com" className="flex items-center gap-2 text-sm sm:text-base hover:text-primary transition-colors">
                                <Mail className="w-5 h-5 text-primary" />
                                <span>connectdecodeminds@gmail.com</span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
