import { Award, Building2, MapPin } from "lucide-react";
import type { PortfolioContent } from "@/lib/portfolio-content";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

interface ExperienceSectionProps {
  content: PortfolioContent;
}

export function ExperienceSection({ content }: ExperienceSectionProps) {
  return (
    <section id="experience" className="px-4 py-20 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="A journey across AI systems, analytics platforms, conversational products, and startup execution."
            description="The experience timeline is written to show technical depth and business-facing delivery together: architecture, implementation, integrations, and production outcomes."
          />
        </Reveal>

        <div className="relative space-y-6 before:absolute before:left-5 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-[#89a7ff] before:via-white/15 before:to-[#72efcf] sm:before:left-7">
          {content.experience.map((item, index) => (
            <Reveal key={`${item.company}-${item.role}`} delay={index * 0.05} className="relative pl-12 sm:pl-16">
              <div className="absolute left-0 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#0d1324] text-[#72efcf] shadow-[0_0_0_8px_rgba(7,11,20,1),0_0_12px_rgba(137,167,255,0.3)] sm:left-2">
                <Building2 className="h-4 w-4" />
              </div>

              <article className="surface-card-strong rounded-[30px] p-6 sm:p-8">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] font-mono uppercase tracking-[0.24em] text-slate-400">
                      {item.duration}
                    </div>
                    <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-white">
                      {item.role}
                    </h3>
                    <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-400">
                      <span className="inline-flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-slate-500" />
                        {item.company}
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-slate-500" />
                        {item.location}
                      </span>
                    </div>
                  </div>
                  <p className="max-w-xl text-base leading-7 text-slate-300">{item.summary}</p>
                </div>

                <div className="mt-6 grid gap-3">
                  {item.highlights.map((highlight) => (
                    <div
                      key={highlight}
                      className="rounded-[22px] border border-white/10 bg-white/[0.03] px-4 py-3 text-sm leading-7 text-slate-200"
                    >
                      {highlight}
                    </div>
                  ))}
                </div>

                {/* IEEE callout for Dezinee.ai */}
                {item.company.includes("Dezinee") && (
                  <div className="mt-5 flex items-center gap-3 rounded-2xl border border-[#f8c37a]/20 bg-[#f8c37a]/8 p-4">
                    <Award className="h-5 w-5 shrink-0 text-[#f8c37a]" />
                    <div>
                      <p className="text-sm font-medium text-white">IEEE SITIS 2019</p>
                      <p className="text-xs text-slate-400">
                        Research paper accepted — Digital Advertising Fraud Detection System, Italy
                      </p>
                    </div>
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
