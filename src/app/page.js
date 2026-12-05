"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Pricing from "@/components/Pricing";
import Contact from "@/components/Contact";

export default function HomePage() {
  const [selectedPackage, setSelectedPackage] = useState("Growth Engine");

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <Portfolio />
        <Pricing onSelectPackage={setSelectedPackage} />
        <Contact
          selectedPackage={selectedPackage}
          onPackageChange={setSelectedPackage}
        />
      </main>
    </div>
  );
}
