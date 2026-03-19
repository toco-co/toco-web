import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import HowItWorks from "./components/HowItWorks";
import TrustSection from "./components/TrustSection";
import LeadForm from "./components/LeadForm";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import WhatsAppFloating from "./components/WhatsAppFloating";

export default function Page() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f8fafc_0%,#ffffff_30%,#f8fafc_100%)] text-slate-900">
      <Navbar />
      <Hero />
      <Categories />
      <HowItWorks />
      <TrustSection />
      <LeadForm />
      <FinalCTA />
      <Footer />
      <WhatsAppFloating />
    </main>
  );
}