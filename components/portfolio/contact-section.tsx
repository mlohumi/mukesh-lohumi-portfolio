import Image from "next/image";
import { Download, Github, Linkedin, Mail, Phone } from "lucide-react";
import type { PortfolioContent } from "@/lib/portfolio-content";
import { Reveal } from "./reveal";

interface ContactSectionProps {
  content: PortfolioContent;
}

export function ContactSection({ content }: ContactSectionProps) {
  const { cta, contact, identity } = content;

  return (
    <section id="contact" className="px-4 py-20 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="surface-card-strong rounded-[36px] p-6 sm:p-8 lg:p-10">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] lg:items-end">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full pill px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.3em] text-slate-300/85">
                Contact / Opportunities
              </div>
              <div className="space-y-4">
                <h2 className="max-w-4xl text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl lg:text-5xl">
                  {cta.title}
                </h2>
                <p className="max-w-3xl text-base leading-7 text-slate-300 sm:text-lg">
                  {cta.description}
                </p>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{cta.availability}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2 rounded-full button-primary px-5 py-3 text-sm font-medium"
                >
                  <Mail className="h-4 w-4" />
                  Email Me
                </a>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full button-secondary px-5 py-3 text-sm font-medium text-white"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full button-secondary px-5 py-3 text-sm font-medium text-white"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={contact.resumeHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full button-secondary px-5 py-3 text-sm font-medium text-white"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              </div>
            </div>

            <div className="grid gap-4">
              {/* Profile photo + availability */}
              <div className="flex flex-col items-center gap-4 rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
                <div className="profile-photo relative h-24 w-24 overflow-hidden rounded-full border-2 border-white/20">
                  <Image
                    src={identity.profileImage}
                    alt={identity.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="text-center">
                  <p className="text-lg font-medium text-white">{identity.name}</p>
                  <p className="mt-1 text-sm text-slate-400">{identity.titles[0]}</p>
                </div>
                <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs text-emerald-200">
                  Available for opportunities
                </div>
              </div>

              {/* Primary contact */}
              <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5">
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Primary contact</p>
                <a
                  href={`mailto:${contact.email}`}
                  className="mt-3 inline-flex items-center gap-3 text-lg font-medium text-white hover:text-[#72efcf]"
                >
                  <Mail className="h-5 w-5 text-[#72efcf]" />
                  {contact.email}
                </a>
              </div>

              {contact.showPhone ? (
                <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5">
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Phone</p>
                  <a
                    href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                    className="mt-3 inline-flex items-center gap-3 text-lg font-medium text-white hover:text-[#72efcf]"
                  >
                    <Phone className="h-5 w-5 text-[#72efcf]" />
                    {contact.phone}
                  </a>
                </div>
              ) : null}

              {/* Best fit */}
              <div className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(90,228,199,0.08),rgba(255,255,255,0.02))] p-5">
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Best fit</p>
                <p className="mt-3 text-sm leading-7 text-slate-200">
                  Enterprise AI platforms, LLM products, workflow automation, chatbot ecosystems, backend-heavy SaaS products, and architecture-led engineering roles.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
