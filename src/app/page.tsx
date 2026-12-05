import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import VisaSection from "@/components/VisaSection";
import StaffSection from "@/components/StaffSection";
import ContactSection from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <section id="home" className="scroll-mt-20">
        <HeroSection />
      </section>
      <section id="about" className="scroll-mt-20">
        <AboutSection />
      </section>
      <section id="services" className="scroll-mt-20">
        <ServicesSection />
      </section>
      <section id="visas" className="scroll-mt-20">
        <VisaSection />
      </section>
      <section id="staff" className="scroll-mt-20">
        <StaffSection />
      </section>
      <section id="contact" className="scroll-mt-20">
        <ContactSection />
      </section>
      <div id="appointment" className="scroll-mt-20" />
    </>
  );
}