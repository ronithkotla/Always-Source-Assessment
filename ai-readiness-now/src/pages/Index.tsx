import { useState } from "react";
import { HeroSection } from "@/components/HeroSection";
import { BenefitsSection } from "@/components/BenefitsSection";
import { LeadCaptureForm } from "@/components/LeadCaptureForm";

const Index = () => {
  const [, setShowForm] = useState(false);

  const scrollToForm = () => {
    const formSection = document.getElementById('lead-form');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
    setShowForm(true);
  };

  return (
    <div className="min-h-screen">
      <HeroSection onCtaClick={scrollToForm} />
      <BenefitsSection onCtaClick={scrollToForm} />
      <div id="lead-form">
        <LeadCaptureForm />
      </div>
    </div>
  );
};

export default Index;