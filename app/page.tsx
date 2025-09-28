"use client";

import LayoutWrapper from "@/components/LayoutWrapper";
import HeroSection from "@/components/hero/HeroSection";
import AboutSection from "@/components/about/AboutSection";
import ProjectsSection from "@/components/projects/ProjectsSection";
import ContactSection from "@/components/contact/ContactSection";
import ScrollToTop from "@/components/ScrollToTop";
import LiquidGlassNavbar from "@/components/LiquidGlassNavbar";

export default function Home() {
  return (
    <LayoutWrapper>
      <main className="min-h-screen">
        <LiquidGlassNavbar />
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ContactSection />
        <ScrollToTop />
      </main>
    </LayoutWrapper>
  );
}
