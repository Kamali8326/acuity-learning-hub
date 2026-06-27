import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { FOUNDER } from "../../data/content";

export default function AboutFounder() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-page flex flex-col gap-10">
        <SectionHeading eyebrow="About the Founder" heading="Building at the intersection of engineering and education" />

        <Reveal>
          <p className="text-base sm:text-lg leading-relaxed body-ink max-w-3xl">{FOUNDER.about}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-ink-soft/45 dark:text-paper/35">Core Skills</span>
            <div className="flex flex-wrap gap-2.5">
              {FOUNDER.skills.map((skill) => (
                <span key={skill}
                  className="text-sm font-medium px-4 py-2 rounded-full bg-primary-500/10 dark:bg-primary-500/20 text-primary-700 dark:text-primary-200 border border-primary-200/70 dark:border-primary-600/40">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
