"use client";

import { startTransition, useDeferredValue, useEffect, useEffectEvent, useState } from "react";
import type { PortfolioContent } from "@/lib/portfolio-content";
import { AboutSection } from "./about-section";
import { AmbientScene } from "./ambient-scene";
import { ContactSection } from "./contact-section";
import { ExperienceSection } from "./experience-section";
import { ExpertiseStackSection } from "./expertise-stack-section";
import { Footer } from "./footer";
import { HeroSection } from "./hero-section";
import { Navbar } from "./navbar";
import { ProjectsSection } from "./projects-section";

interface PortfolioPageProps {
  content: PortfolioContent;
}

export function PortfolioPage({ content }: PortfolioPageProps) {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const deferredActiveSection = useDeferredValue(activeSection);

  const handleScroll = useEffectEvent(() => {
    setScrolled(window.scrollY > 20);
  });

  const handleIntersect = useEffectEvent((entries: IntersectionObserverEntry[]) => {
    const visibleSections = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

    const nextSection = visibleSections[0]?.target.id;

    if (nextSection) {
      startTransition(() => {
        setActiveSection(nextSection);
      });
    }
  });

  const toggleTheme = useEffectEvent(() => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("light", !next);
      localStorage.setItem("theme", next ? "dark" : "light");
      return next;
    });
  });

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light") {
      setIsDark(false);
      document.documentElement.classList.add("light");
    }
  }, []);

  useEffect(() => {
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const sections = content.navigation
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => Boolean(element));

    const observer = new IntersectionObserver(handleIntersect, {
      threshold: [0.2, 0.4, 0.6],
      rootMargin: "-20% 0px -45% 0px",
    });

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, [content.navigation]);

  return (
    <div className="relative min-h-screen overflow-x-hidden text-white">
      <AmbientScene />
      <Navbar
        items={content.navigation}
        activeSection={deferredActiveSection}
        scrolled={scrolled}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <main>
        <HeroSection content={content} />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="section-divider" />
        </div>
        <AboutSection content={content} />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="section-divider" />
        </div>
        <ExpertiseStackSection content={content} />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="section-divider" />
        </div>
        <ProjectsSection content={content} />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="section-divider" />
        </div>
        <ExperienceSection content={content} />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="section-divider" />
        </div>
        <ContactSection content={content} />
      </main>

      <Footer content={content} />
    </div>
  );
}
