import { motion } from "framer-motion";
import { FOUNDER } from "../../data/content";
import founderImage from "../../assets/founder.jpg";

export default function FounderHero() {
  return (
    <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 overflow-hidden">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute top-[-15%] right-[-10%] w-[55%] h-[55%] rounded-full bg-primary-300/30 dark:bg-primary-700/20 blur-[110px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[45%] h-[45%] rounded-full bg-secondary-200/30 dark:bg-secondary-800/20 blur-[100px]" />
      </div>

      <div className="container-page grid lg:grid-cols-[0.85fr_1.15fr] gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-[2rem] overflow-hidden border border-primary-200/60 dark:border-primary-700/40"
        >
          <img src={founderImage} alt={FOUNDER.name} className="w-full h-full object-cover"/>
        </motion.div>

        <div className="flex flex-col gap-4">
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="eyebrow w-fit bg-primary-50 dark:bg-primary-900/40 border border-primary-200/70 dark:border-primary-700/40 rounded-full px-4 py-1.5">
            Founder
          </motion.span>
          <motion.h1 initial={{ filter: "blur(10px)", opacity: 0 }} animate={{ filter: "blur(0px)", opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="text-4xl sm:text-5xl lg:text-[3.2rem] font-semibold tracking-tight heading-ink leading-[1.08]">
            {FOUNDER.name}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="text-lg text-secondary-600 dark:text-secondary-300 font-medium">
            {FOUNDER.role}
          </motion.p>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="text-base sm:text-lg body-ink leading-relaxed max-w-xl">
            {FOUNDER.passion}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
