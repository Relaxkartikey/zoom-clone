import { TrendingUp } from "lucide-react";
import { caseStudies } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const rotations = ["-1.5deg", "1.5deg", "-1deg", "1deg"];

export function CaseStudies() {
  return (
    <section className="px-4 py-24">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionHeading eyebrow="results" title="Case Studies" />
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {caseStudies.map((study, i) => (
            <Reveal key={study.client} delay={i * 90}>
              <div
                className="h-full rounded-2xl border-2 border-ink bg-white p-6 shadow-card transition-transform hover:-translate-y-1"
                style={{ transform: `rotate(${rotations[i % rotations.length]})` }}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-lg uppercase tracking-tight text-ink">
                    {study.client}
                  </p>
                  <span className="rounded-full border border-ink/20 bg-paper px-2.5 py-1 font-sans text-[11px] font-semibold uppercase tracking-wide text-ink/60">
                    {study.platform}
                  </span>
                </div>
                <p className="mt-2 font-sans text-sm text-ink/70">{study.description}</p>
                <p className="mt-4 flex items-center gap-1.5 font-hand text-2xl text-accent-green">
                  <TrendingUp className="h-5 w-5" />
                  {study.metric}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
