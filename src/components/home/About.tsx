import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
// 1. Import your new team image from the assets folder
import teamImg from "../../assets/team.jpg"; 
import { ABOUT } from "../../data/content";

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-28">
      <div className="container-page grid lg:grid-cols-2 gap-14 items-center">
        <Reveal>
          <div className="rounded-3xl overflow-hidden border border-primary-200/60 dark:border-primary-700/40 aspect-square">
            {/* 2. Replace ImagePlaceholder with a standard img tag */}
            <img 
              src={teamImg} 
              alt="Acuity Learning Hub team working with students" 
              className="w-full h-full object-cover"
            />
          </div>
        </Reveal>

        <div className="flex flex-col gap-6">
          <SectionHeading eyebrow={ABOUT.eyebrow} heading={ABOUT.heading} />
          <div className="flex flex-col gap-4">
            {ABOUT.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.1 + i * 0.08}>
                <p className="text-base sm:text-[1.05rem] leading-relaxed body-ink">{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}