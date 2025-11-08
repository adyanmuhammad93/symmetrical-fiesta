import React from "react";
import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { HowItWorks } from "./sections/HowItWorks";
import { Features } from "./sections/Features";
import { InstantResult } from "./sections/InstantResult";
import { Pricing } from "./sections/Pricing";
import { CTA } from "./sections/CTA";
import { Footer } from "./sections/Footer";

export const OurTestRedesign = () => {
  return (
    <div className="bg-background flex flex-col w-full">
      <Header />
      <Hero />
      <HowItWorks />
      <Features />
      <InstantResult />
      <Pricing />
      <CTA />
      <Footer />
    </div>
  );
};
