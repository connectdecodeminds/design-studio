import { Award, Brain, Heart, MapPin, Mail, Phone } from "lucide-react";
import counselorImage from "@/assets/counselor-atul.png";
import logo from "@/assets/decode-minds-logo.png";

const credentials = [
  {
    icon: Brain,
    title: "Neuro-Science Based Approach",
    description: "Evidence-driven methods",
  },
  {
    icon: Heart,
    title: "Holistic Life Strategy",
    description: "Mind, career & wellbeing",
  },
];

export function About() {
  return (
    <section id="about" className="py-12 sm:py-16 md:py-20 bg-[#2C3E50] text-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Column - Profile Card */}
          <div className="relative">
            <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-6 sm:p-8 border border-white/10">
              <div className="flex flex-col items-center text-center mb-6">
                <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-3xl overflow-hidden bg-white/10 flex items-center justify-center border-2 border-primary/30 mb-6">
                  <img
                    src={logo}
                    alt="Decode Minds Logo"
                    className="w-24 h-24 object-contain"
                  />
                </div>
                <div className="flex flex-col items-center gap-2 mb-2">
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold">
                    Decode Minds
                  </h3>
                  <p className="text-primary font-medium text-base sm:text-lg">
                    Revealing your true potential
                  </p>
                </div>
                <p className="text-white/70 text-sm max-w-xs mx-auto">
                  Expert Clinical Psychology & Career Guidance for individuals at every stage of life.
                </p>
              </div>

              <div className="space-y-3 text-sm sm:text-base border-t border-white/10 pt-6">
                <div className="flex items-center gap-3 justify-center">
                  <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>connectdecodeminds@gmail.com</span>
                </div>
                <div className="flex items-center gap-3 justify-center">
                  <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>Nashik, Maharashtra, India</span>
                </div>
              </div>

              {/* Company Mission/Vision instead of person map */}
              <div className="mt-8 p-4 bg-primary/10 rounded-xl border border-primary/20">
                <p className="text-xs text-center text-primary-foreground font-medium uppercase tracking-wider mb-2">Our Mission</p>
                <p className="text-sm text-center text-white/80 leading-relaxed italic">
                  "To empower minds through scientific guidance and clinical excellence, fostering growth and clarity across the lifespan."
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Credentials */}
          <div className="space-y-6">
            <div className="grid gap-6">
              {credentials.map((credential, index) => (
                <div
                  key={credential.title}
                  className="flex items-center gap-4 bg-white/5 backdrop-blur-sm rounded-2xl p-5 sm:p-6 border border-white/10 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center flex-shrink-0">
                    <credential.icon className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-base sm:text-lg mb-1">
                      {credential.title}
                    </h4>
                    <p className="text-white/70 text-sm">{credential.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Certified Clinician Badge */}
            <div className="flex items-center gap-4 bg-white/5 backdrop-blur-sm rounded-2xl p-5 sm:p-6 border border-white/10">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-accent/20 border-2 border-accent flex items-center justify-center flex-shrink-0">
                <Award className="w-8 h-8 sm:w-10 sm:h-10 text-accent" />
              </div>
              <div>
                <h4 className="font-semibold text-base sm:text-lg mb-1">
                  Certified Clinicart
                </h4>
                <p className="text-white/70 text-sm">(Not just a coach)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
