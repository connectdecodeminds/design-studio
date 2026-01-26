import { Instagram, Linkedin, Youtube, Mail } from "lucide-react";
import logo from "@/assets/decode-minds-logo.png";

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Mail, href: "mailto:connectdecodeminds@gmail.com", label: "Email" },
];

const footerLinks = [
  {
    title: "Services",
    links: [
      { label: "Career Guidance", href: "#services" },
      { label: "Counseling", href: "#services" },
      { label: "Assessments", href: "#services" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Mobile App", href: "#app" },
      { label: "Blog", href: "#" },
      { label: "FAQ", href: "#" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "Book Session", href: "#booking" },
      { label: "About Atul", href: "#about" },
      { label: "Get in Touch", href: "#about" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-accent text-accent-foreground py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Decode Minds" className="h-12 w-auto object-contain" />
              <div>
                <h3 className="font-serif text-xl font-bold text-accent-foreground">Decode Minds</h3>
                <p className="text-sm text-accent-foreground/70">Revealing your true potential</p>
              </div>
            </div>
            <p className="text-accent-foreground/70 text-sm max-w-xs mb-6">
              Expert clinical psychology and career guidance for students
              and individuals at every stage of life.
            </p>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-accent-foreground/10 hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="font-semibold mb-4">{group.title}</h4>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-accent-foreground/70 hover:text-primary transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-accent-foreground/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-accent-foreground/60 text-sm">
            © 2024 Decode Minds. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-accent-foreground/60">
            <a href="#" className="hover:text-primary">Privacy Policy</a>
            <a href="#" className="hover:text-primary">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
