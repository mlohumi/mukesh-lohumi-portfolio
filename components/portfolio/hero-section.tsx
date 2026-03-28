"use client";

import Image from "next/image";
import {
  ArrowRight,
  Cpu,
  Download,
  Github,
  Linkedin,
  Mail,
  Orbit,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import type { PortfolioContent } from "@/lib/portfolio-content";
import { Reveal } from "./reveal";

interface HeroSectionProps {
  content: PortfolioContent;
}

export function HeroSection({ content }: HeroSectionProps) {
  const { hero, identity, contact } = content;

  return (
    <section
      id="home"
      className="noise-grid relative overflow-hidden px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-10 lg:pt-36"
    >
      <div className="hero-orb left-[-8rem] top-16 h-72 w-72 bg-[#6d81ff]" />
      <div className="hero-orb right-[-5rem] top-24 h-64 w-64 bg-[#5ae4c7]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        {/* Left — Text */}
        <Reveal className="space-y-7">
          <div className="space-y-5">
            <div className="inline-flex items-center rounded-full pill px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.3em] text-slate-300/85">
              {hero.eyebrow}
            </div>
            <h1 className="text-5xl font-bold tracking-[-0.06em] text-white sm:text-6xl lg:text-7xl xl:text-8xl">
              <span className="text-gradient">{identity.name}</span>
            </h1>
            <p className="text-lg font-medium text-slate-200 sm:text-xl">
              AI Engineer &amp; Solution Architect
            </p>
            <p className="max-w-xl text-base leading-7 text-slate-400 sm:text-lg">
              {hero.subheadline}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full button-primary px-5 py-3 text-sm font-medium"
            >
              View Projects
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={contact.resumeHref}
              className="inline-flex items-center gap-2 rounded-full button-secondary px-5 py-3 text-sm font-medium text-white"
              target="_blank"
              rel="noreferrer"
            >
              <Download className="h-4 w-4" />
              Resume
            </a>
          </div>

          {/* Social links */}
          <div className="flex gap-3">
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-200 hover:border-[#89a7ff]/40 hover:bg-[#89a7ff]/10 hover:text-white"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-200 hover:border-[#89a7ff]/40 hover:bg-[#89a7ff]/10 hover:text-white"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-200 hover:border-[#89a7ff]/40 hover:bg-[#89a7ff]/10 hover:text-white"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
          </div>
        </Reveal>

        {/* Right — Profile Photo with Glow + Floating Badges */}
        <Reveal delay={0.1} className="relative flex items-center justify-center py-8 sm:py-12">
          {/* Outer wrapper for badges — larger than photo so badges sit outside */}
          <div className="relative">
            {/* Glow ring behind photo */}
            <div className="glow-ring absolute inset-0 m-auto h-52 w-52 rounded-full bg-gradient-to-br from-[#89a7ff] via-[#5ae4c7] to-[#f8c37a] opacity-50 blur-2xl sm:h-68 sm:w-68 lg:h-84 lg:w-84" />

            {/* Photo circle */}
            <div className="profile-photo relative mx-auto h-48 w-48 overflow-hidden rounded-full border-2 border-white/20 shadow-2xl sm:h-64 sm:w-64 lg:h-80 lg:w-80">
              <Image
                src={identity.profileImage}
                alt={identity.name}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Floating badge — Agentic AI (top-left, outside circle) */}
            <motion.div
              animate={{ y: [0, -10, 0], x: [0, 4, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="clay-badge absolute -left-12 -top-2 z-10 rounded-2xl px-3 py-2.5 sm:-left-20 sm:-top-4 sm:px-4 sm:py-3"
            >
              <div className="flex items-center gap-2.5">
                <div className="rounded-xl bg-[#89a7ff]/14 p-1.5 text-[#b8c7ff] sm:p-2">
                  <Orbit className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-slate-400 sm:text-[11px]">Agentic</p>
                  <p className="text-xs font-medium text-white sm:text-sm">AI Systems</p>
                </div>
              </div>
            </motion.div>

            {/* Floating badge — RAG (right, outside circle) */}
            <motion.div
              animate={{ y: [0, 12, 0], x: [0, -6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="clay-badge absolute -right-14 top-1/3 z-10 rounded-2xl px-3 py-2.5 sm:-right-24 sm:px-4 sm:py-3"
            >
              <div className="flex items-center gap-2.5">
                <div className="rounded-xl bg-[#72efcf]/12 p-1.5 text-[#72efcf] sm:p-2">
                  <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-slate-400 sm:text-[11px]">Retrieval</p>
                  <p className="text-xs font-medium text-white sm:text-sm">RAG Pipelines</p>
                </div>
              </div>
            </motion.div>

            {/* Floating badge — Cloud-Native (bottom-left, outside circle) */}
            <motion.div
              animate={{ y: [0, -8, 0], rotate: [0, 3, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="clay-badge absolute -bottom-6 -left-8 z-10 rounded-2xl px-3 py-2.5 sm:-bottom-8 sm:-left-16 sm:px-4 sm:py-3"
            >
              <div className="flex items-center gap-2.5">
                <div className="rounded-xl bg-[#f8c37a]/12 p-1.5 text-[#f8c37a] sm:p-2">
                  <Cpu className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-slate-400 sm:text-[11px]">Delivery</p>
                  <p className="text-xs font-medium text-white sm:text-sm">Cloud-Native</p>
                </div>
              </div>
            </motion.div>
          </div>
        </Reveal>
      </div>

      {/* Stats bar */}
      <Reveal delay={0.15} className="relative mx-auto mt-14 max-w-7xl">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-6">
          {hero.stats.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-3 rounded-full pill px-5 py-3"
            >
              <span className="text-base font-semibold text-white sm:text-lg">{stat.label}</span>
              <span className="text-sm text-slate-400">{stat.detail}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
