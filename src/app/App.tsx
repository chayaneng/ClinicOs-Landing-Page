import Header from './components/Header';
import {
  HeroSection,
  ClinicLossCalculatorSection,
  WhatHappensSection,
  RevenueDashboardSection,
  RoleBasedSection,
  TrustSection,
  TestimonialsSection,
  PricingSection,
  FinalCTASection,
  FAQSection,
  ContactUsSection,
  FooterSection
} from './components/sections';
import { useEffect } from "react";
import { useTranslation } from "react-i18next";


export default function App() {
  const { i18n } = useTranslation();

  useEffect(() => {
    document.body.style.fontFamily =
      i18n.language === "bn"
        ? "'Noto Sans Bengali', sans-serif"
        : "'Montserrat', sans-serif";
  }, [i18n.language]);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <ClinicLossCalculatorSection />
      <WhatHappensSection />
      <RevenueDashboardSection />
      <RoleBasedSection />
      <TrustSection />
      <TestimonialsSection />
      <PricingSection />
      <FinalCTASection />
      <FAQSection />
      <ContactUsSection />
      <FooterSection />
    </div>
  );
}
