import { Quote } from "lucide-react";
import Reveal from "../ui/Reveal";
import { FOUNDER } from "../../data/content";

export default function FoundersVision() {
  return (
    <section className="py-20 sm:py-24 bg-primary-950 text-paper">
      <div className="container-page">
        <Reveal>
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
            <Quote className="w-10 h-10 text-accent-400" strokeWidth={1.3} />
            <p className="font-display text-2xl sm:text-3xl lg:text-[2rem] leading-[1.4] font-medium text-paper">
              {FOUNDER.visionQuote}
            </p>
            <span className="eyebrow text-accent-300/90">— {FOUNDER.name}, Founder's Vision</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
