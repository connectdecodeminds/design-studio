import { useState } from "react";
import { Menu, X, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import logo from "@/assets/decode-minds-logo.png";
import { useTranslation } from "react-i18next";

export function Header() {
  const { t, i18n } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const toggleLanguage = () => {
    const newLang = i18n.language === "en" ? "hi" : "en";
    i18n.changeLanguage(newLang);
  };

  const navLinks = [
    { label: t("nav.home"), href: "/" },
    { label: t("nav.services"), href: "/services" },
    { label: t("nav.about"), href: "/about" },
    { label: t("nav.mobileApp"), href: "/mobile-app" },
  ];

  const isActive = (href: string) => {
    if (href === "/" && location.pathname === "/") return true;
    if (href !== "/" && location.pathname.startsWith(href)) return true;
    return false;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-border shadow-sm h-16 md:h-18 flex items-center">
      <div className="container mx-auto px-4 w-full">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="Decode Minds" className="h-8 sm:h-10 md:h-12 w-auto" />
            <div className="hidden sm:block">
              <span className="font-serif text-base sm:text-lg font-bold text-accent">Decode Minds</span>
              <p className="text-[10px] sm:text-xs text-muted-foreground -mt-1">Revealing your true potential</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className={`text-sm font-medium transition-colors ${isActive(link.href)
                  ? "text-primary"
                  : "text-foreground hover:text-primary"
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA & Language Switcher */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              className="flex items-center gap-2 text-accent hover:text-primary"
            >
              <Globe size={18} />
              <span className="font-bold">{i18n.language === "en" ? "HI" : "EN"}</span>
            </Button>
            <Link to="/booking">
              <Button className="btn-primary rounded-full px-6 whitespace-nowrap">
                {t("common.bookCall")}
              </Button>
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              className="flex items-center gap-2 text-accent"
            >
              <Globe size={18} />
              <span className="font-bold">{i18n.language === "en" ? "HI" : "EN"}</span>
            </Button>
            <button
              className="p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in bg-background/95 backdrop-blur-sm">
            <nav className="flex flex-col gap-3 sm:gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`text-base font-medium transition-colors ${isActive(link.href)
                    ? "text-primary"
                    : "text-foreground hover:text-primary"
                    }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link to="/booking">
                <Button className="btn-primary rounded-full w-full mt-2">
                  {t("common.bookCall")}
                </Button>
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
