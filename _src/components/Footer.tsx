import { Instagram, Linkedin, Youtube, Mail, MapPin, MessageSquare } from "lucide-react";
import logo from "@/assets/decode-minds-logo.png";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-accent text-accent-foreground pt-12 pb-8 text-sm border-t border-white/5 relative overflow-hidden">
      {/* Subtle Background Pattern/Glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">

          {/* Column 1: Brand & Info */}
          <div className="space-y-4 lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 group inline-flex">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-lg rounded-full group-hover:bg-primary/40 transition-all duration-500"></div>
                <img src={logo} alt="Decode Minds" className="h-10 w-auto opacity-90 relative z-10 brightness-110" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-xl text-white tracking-tight">Decode Minds</span>
                <span className="text-[10px] text-white/50 tracking-wide font-medium uppercase">{t("common.revealingPotential")}</span>
              </div>
            </Link>
            <p className="text-white/60 text-xs leading-relaxed max-w-xs mt-4">
              {t("footer.description")}
            </p>
            <div className="flex gap-3 pt-2">
              <a href="https://www.instagram.com/decode_minds?igsh=N3lodWxnaTZzNmdk" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-lg hover:bg-primary hover:text-white transition-colors border border-white/10">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://www.linkedin.com/in/decode-minds-6b60823aa" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-lg hover:bg-primary hover:text-white transition-colors border border-white/10">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://youtube.com/@decode_minds2026?si=DNcQnjJ2CpDSzrXQ" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-lg hover:bg-primary hover:text-white transition-colors border border-white/10">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: About & Support */}
          <div className="space-y-4">
            <h3 className="font-bold text-white/90 text-xs uppercase tracking-wider">{t("footer.aboutSupport")}</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-white/60 hover:text-primary transition-colors text-sm">{t("footer.aboutTherapist")}</Link>
              </li>
              <li>
                <Link to="/booking" className="text-white/60 hover:text-primary transition-colors text-sm">{t("common.bookCall")}</Link>
              </li>
              <li>
                <Link to="/faq" className="text-white/60 hover:text-primary transition-colors text-sm">{t("footer.faq")}</Link>
              </li>
              <li>
                <Link to="/feedback" className="text-white/60 hover:text-primary transition-colors text-sm">{t("footer.shareStory")}</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div className="space-y-4">
            <h3 className="font-bold text-white/90 text-xs uppercase tracking-wider">{t("footer.therapyServices")}</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/services" className="text-white/60 hover:text-primary transition-colors text-sm">{t("footer.servicesOverview")}</Link>
              </li>
              <li>
                <Link to="/career-counselling" className="text-white/60 hover:text-primary transition-colors text-sm">{t("nav.careerCounselling")}</Link>
              </li>
              <li>
                <Link to="/mental-wellness" className="text-white/60 hover:text-primary transition-colors text-sm">{t("nav.mentalWellness")}</Link>
              </li>
              <li>
                <Link to="/parenting-guidance" className="text-white/60 hover:text-primary transition-colors text-sm">{t("nav.parentingGuidance")}</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="space-y-4">
            <h3 className="font-bold text-white/90 text-xs uppercase tracking-wider">{t("footer.location")}</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 group">
                <MapPin className="w-4 h-4 text-primary mt-0.5" />
                <span className="text-white/70 text-xs leading-relaxed group-hover:text-white transition-colors">
                  M-15, Business Square,<br />
                  Canada Corner, Nashik,<br />
                  Maharashtra, India
                </span>
              </li>
              <li className="flex items-center gap-3 group">
                <MessageSquare className="w-4 h-4 text-primary" />
                <a href="https://wa.me/919882421008" target="_blank" rel="noopener noreferrer" className="text-white/70 text-sm hover:text-[#25D366] transition-colors group-hover:text-white">
                  {t("footer.whatsappChat")}
                </a>
              </li>
              <li className="flex items-center gap-3 group">
                <Mail className="w-4 h-4 text-primary" />
                <a href="mailto:connectdecodeminds@gmail.com" target="_blank" rel="noopener noreferrer" className="text-white/70 text-sm hover:text-primary transition-colors group-hover:text-white break-all">
                  connectdecodeminds@gmail.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Separator & Copyright */}
        <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-[11px] font-medium">
            © {new Date().getFullYear()} Decode Minds. {t("footer.copyright")}
          </p>
          <div className="flex gap-4 text-[10px] text-white/40 uppercase tracking-widest font-bold">
            <Link to="/privacy" className="hover:text-primary transition-colors">{t("footer.privacy")}</Link>
            <span className="w-1 h-1 bg-white/20 rounded-full mt-1.5"></span>
            <Link to="/terms" className="hover:text-primary transition-colors">{t("footer.terms")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
