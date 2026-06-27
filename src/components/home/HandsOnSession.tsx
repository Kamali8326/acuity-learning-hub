import { Check } from "lucide-react";
import Reveal from "../ui/Reveal";
import { ButtonLink } from "../ui/Button";
import { HANDS_ON_SESSION } from "../../data/content";

export default function HandsOnSession() {
  return (
    <section id="programs" className="py-24 sm:py-28 scroll-mt-20">
      <div className="container-page grid lg:grid-cols-2 gap-14 items-center">
        <Reveal>
          <div className="flex flex-col gap-6 order-2 lg:order-1">
            <span className="eyebrow w-fit bg-accent-50 dark:bg-accent-900/30 text-accent-700 dark:text-accent-300 rounded-full px-3 py-1">
              {HANDS_ON_SESSION.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight heading-ink leading-[1.1]">
              {HANDS_ON_SESSION.title}
            </h2>
            <p className="text-base sm:text-lg body-ink leading-relaxed">
              {HANDS_ON_SESSION.description}
            </p>
            <span className="font-mono text-xs uppercase tracking-wider text-secondary-600 dark:text-secondary-300">
              {HANDS_ON_SESSION.theme}
            </span>

            <ul className="grid sm:grid-cols-2 gap-3 pt-2">
              {HANDS_ON_SESSION.outcomes.map((o) => (
                <li key={o} className="flex items-center gap-2 text-sm body-ink">
                  <span className="w-6 h-6 rounded-full bg-accent-500/15 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 text-accent-600 dark:text-accent-400" />
                  </span>
                  {o}
                </li> // 💻 FIXED: Changed from </td> to </li> here!
              ))}
            </ul>

            <ButtonLink href="/#contact" variant="secondary" className="w-fit mt-2">
              Bring This to Your School
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="order-1 lg:order-2 rounded-3xl overflow-hidden border border-primary-200/60 dark:border-primary-700/40 relative aspect-square w-full bg-primary-50 dark:bg-primary-900/10 group">
            <img
              src="/images/hands-on-session.jpg" 
              alt={HANDS_ON_SESSION.title}
              className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              loading="lazy"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}