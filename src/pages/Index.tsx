import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { About } from "@/components/About";
import { MobileAppShowcase } from "@/components/MobileAppShowcase";
import { BookingSection } from "@/components/BookingSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Services />
      <About />
      <MobileAppShowcase />
      <BookingSection />
      <Footer />
    </div>
  );
};

export default Index;
