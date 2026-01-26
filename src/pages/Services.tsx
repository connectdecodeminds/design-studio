import { ArrowRight, Brain, GraduationCap, Heart, Sparkles, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Link } from "react-router-dom";

const services = [
  {
    icon: Heart,
    title: "Personal & Clinical Counseling",
    description: "Anxiety, Relationships, Life Transitions",
    items: ["Anxiety Management", "Relationship Issues", "Life Transitions"],
    color: "primary",
    cta: "Heal & Grow",
    details: "Professional counseling services to help you navigate life's challenges with evidence-based therapeutic approaches.",
    duration: "60-90 minutes per session",
    price: "₹2,500 per session",
  },
  {
    icon: GraduationCap,
    title: "Student & Career Guidance",
    description: "Science vs. Commerce vs. Arts",
    items: ["Stream Selection", "Career Planning", "College Guidance"],
    color: "secondary",
    cta: "Find Your Path",
    details: "Comprehensive career guidance helping students make informed decisions about their academic and professional future.",
    duration: "90 minutes + 2 assessments",
    price: "₹3,500 package",
  },
  {
    icon: Brain,
    title: "Holland Codes Aptitude Test",
    description: "Discover your personality type",
    items: ["Scientific Assessment", "Detailed Report", "Career Matching"],
    color: "accent",
    cta: "Take the Test",
    details: "Scientifically validated assessment to identify your personality type and match it with suitable career paths.",
    duration: "45-60 minutes",
    price: "₹1,500 (included in packages)",
  },
  {
    icon: Sparkles,
    title: "Exam Anxiety & Performance",
    description: "Build confidence for exams",
    items: ["Stress Management", "Study Techniques", "Performance Psychology"],
    color: "primary",
    cta: "Build Confidence",
    details: "Specialized program to help students overcome exam anxiety and improve academic performance through proven techniques.",
    duration: "4-6 sessions",
    price: "₹8,000 package",
  },
];

export default function Services() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="pt-20 pb-8 md:pt-24 md:pb-12 bg-gradient-to-br from-soft-teal via-background to-soft-orange flex items-center min-h-[40vh]">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
              Our <span className="text-highlight">Services</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground">
              Comprehensive psychological and career guidance services tailored to your unique needs
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 sm:py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="card-elevated p-6 sm:p-8 flex flex-col animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-4 sm:gap-6 mb-6">
                  <div
                    className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center flex-shrink-0 ${service.color === "primary"
                        ? "bg-soft-teal"
                        : service.color === "secondary"
                          ? "bg-soft-orange"
                          : "bg-muted"
                      }`}
                  >
                    <service.icon
                      className={`w-7 h-7 sm:w-8 sm:h-8 ${service.color === "primary"
                          ? "text-primary"
                          : service.color === "secondary"
                            ? "text-secondary"
                            : "text-accent"
                        }`}
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-serif text-xl sm:text-2xl font-bold mb-2">{service.title}</h3>
                    <p className="text-sm sm:text-base text-muted-foreground">{service.description}</p>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-foreground mb-4">{service.details}</p>

                <div className="space-y-2 mb-6">
                  {service.items.map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0" />
                      <span className="text-sm sm:text-base text-foreground">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6 pt-4 border-t border-border">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Duration</p>
                    <p className="text-sm font-medium">{service.duration}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Investment</p>
                    <p className="text-sm font-medium">{service.price}</p>
                  </div>
                </div>

                <Link to="/booking" className="mt-auto">
                  <Button
                    className="rounded-full w-full group"
                    variant={service.color === "primary" ? "default" : "outline"}
                  >
                    {service.cta}
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-accent text-accent-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-accent-foreground">
              Ready to Start Your Journey?
            </h2>
            <p className="text-base sm:text-lg text-accent-foreground/80 mb-6 sm:mb-8">
              Book a consultation today and take the first step towards clarity and growth
            </p>
            <Link to="/booking">
              <Button className="btn-primary rounded-full px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg">
                Book Your Session
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
