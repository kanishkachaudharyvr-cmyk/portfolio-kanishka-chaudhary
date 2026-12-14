import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useSpring } from "motion/react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PortfolioUIProvider, usePortfolioUI } from "@/context/PortfolioUIContext";
import { Preloader } from "@/components/portfolio/Preloader";
import { ElasticCursor } from "@/components/portfolio/ElasticCursor";
import { Keyboard3DScene } from "@/components/portfolio/Keyboard3DScene";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { AboutSection } from "@/components/portfolio/AboutSection";
import { ToolkitSection } from "@/components/portfolio/ToolkitSection";
import { ExperienceSection } from "@/components/portfolio/ExperienceSection";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";
import { BeyondCodeSection } from "@/components/portfolio/BeyondCodeSection";
import { AcademicsSection } from "@/components/portfolio/AcademicsSection";
import { ContactFooter } from "@/components/portfolio/ContactFooter";

gsap.registerPlugin(ScrollTrigger);

export const Route = createFileRoute("/")({
  component: PortfolioPage,
});

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-amber-500"
    />
  );
}

function PortfolioShell() {
  const { reduceMotion } = usePortfolioUI();

  useEffect(() => {
    if (reduceMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 1,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [reduceMotion]);

  return (
    <div
      id="portfolio-scroll-root"
      className="relative min-h-screen bg-background text-foreground starfield-bg"
    >
      {!reduceMotion && <Preloader />}
      <ElasticCursor />
      <Keyboard3DScene />
      <ScrollProgressBar />
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <ToolkitSection />
        <ExperienceSection />
        <ProjectsSection />
        <BeyondCodeSection />
        <AcademicsSection />
      </main>
      <ContactFooter />
    </div>
  );
}

function PortfolioPage() {
  return (
    <PortfolioUIProvider>
      <PortfolioShell />
    </PortfolioUIProvider>
  );
}
