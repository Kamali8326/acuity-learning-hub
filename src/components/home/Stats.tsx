import Reveal from "../ui/Reveal";
import { useCountUp } from "../../hooks/useCountUp";
import { STATS } from "../../data/content";

function StatCard({ value, suffix, label }: { value: number; suffix?: string; label: string }) {
  const { ref, value: animated } = useCountUp(value);
  return (
    <div ref={ref} className="flex flex-col items-center text-center gap-1.5 px-4">
      <span className="font-display text-4xl sm:text-5xl font-semibold text-paper">
        {animated.toLocaleString()}
        <span className="text-accent-400">{suffix}</span>
      </span>
      <span className="font-mono text-xs sm:text-sm uppercase tracking-wider text-paper/60">{label}</span>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="py-20 sm:py-24 bg-gradient-to-br from-primary-600 via-primary-500 to-secondary-500 relative overflow-hidden">
      <div className="absolute inset-0 -z-0 opacity-20" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-paper/30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full border border-paper/30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[240px] rounded-full border border-paper/30" />
      </div>

      <div className="container-page relative grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-4">
        {STATS.map((stat, i) => (
          <Reveal key={stat.id} delay={i * 0.08}>
            <StatCard value={stat.value} suffix={stat.suffix} label={stat.label} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
