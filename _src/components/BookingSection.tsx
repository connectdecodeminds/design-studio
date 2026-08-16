import { ArrowRight, Calendar, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export function BookingSection() {
  const { t } = useTranslation();

  return (
    <section id="booking" className="py-16 md:py-24 bg-gradient-to-br from-soft-teal/20 via-white to-soft-orange/20 relative overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="bg-white rounded-[2rem] p-6 sm:p-8 md:p-12 shadow-xl border border-border/50 max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-12">

          <div className="flex-1 text-center md:text-left space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-accent">
              {t("bookingSection.title")}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t("bookingSection.subtitle")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link to="/booking" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Button size="lg" className="btn-primary rounded-full px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all w-full sm:w-auto">
                  {t("common.bookCall")} <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <div className="flex flex-col gap-2 w-full sm:w-auto">
                <a href="https://wa.me/919882421008" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                  <Button className="rounded-full px-6 py-6 text-base w-full justify-start bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-md hover:shadow-lg font-semibold border-none">
                    <MessageSquare className="mr-2 w-5 h-5" /> Chat on WhatsApp
                  </Button>
                </a>
              </div>
            </div>
          </div>

          <div className="relative w-full max-w-[280px] sm:max-w-[300px] md:w-1/3 aspect-square md:max-w-none">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-full opacity-10 blur-2xl animate-pulse" />
            <div className="relative bg-white rounded-3xl p-6 shadow-card h-full flex flex-col items-center justify-center text-center border border-border/50">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 text-primary">
                <Calendar className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-lg mb-2">{t("bookingSection.nextAvailable")}</h3>
              <p className="text-muted-foreground mb-4">{t("bookingSection.slotsFast")}</p>
              <div className="text-sm font-semibold text-green-600 bg-green-50 px-3 py-1 rounded-full">
                {t("bookingSection.slotsLeft")}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
