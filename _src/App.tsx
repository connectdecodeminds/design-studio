
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import Services from "./pages/Services";
import AboutPage from "./pages/AboutPage";
import AdminLayout from "./layouts/AdminLayout";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminPlaceholder from "./pages/admin/Placeholder";
import ClientsIntelligence from "./pages/admin/ClientsIntelligence";
import CombinedReportBuilder from "./pages/admin/CombinedReportBuilder";
import CounselorPanel from "./pages/admin/CounselorPanel";
import PredictiveCareerEngine from "./pages/admin/PredictiveCareerEngine";
import MobileApp from "./pages/MobileApp";
import Booking from "./pages/Booking";
import NotFound from "./pages/NotFound";
import Terms from "./pages/Terms";
import Feedback from "./pages/Feedback";
import PersonalSpace from "./pages/PersonalSpace";
import FAQ from "./pages/FAQ";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Privacy from "./pages/Privacy";
import CareerCounselling from "./pages/CareerCounselling";
import MentalWellness from "./pages/MentalWellness";
import ParentingGuidance from "./pages/ParentingGuidance";
import NashikPage from "./pages/NashikPage";
import OnlineCounsellingPage from "./pages/OnlineCounsellingPage";
import ScrollToTop from "./components/ScrollToTop";
import { FloatingContact } from "./components/FloatingContact";

import { SEO } from "./components/SEO";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <HashRouter>
        <SEO />
        <ScrollToTop />
        <FloatingContact />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/mobile-app" element={<MobileApp />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/personal-space" element={<PersonalSpace />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/career-counselling" element={<CareerCounselling />} />
          <Route path="/mental-wellness" element={<MentalWellness />} />
          <Route path="/parenting-guidance" element={<ParentingGuidance />} />
          <Route path="/nashik" element={<NashikPage />} />
          <Route path="/online-counselling" element={<OnlineCounsellingPage />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="/admin/dashboard" element={<AdminLayout><AdminDashboard /></AdminLayout>} />
          <Route path="/admin/clients" element={<AdminLayout><ClientsIntelligence /></AdminLayout>} />
          <Route path="/admin/combined-reports" element={<AdminLayout><CombinedReportBuilder /></AdminLayout>} />
          <Route path="/admin/counselor-panel" element={<AdminLayout><CounselorPanel /></AdminLayout>} />
          <Route path="/admin/predictive-engine" element={<AdminLayout><PredictiveCareerEngine /></AdminLayout>} />
          <Route path="/admin/*" element={<AdminLayout><AdminPlaceholder /></AdminLayout>} />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </HashRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
