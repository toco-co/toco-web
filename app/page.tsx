import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import HowItWorks from "./components/HowItWorks";
import TrustSection from "./components/TrustSection";
import LeadForm from "./components/LeadForm";
import Footer from "./components/Footer";
import WhatsAppFloating from "./components/WhatsAppFloating";

export default function Page() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <Hero />
      <Categories />
      <HowItWorks />
      <TrustSection />
      <LeadForm />
      <Footer />
      <WhatsAppFloating />
    </main>
  );
}