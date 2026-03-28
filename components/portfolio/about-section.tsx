"use client";

import Image from "next/image";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";
import type { PortfolioContent } from "@/lib/portfolio-content";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

interface AboutSectionProps {
  content: PortfolioContent;
}

export function AboutSection({ content }: AboutSectionProps) {
  const { about, identity } = content;

  return (
    <section id="about" className="px-4 py-20 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow="About"
            title={about.title}
          />
        </Reveal>

        {/* Photo + Bio row */}
        <div className="grid gap-10 lg:grid-cols-[0.4fr_0.6fr] lg:items-start">
          <Reveal className="flex justify-center lg:justify-start">
            {/* Polaroid-style tilted photo */}
            <div className="relative w-56 sm:w-64 lg:w-72" style={{ transform: "rotate(-3deg)" }}>
              <div className="surface-card-strong rounded-2xl p-3 pb-7 shadow-xl">
                <div className="profile-photo relative aspect-[3/4] overflow-hidden rounded-xl">
                  <Image
                    src={identity.profileImage}
                    alt={identity.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="mt-3 text-center font-mono text-sm text-slate-400">
                  {identity.name}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="space-y-6">
            <p className="max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              {about.description}
            </p>

            {/* Education card */}
            <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-slate-400">
                <GraduationCap className="h-4 w-4 text-[#72efcf]" />
                Education
              </div>
              <h3 className="mt-3 text-lg font-medium text-white">{identity.education.institution}</h3>
              <p className="mt-1 text-sm text-slate-300">{identity.education.degree}</p>
              <p className="mt-1 text-sm text-slate-400">{identity.education.duration}</p>
            </div>
          </Reveal>
        </div>

        {/* Focus cards */}
        <Reveal delay={0.05} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {about.cards.map((card, index) => (
            <motion.div
              key={card.title}
              whileHover={{ y: -6, scale: 1.01 }}
              className="shimmer-hover surface-card rounded-[28px] p-6"
              style={{
                backgroundImage:
                  index % 3 === 0
                    ? "linear-gradient(180deg, rgba(137, 167, 255, 0.08), rgba(255,255,255,0.02))"
                    : index % 3 === 1
                    ? "linear-gradient(180deg, rgba(90, 228, 199, 0.08), rgba(255,255,255,0.02))"
                    : "linear-gradient(180deg, rgba(248, 195, 122, 0.08), rgba(255,255,255,0.02))",
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-xl font-medium text-white">{card.title}</h3>
                <ArrowUpRight className="h-5 w-5 text-slate-500" />
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-300">{card.description}</p>
            </motion.div>
          ))}
        </Reveal>

        {/* Exploration areas */}
        <Reveal delay={0.1}>
          <div className="mt-2">
            <p className="text-sm font-medium uppercase tracking-[0.28em] text-slate-400">
              What I&apos;m building and exploring
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {about.exploration.map((item) => (
                <span key={item} className="rounded-full pill px-3 py-2 text-sm text-slate-200">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
