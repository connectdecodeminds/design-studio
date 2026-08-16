import { Helmet } from "react-helmet-async";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { Methodology } from "@/components/Methodology";
import { BookingSection } from "@/components/BookingSection";
import { Testimonials } from "@/components/Testimonials";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Decode Minds | Expert Psychology, Career Counselling &amp; Mental Wellness — Nashik, India</title>
        <meta name="description" content="Decode Minds offers certified psychometric career guidance, clinical mental wellness counselling, and parenting support for students, families and professionals across India. Book your free discovery call today." />
      </Helmet>
      <Header />
      <main className="snap-container">
        {/* Visually hidden H1 for SEO — hero slider shows the visual heading */}
        <h1 className="sr-only">
          Decode Minds — Expert Psychology, Career Counselling &amp; Mental Wellness in India
        </h1>
        <div className="snap-section"><Hero /></div>
        <div className="snap-section"><WhyChooseUs /></div>
        <div className="snap-section"><Services /></div>
        <div className="snap-section"><Methodology /></div>
        <div className="snap-section"><BookingSection /></div>
        <div className="snap-section"><Testimonials /></div>
        <div className="snap-section"><Footer /></div>
      </main>
    </div>
  );
};

export default Index;
