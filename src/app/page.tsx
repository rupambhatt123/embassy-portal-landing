"use client";

import React from "react";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import VisaSection from "@/components/VisaSection";
import StaffSection from "@/components/StaffSection";
import ContactSection from "@/components/ContactSection";
import AppointmentSection from "@/components/AppointmentSection";

export default function HomePage() {
  return (
    <div className="min-h-screen w-full bg-white text-slate-900 flex flex-col">
      <main className="flex-1 w-full">
        <div id="home" className="scroll-mt-24">
          <HeroSection />
        </div>

        <div id="about" className="scroll-mt-24">
          <AboutSection />
        </div>

        <div id="services" className="scroll-mt-24">
          <ServicesSection />
        </div>

        <div id="visas" className="scroll-mt-24">
          <VisaSection />
        </div>

        <div id="staff" className="scroll-mt-24">
          <StaffSection />
        </div>

        <div id="contact" className="scroll-mt-24">
          <ContactSection />
        </div>

        <div id="appointment" className="scroll-mt-24">
          <AppointmentSection />
        </div>
      </main>
    </div>
  );
}