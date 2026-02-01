import { Instagram, Linkedin, Youtube, Mail, MapPin, Phone } from "lucide-react";
import logo from "@/assets/decode-minds-logo.png";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-accent text-accent-foreground pt-20 pb-10 text-sm border-t border-white/5 relative overflow-hidden">
      {/* Subtle Background Pattern/Glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-16">

          {/* Column 1: Who We Are */}
          <div className="space-y-6">
            <div>
              <h3 className="font-serif text-xl font-bold text-white mb-4 relative inline-block">
                {t("footer.whoWeAre")}
                <span className="absolute -bottom-1 left-0 w-8 h-1 bg-primary rounded-full"></span>
              </h3>
            </div>
            <div className="flex flex-col gap-3">
              <Link to="/about" className="hover:text-primary transition-all duration-300 flex items-center group">
                <span className="w-0 group-hover:w-4 h-[1px] bg-primary mr-0 group-hover:mr-2 transition-all duration-300"></span>
                {t("footer.aboutTherapist")}
              </Link>
              <Link to="/services" className="hover:text-primary transition-all duration-300 flex items-center group">
                <span className="w-0 group-hover:w-4 h-[1px] bg-primary mr-0 group-hover:mr-2 transition-all duration-300"></span>
                {t("footer.therapyServices")}
              </Link>

              {/* Affiliations */}
              <div className="mt-6 pt-6 border-t border-white/10">
                <p className="text-xs text-white/40 uppercase tracking-widest font-semibold mb-3">Affiliated with</p>
                <div className="flex gap-4">
                  <div className="h-10 w-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-[10px] font-bold text-white/50 hover:border-primary/50 hover:text-primary transition-all cursor-default">APA</div>
                  <div className="h-10 w-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-[10px] font-bold text-white/50 hover:border-primary/50 hover:text-primary transition-all cursor-default">IACP</div>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Support */}
          <div className="space-y-6">
            <div>
              <h3 className="font-serif text-xl font-bold text-white mb-4 relative inline-block">
                {t("footer.support")}
                <span className="absolute -bottom-1 left-0 w-8 h-1 bg-primary rounded-full"></span>
              </h3>
            </div>
            <ul className="space-y-3">
              <li>
                <Link to="#" className="text-white/70 hover:text-primary transition-all duration-300 block">
                  {t("footer.blog")}
                </Link>
              </li>
              <li>
                <Link to="#" className="text-white/70 hover:text-primary transition-all duration-300 block">
                  {t("footer.faq")}
                </Link>
              </li>
              <li>
                <Link to="#" className="text-white/70 hover:text-primary transition-all duration-300 block">
                  {t("footer.newsletter")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Terms & Conditions */}
          <div className="space-y-6">
            <div>
              <h3 className="font-serif text-xl font-bold text-white mb-4 relative inline-block">
                {t("footer.logistics")}
                <span className="absolute -bottom-1 left-0 w-8 h-1 bg-primary rounded-full"></span>
              </h3>
            </div>
            <ul className="space-y-3">
              <li>
                <Link to="/terms" className="text-white/70 hover:text-primary transition-all duration-300 block">
                  {t("footer.privacy")}
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-white/70 hover:text-primary transition-all duration-300 block">
                  {t("footer.terms")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Location */}
          <div className="space-y-6">
            <div>
              <h3 className="font-serif text-xl font-bold text-white mb-4 relative inline-block">
                {t("footer.location")}
                <span className="absolute -bottom-1 left-0 w-8 h-1 bg-primary rounded-full"></span>
              </h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3 group">
                <div className="p-2 bg-white/5 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <MapPin className="w-4 h-4 text-primary" />
                </div>
                <p className="text-white/70 leading-relaxed group-hover:text-white transition-colors">
                  Nashik, Maharashtra<br />
                  India
                </p>
              </div>
              <div className="flex items-start gap-3 group">
                <div className="p-2 bg-white/5 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <Phone className="w-4 h-4 text-primary" />
                </div>
                <div className="flex flex-col">
                  <a href="tel:+917020555468" className="text-white/70 hover:text-primary transition-colors group-hover:text-white">
                    +91 70205 55468
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3 group">
                <div className="p-2 bg-white/5 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <Mail className="w-4 h-4 text-primary" />
                </div>
                <a href="mailto:connectdecodeminds@gmail.com" className="text-white/70 hover:text-primary transition-colors break-all group-hover:text-white">
                  connectdecodeminds@gmail.com
                </a>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <a href="https://www.instagram.com/decode_minds?igsh=N3lodWxnaTZzNmdk" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-white/5 rounded-xl hover:bg-primary hover:text-white hover:-translate-y-1 transition-all duration-300 border border-white/10 shadow-lg shadow-black/20">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://www.linkedin.com/in/decode-minds-6b60823aa" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-white/5 rounded-xl hover:bg-primary hover:text-white hover:-translate-y-1 transition-all duration-300 border border-white/10 shadow-lg shadow-black/20">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://youtube.com/@decode_minds2026?si=DNcQnjJ2CpDSzrXQ" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-white/5 rounded-xl hover:bg-primary hover:text-white hover:-translate-y-1 transition-all duration-300 border border-white/10 shadow-lg shadow-black/20">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Disclaimer Section */}
        <div className="mt-16 pt-10 border-t border-white/10">
          <div className="bg-white/5 p-6 md:p-8 rounded-3xl border border-white/5">
            <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">{t("footer.disclaimerTitle")}</h4>
            <div className="text-xs text-white/50 space-y-3 text-justify leading-relaxed">
              <p>{t("footer.disclaimer1")}</p>
              <p>
                All investment strategies discussed involve inherent risks. Past performance is not indicative of future results. Decode Minds does not guarantee any specific financial outcome, profit, or return on investment. The information, tools, and assessments provided are for educational and planning purposes only.
              </p>
            </div>
          </div>
        </div>

        {/* Brand & Copyright */}
        <div className="pt-12 mt-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-lg rounded-full group-hover:bg-primary/40 transition-all duration-500"></div>
              <img src={logo} alt="Decode Minds" className="h-10 w-auto opacity-90 relative z-10 brightness-110" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-2xl text-white tracking-tight">Decode Minds</span>
              <span className="text-xs text-white/40 tracking-wide font-medium">Revealing your true potential</span>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2 text-right">
            <p className="text-white/40 text-xs font-medium">
              © {new Date().getFullYear()} Decode Minds. {t("footer.copyright")}
            </p>
            <div className="flex gap-4 text-[10px] text-white/30 uppercase tracking-widest font-bold">
              <Link to="/terms" className="hover:text-primary transition-colors">Privacy</Link>
              <span className="w-1 h-1 bg-white/10 rounded-full mt-1.5"></span>
              <Link to="/terms" className="hover:text-primary transition-colors">Terms</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
