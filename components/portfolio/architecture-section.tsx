import { ArrowRight, Boxes, Cloud, PlugZap, Rocket } from "lucide-react";
import type { PortfolioContent } from "@/lib/portfolio-content";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const steps = [
  { label: "Problem", icon: Boxes },
  { label: "System Design", icon: ArrowRight },
  { label: "Integrations", icon: PlugZap },
  { label: "Deployment", icon: Cloud },
  { label: "Outcome", icon: Rocket },
];

interface ArchitectureSectionProps {
  content: PortfolioContent;
}

export function ArchitectureSection({ content }: ArchitectureSectionProps) {
  return (
    <section id="architecture" className="px-4 py-20 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow="Architecture / How I Think"
            title="I approach systems by connecting the business problem, the architecture, the integrations, and the deployment path."
            description="This section is intentionally different from a standard portfolio. It shows how I reason about production systems before implementation details are even discussed."
          />
        </Reveal>

        <Reveal className="surface-card-strong rounded-[32px] p-6 sm:p-8">
          <div className="grid gap-4 md:grid-cols-5">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.label}
                  className="rounded-[24px] border border-white/10 bg-white/[0.03] px-4 py-5 text-center"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.05] text-[#89a7ff]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-sm font-medium uppercase tracking-[0.24em] text-slate-300">
                    {step.label}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-3">
          {content.architectureFlows.map((flow, index) => (
            <Reveal key={flow.title} delay={index * 0.05} className="surface-card rounded-[30px] p-6 sm:p-7">
              <div className="space-y-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Scenario</p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-white">
                    {flow.title}
                  </h3>
                </div>

                <div className="grid gap-3">
                  <div className="rounded-[22px] border border-white/10 bg-white/[0.03] p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Problem</p>
                    <p className="mt-3 text-sm leading-7 text-slate-200">{flow.problem}</p>
                  </div>
                  <div className="rounded-[22px] border border-white/10 bg-white/[0.03] p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-500">System design</p>
                    <p className="mt-3 text-sm leading-7 text-slate-200">{flow.systemDesign}</p>
                  </div>
                  <div className="rounded-[22px] border border-white/10 bg-white/[0.03] p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Integrations</p>
                    <p className="mt-3 text-sm leading-7 text-slate-200">{flow.integrations}</p>
                  </div>
                  <div className="rounded-[22px] border border-white/10 bg-white/[0.03] p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Deployment</p>
                    <p className="mt-3 text-sm leading-7 text-slate-200">{flow.deployment}</p>
                  </div>
                  <div className="rounded-[22px] border border-[#72efcf]/16 bg-[#72efcf]/8 p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-[#b4f7e9]">Outcome</p>
                    <p className="mt-3 text-sm leading-7 text-slate-100">{flow.outcome}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
