import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={cn("space-y-4", align === "center" && "mx-auto max-w-3xl text-center")}>
      <div className="inline-flex items-center rounded-full pill px-3 py-1 text-[11px] font-mono uppercase tracking-[0.28em] text-slate-300/85">
        {eyebrow}
      </div>
      <div className="space-y-3">
        <h2 className="max-w-4xl text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl md:text-5xl">
          {title}
        </h2>
        {description ? (
          <p className="max-w-3xl text-base leading-7 text-slate-300 sm:text-lg">{description}</p>
        ) : null}
      </div>
    </div>
  );
}
