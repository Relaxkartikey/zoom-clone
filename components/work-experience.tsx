import { Briefcase } from "lucide-react";
import { workExperience } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function WorkExperience() {
  return (
    <section id="experience" className="px-4 py-24">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <SectionHeading eyebrow="where I've worked" title="Experience" />
        </Reveal>

        <div className="mt-12 space-y-8 border-l-2 border-ink/15 pl-6 sm:pl-8">
          {workExperience.map((job, i) => (
            <Reveal key={`${job.company}-${job.role}`} delay={i * 80} className="relative">
              <span className="absolute -left-[31px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-ink bg-accent-yellow sm:-left-[39px]">
                <Briefcase className="h-2.5 w-2.5" />
              </span>

              <p className="font-display text-lg uppercase tracking-tight text-ink sm:text-xl">
                {job.role}
              </p>
              <p className="font-sans text-sm font-semibold text-ink/70">{job.company}</p>
              <p className="font-hand text-lg text-ink/50">{job.dates}</p>

              <ul className="mt-3 space-y-1.5">
                {job.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2 font-sans text-sm text-ink/70">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink/40" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
