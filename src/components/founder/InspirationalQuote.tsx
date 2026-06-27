import Reveal from "../ui/Reveal";
import FocusMark from "../ui/FocusMark";

export default function InspirationalQuote() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-page">
        <Reveal>
          <div className="max-w-2xl mx-auto rounded-3xl bg-gradient-to-br from-accent-50 dark:from-accent-900/30 via-paper dark:via-primary-900/40 to-primary-50 dark:to-primary-800/30 border border-primary-200/60 dark:border-primary-700/40 p-10 sm:p-14 text-center flex flex-col items-center gap-6">
            <FocusMark size={44} />
            <p className="font-display text-xl sm:text-2xl leading-relaxed font-medium heading-ink">
              "Accuracy isn't the absence of mistakes — it's the discipline of getting closer to the truth,
              one iteration at a time."
            </p>
            <span className="eyebrow text-secondary-600 dark:text-secondary-300">Acuity Learning Hub</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
