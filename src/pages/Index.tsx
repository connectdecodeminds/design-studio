import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { Methodology } from "@/components/Methodology";
import { BookingSection } from "@/components/BookingSection";
import { VideoTestimonials } from "@/components/VideoTestimonials";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="snap-container">
        <div className="snap-section"><Hero /></div>
        <div className="snap-section"><WhyChooseUs /></div>
        <div className="snap-section"><Services /></div>
        <div className="snap-section"><Methodology /></div>
        <div className="snap-section"><BookingSection /></div>
        <div className="snap-section"><VideoTestimonials /></div>
        <div className="snap-section"><Footer /></div>
      </main>
    </div>
  );
};

export default Index;
