import type { PortfolioContent } from "@/lib/portfolio-content";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

interface AchievementsSectionProps {
  content: PortfolioContent;
}

export function AchievementsSection({ content }: AchievementsSectionProps) {
  return (
    <section id="achievements" className="px-4 py-20 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow="Highlights"
            title="Signals that reinforce the technical story: research, enterprise delivery, integrations, and deployable systems."
            description="Instead of inflated metrics, these highlights focus on credible signals that matter to recruiters, founders, and enterprise stakeholders."
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {content.achievements.map((achievement, index) => (
            <Reveal key={achievement.label} delay={index * 0.05}>
              <article className="surface-card rounded-[30px] p-6">
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500">{achievement.label}</p>
                <h3 className="mt-5 text-3xl font-semibold tracking-[-0.05em] text-white">
                  {achievement.value}
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-300">{achievement.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
