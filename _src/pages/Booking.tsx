
import { Helmet } from "react-helmet-async";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { IntakeForm } from "@/components/IntakeForm";
import { MessageSquare, Mail } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Booking() {
    const { t } = useTranslation();

    return (
        <div className="min-h-screen bg-gray-50">
            <Helmet>
                <title>Book a Free Discovery Call | Decode Minds — Psychology &amp; Career Counselling</title>
                <meta name="description" content="Book your free 15-minute discovery call with Decode Minds. Complete our intake form to help our certified psychologists prepare a personalised counselling roadmap for you." />
            </Helmet>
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
                    <div className="max-w-3xl mx-auto text-center mb-12">
                        <h3 className="font-serif text-lg sm:text-xl font-bold mb-6">
                            {t("bookingPage.talkFirst")}
                        </h3>
                        <p className="text-sm sm:text-base text-muted-foreground mb-8">
                            {t("bookingPage.talkFirstDesc")}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center w-full max-w-sm sm:max-w-none mx-auto">
                            <a href="https://wa.me/919882421008" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm sm:text-base bg-[#25D366] hover:bg-[#20bd5a] text-white px-6 py-3 rounded-full transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 font-medium w-full sm:w-auto justify-center">
                                <MessageSquare className="w-5 h-5" />
                                <span>WhatsApp Chat</span>
                            </a>
                            <a href="mailto:connectdecodeminds@gmail.com" className="flex items-center gap-2 text-sm sm:text-base bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-full transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 font-medium w-full sm:w-auto justify-center">
                                <Mail className="w-5 h-5" />
                                <span>connectdecodeminds@gmail.com</span>
                            </a>
                        </div>
                    </div>

                    {/* Office Map Embed */}
                    <div className="max-w-2xl mx-auto pt-8 border-t border-border/50">
                        {/* Nashik Card */}
                        <div className="bg-background rounded-3xl p-6 border border-border/50 shadow-sm flex flex-col justify-between">
                            <div>
                                <h4 className="font-serif text-xl font-bold text-accent mb-2">Nashik Counselling Centre</h4>
                                <p className="text-muted-foreground text-sm mb-4">M-15, Business Square, Canada Corner, Nashik. Serving families and students across Nashik & across India.</p>
                            </div>
                            <div className="w-full h-64 rounded-2xl overflow-hidden border border-border/30">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119937.28823157582!2d73.7121703!3d19.9975767!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdd902e861d8a43%3A0xe54e69d7b4cd0c9!2sNashik%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen={true}
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="Decode Minds Nashik Location Map"
                                    className="filter saturate-75 brightness-95"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
