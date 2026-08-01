
import { Helmet } from "react-helmet-async";
import { ArrowRight, Brain, GraduationCap, Heart, Baby } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { useTranslation } from "react-i18next";

const useServicesData = () => {
  const { t } = useTranslation();

  const serviceCategories = [
    {
      title: t("servicesPage.cat1"),
      description: t("servicesPage.cat1Desc"),
      color: "primary",
      icon: GraduationCap,
      subcategories: [
        {
          title: t("servicesPage.career.3.title", "Secondary School Guidance (Ages 13-15)"),
          items: [
            t("servicesPage.career.3.item1", "Stream Selection & Subject Choice"),
            t("servicesPage.career.3.item2", "Psychometric Profiling (Aptitude & Interest)"),
            t("servicesPage.career.3.item3", "Study Habits & Exam Anxiety Management")
          ],
        },
        {
          title: t("servicesPage.career.4.title", "Senior Career Counselling (Ages 16-18)"),
          items: [
            t("servicesPage.career.4.item1", "Career Path Mapping & Entrance Exam Strategy"),
            t("servicesPage.career.4.item2", "Adolescent Counselling (Identity & Focus)"),
            t("servicesPage.career.4.item3", "College Application Guidance")
          ],
        },
        {
          title: t("servicesPage.career.5.title", "Higher Education & Early Career"),
          items: [
            t("servicesPage.career.5.item1", "Graduation & Post-Graduation"),
            t("servicesPage.career.5.item2", "Specialization Checks"),
            t("servicesPage.career.5.item3", "Campus to Corporate Transition"),
            t("servicesPage.career.5.item4", "Profile Building for Study Abroad")
          ],
        },
        {
          title: t("servicesPage.career.6.title", "Professional Pivot & Career Transition"),
          items: [
            t("servicesPage.career.6.item1", "Career Transition Mapping"),
            t("servicesPage.career.6.item2", "Higher Education Guidance"),
            t("servicesPage.career.6.item3", "Professional Personality Deep-Dive")
          ],
        },
      ],
    },
    {
      title: t("servicesPage.cat2"),
      description: t("servicesPage.cat2Desc"),
      color: "accent",
      icon: Heart,
      subcategories: [
        {
          title: t("servicesPage.wellness.1.title", "Expert Mental Wellness"),
          items: [
            t("servicesPage.wellness.1.item1", "Stress & Anxiety Management"),
            t("servicesPage.wellness.1.item2", "Depression Counselling"),
            t("servicesPage.wellness.1.item3", "Cognitive Behavioral Techniques")
          ],
        },
        {
          title: t("servicesPage.wellness.2.title", "Emotional & Social Wellness"),
          items: [
            t("servicesPage.wellness.2.item1", "Anger Management"),
            t("servicesPage.wellness.2.item2", "Overcoming Social Phobia/Shyness"),
            t("servicesPage.wellness.2.item3", "Building Resilience & Self-Esteem")
          ],
        },
        {
          title: t("servicesPage.wellness.3.title", "Relationship & Family Harmony"),
          items: [
            t("servicesPage.wellness.3.item1", "Pre-Marital Compatibility"),
            t("servicesPage.wellness.3.item2", "Marital Counselling"),
            t("servicesPage.wellness.3.item3", "Family Conflict Resolution")
          ],
        },
        {
          title: t("servicesPage.wellness.4.title", "Pre & Post Maternity Wellness"),
          items: [
            t("servicesPage.wellness.4.item1", "Postpartum Depression Support"),
            t("servicesPage.wellness.4.item2", "Pregnancy Anxiety Management"),
            t("servicesPage.wellness.4.item3", "Transitioning to Motherhood")
          ],
        },
      ],
    },
    {
      title: t("servicesPage.cat4"),
      description: t("servicesPage.cat4Desc"),
      color: "primary",
      icon: Baby,
      subcategories: [
        {
          title: t("servicesPage.parenting.1.title", "Parenting & Developmental Coaching"),
          items: [
            t("servicesPage.parenting.1.item1", "Guidance on positive reinforcement"),
            t("servicesPage.parenting.1.item2", "Handling tantrums"),
            t("servicesPage.parenting.1.item3", "Ensuring key emotional milestones")
          ],
        },
        {
          title: t("servicesPage.parenting.2.title", "Child Guidance & Behavior"),
          items: [
            t("servicesPage.parenting.2.item1", "Focusing on focus and discipline"),
            t("servicesPage.parenting.2.item2", "Social confidence"),
            t("servicesPage.parenting.2.item3", "Nurturing Emotional Intelligence")
          ],
        },
        {
          title: t("servicesPage.career.1.title", "Early Childhood Development (Ages 1-5)"),
          items: [
            t("servicesPage.career.1.item1", "Developmental Milestone Assessment"),
            t("servicesPage.career.1.item2", "Play Therapy & Behavioral Foundation"),
            t("servicesPage.career.1.item3", "Positive Parenting Coaching")
          ],
        },
        {
          title: t("servicesPage.career.2.title", "Primary School Support (Ages 6-12)"),
          items: [
            t("servicesPage.career.2.item1", "Emotional Intelligence (EQ) for Kids"),
            t("servicesPage.career.2.item2", "Academic Interest Discovery"),
            t("servicesPage.career.2.item3", "Social Skills Building")
          ],
        }
      ]
    }
  ];

  return { serviceCategories };
};

export default function Services() {
  const { t } = useTranslation();
  const { serviceCategories } = useServicesData();

  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>Our Services | Career Guidance, Mental Wellness &amp; Parenting — Decode Minds</title>
        <meta name="description" content="Explore Decode Minds’ full range of services: psychometric career counselling for students, mental wellness therapy for adults, and child development &amp; parenting guidance across India." />
      </Helmet>
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-12 md:pt-32 md:pb-16 bg-gradient-to-br from-soft-teal/20 via-background to-soft-orange/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              {t("servicesPage.heroTitle")}
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground">
              {t("servicesPage.heroDesc")}
            </p>
          </div>
        </div>
      </section>

      {/* Services Content */}
      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 max-w-5xl mx-auto">
            {serviceCategories.map((category, index) => (
              <div key={category.title} className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-border/50 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4 mb-8">
                  <div className={`p-3 rounded-2xl ${category.color === 'primary' ? 'bg-primary/10 text-primary' :
                    category.color === 'secondary' ? 'bg-secondary/10 text-secondary' :
                      'bg-accent/10 text-accent'
                    }`}>
                    <category.icon className="w-8 h-8" />
                  </div>
                  <div>
                    <h2 className="font-serif text-xl sm:text-2xl font-bold mb-2">{category.title}</h2>
                    <p className="text-muted-foreground text-lg">{category.description}</p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-8">
                  {category.subcategories.map((sub) => (
                    <div key={sub.title} className="space-y-3">
                      <h3 className="font-bold text-base text-gray-800 border-l-4 border-primary pl-3">{sub.title}</h3>
                      <ul className="space-y-2">
                        {sub.items.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                            <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-gray-100 flex justify-end">
                  <Link to="/booking">
                    <Button className="rounded-full">
                      {t("common.bookCall")} <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50 text-accent border-t border-border/50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-6">{t("servicesPage.readyTitle")}</h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            {t("servicesPage.readyDesc")}
          </p>
          <Link to="/booking">
            <Button size="lg" className="rounded-full bg-primary hover:bg-primary/90 text-white font-semibold px-10 py-7 text-lg shadow-lg hover:shadow-xl transition-all">
              {t("common.bookCall")}
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
