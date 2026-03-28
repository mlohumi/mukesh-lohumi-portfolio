import type { PortfolioContent } from "@/lib/portfolio-content";

interface FooterProps {
  content: PortfolioContent;
}

export function Footer({ content }: FooterProps) {
  return (
    <footer className="px-4 pb-10 pt-8 sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 border-t border-white/8 pt-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
        <div>
          <span className="font-medium text-slate-200">{content.identity.name}</span>
          <span className="ml-2">{content.identity.titles.slice(0, 3).join(" · ")}</span>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <a href={content.contact.linkedin} target="_blank" rel="noreferrer" className="hover:text-white">
            LinkedIn
          </a>
          <a href={content.contact.github} target="_blank" rel="noreferrer" className="hover:text-white">
            GitHub
          </a>
          <a href={`mailto:${content.contact.email}`} className="hover:text-white">
            Email
          </a>
          <span>© 2026</span>
        </div>
      </div>
    </footer>
  );
}
