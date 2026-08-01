import { useState, useEffect, useRef } from "react";
import { Menu, X, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import logo from "@/assets/decode-minds-logo.png";
import { useTranslation } from "react-i18next";

export function Header() {
  const { t, i18n } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        mobileMenuOpen &&
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setMobileMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [mobileMenuOpen]);

  const toggleLanguage = () => {
    const newLang = i18n.language.startsWith("en") ? "hi" : "en";
    i18n.changeLanguage(newLang);
  };

  const navLinks = [
    { label: t("nav.home", "Home"), href: "/" },
    { label: t("nav.about", "About"), href: "/about" },
    { label: t("nav.services", "Services"), href: "/services" },
    { label: t("nav.careerCounselling", "Career Counselling"), href: "/career-counselling" },
    { label: t("nav.mentalWellness", "Mental Wellness"), href: "/mental-wellness" },
    { label: t("nav.parentingGuidance", "Parenting Guidance"), href: "/parenting-guidance" },
    // { label: t("nav.personalSpace", "Personal Space"), href: "/personal-space" },
  ];

  const isActive = (href: string) => {
    if (href === "/" && location.pathname === "/") return true;
    if (href !== "/" && location.pathname.startsWith(href)) return true;
    return false;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass shadow-sm h-16 md:h-20 flex items-center transition-all duration-300">
      <div className="container mx-auto px-4 w-full">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="Decode Minds" className="h-8 sm:h-10 md:h-12 w-auto" />
            <div className="flex flex-col">
              <span className="font-serif text-sm sm:text-lg font-bold text-accent leading-tight">Decode Minds</span>
              <p className="text-[9px] sm:text-xs text-muted-foreground">Revealing your true potential</p>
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
              <span className="font-bold">{i18n.language.startsWith("en") ? "HI" : "EN"}</span>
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
              <span className="font-bold">{i18n.language.startsWith("en") ? "HI" : "EN"}</span>
            </Button>
            <button
              ref={buttonRef}
              className="p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div
            ref={menuRef}
            className="absolute top-16 left-0 w-full bg-background/95 backdrop-blur-xl border-b border-border shadow-2xl md:hidden animate-fade-in-up origin-top"
            style={{ height: 'calc(100vh - 4rem)' }}
          >
            <nav className="flex flex-col h-full p-6 gap-6 overflow-y-auto">
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={link.href}
                    className={`text-lg font-medium py-2 border-b border-border/40 transition-colors ${isActive(link.href)
                      ? "text-primary border-primary"
                      : "text-foreground hover:text-primary"
                      }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="mt-auto pb-8 space-y-4">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => {
                    toggleLanguage();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full justify-center gap-2"
                >
                  <Globe size={18} />
                  <span>{i18n.language.startsWith("en") ? "Switch to Hindi" : "Switch to English"}</span>
                </Button>

                <Link to="/booking" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="btn-primary w-full text-lg py-6 shadow-lg">
                    {t("common.bookCall")}
                  </Button>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
