"use client";

import LandingHeader from "@/components/landing/LandingHeader";
import Hero from "@/components/landing/Hero";
import LogosSection from "@/components/landing/LogosSection";
import Features from "@/components/landing/Features";
import HowItWorks from "@/components/landing/HowItWorks";
import FAQ from "@/components/landing/FAQ";
import Feedback from "@/components/landing/Feedback";
import Pricing from "@/components/landing/Pricing";
import CTASection from "@/components/landing/CTASection";
import LandingFooter from "@/components/landing/LandingFooter";

export default function LandingPage() {
  return (
    <div className="landing-page min-h-screen bg-[var(--theme-bg)] font-body-landing text-[var(--theme-text)] antialiased">
      <LandingHeader />
      <main>
        <Hero />
        <LogosSection />
        <Features />
        <HowItWorks />
        <FAQ />
        <Feedback />
        <Pricing />
        <CTASection />
        <LandingFooter />
      </main>
    </div>
  );
}
