import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { ButtonLink } from "../ui/Button";
import FocusMark from "../ui/FocusMark";
import { HERO } from "../../data/content";

const floatingCards = [
  { label: "Students Impacted", value: "1,200+", position: "top-[8%] -left-2 sm:left-2" },
  { label: "Schools Collaborated", value: "18+", position: "bottom-[14%] -right-2 sm:right-0" },
  { label: "Workshops Run", value: "40+", position: "top-[46%] -right-4 sm:right-[-2.5rem]" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32">
      {/* Gradient mesh background */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-primary-300/30 blur-[110px]" />
        <div className="absolute bottom-[-15%] right-[-5%] w-[55%] h-[55%] rounded-full bg-accent-200/40 blur-[120px]" />
        <div className="absolute top-[30%] right-[15%] w-[30%] h-[30%] rounded-full bg-secondary-200/30 blur-[100px]" />
      </div>

      <div className="container-page grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
        <div className="flex flex-col gap-7 max-w-xl">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow flex items-center gap-2 w-fit bg-primary-50 dark:bg-primary-900/40 border border-primary-200/70 dark:border-primary-700/40 rounded-full px-4 py-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-accent-600" />
            {HERO.eyebrow}
          </motion.span>

          <motion.h1
            initial={{ filter: "blur(14px)", opacity: 0, y: 16 }}
            animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="text-[2.5rem] leading-[1.08] sm:text-5xl sm:leading-[1.08] lg:text-[3.4rem] lg:leading-[1.06] font-semibold tracking-tight heading-ink"
          >
            {HERO.heading}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="text-base sm:text-lg body-ink leading-relaxed"
          >
            {HERO.subheading}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex flex-wrap items-center gap-4 pt-1"
          >
            <ButtonLink href={HERO.ctaPrimary.to} variant="primary" icon={<ArrowRight className="w-4 h-4" />}>
              {HERO.ctaPrimary.label}
            </ButtonLink>
            <ButtonLink href={HERO.ctaSecondary.to} variant="ghost">
              {HERO.ctaSecondary.label}
            </ButtonLink>
          </motion.div>
        </div>

        {/* Animated focus-ring illustration with floating stat cards */}
        <div className="relative h-[320px] sm:h-[420px] lg:h-[480px] flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <FocusMark size={220} animated className="sm:w-[260px] sm:h-[260px] lg:w-[300px] lg:h-[300px] drop-shadow-[0_30px_60px_rgba(103,104,152,0.35)]" />
            <motion.div
              className="absolute inset-0 rounded-full border border-primary-300/40"
              animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
            />
          </motion.div>

          {floatingCards.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 + i * 0.15 }}
              className={`absolute ${card.position} glass-card rounded-2xl px-4 py-3 hidden sm:flex flex-col gap-0.5 min-w-[140px]`}
            >
              <motion.span
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
                className="font-display text-xl font-semibold text-primary-700 dark:text-paper"
              >
                {card.value}
              </motion.span>
              <span className="text-xs text-ink-soft/60 dark:text-paper/50">{card.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
