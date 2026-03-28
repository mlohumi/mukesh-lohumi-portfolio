"use client";

import {
  Blocks,
  BrainCircuit,
  Cloud,
  Database,
  MessageSquareCode,
  Server,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import type { PortfolioContent } from "@/lib/portfolio-content";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const iconMap: Record<string, LucideIcon> = {
  blocks: Blocks,
  brain: BrainCircuit,
  cloud: Cloud,
  database: Database,
  "message-square-code": MessageSquareCode,
  server: Server,
  sparkles: Sparkles,
};

interface ExpertiseStackSectionProps {
  content: PortfolioContent;
}

export function ExpertiseStackSection({ content }: ExpertiseStackSectionProps) {
  return (
    <section id="expertise" className="px-4 py-20 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow="Core Expertise"
            title="Built around enterprise AI delivery, architecture thinking, and product execution."
            description="The skill map is structured to show how I operate: from LLM systems and conversational workflows to backend delivery, cloud infrastructure, and enterprise integrations."
          />
        </Reveal>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <Reveal className="surface-card-strong rounded-[32px] p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Core expertise</p>
                <h3 className="mt-2 text-2xl font-medium text-white">
                  How I create leverage across product and engineering
                </h3>
              </div>
            </div>

            <div className="grid gap-4">
              {content.expertiseGroups.map((group) => {
                const Icon = iconMap[group.icon] ?? Sparkles;

                return (
                  <motion.div
                    key={group.title}
                    whileHover={{ y: -4, scale: 1.01 }}
                    className="shimmer-hover rounded-[26px] border border-white/10 bg-white/[0.03] p-5"
                  >
                    <div className="flex items-center gap-3">
                      <div className="rounded-2xl bg-white/[0.05] p-3 text-[#72efcf]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h4 className="text-lg font-medium text-white">{group.title}</h4>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2.5">
                      {group.items.map((item) => (
                        <span key={item} className="rounded-full pill px-3 py-2 text-sm text-slate-200">
                          {item}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="grid gap-4 md:grid-cols-2">
            {content.techStackGroups.map((group) => {
              const Icon = iconMap[group.icon] ?? Sparkles;

              return (
                <motion.div
                  key={group.title}
                  whileHover={{ y: -4, scale: 1.01 }}
                  className="shimmer-hover surface-card rounded-[28px] p-5 sm:p-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl bg-white/[0.05] p-3 text-[#89a7ff]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{group.title}</p>
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                        Technical stack
                      </p>
                    </div>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {group.items.map((item) => (
                      <span key={item} className="rounded-full border border-white/10 px-3 py-2 text-sm text-slate-300">
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
