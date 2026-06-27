import Reveal from "../ui/Reveal";
// Import icons if you are using Lucide or a similar package, or keep your existing SVG/icon elements

export default function MissionVision() {
  return (
    <section className="py-20 bg-primary-50/30 dark:bg-primary-950/10">
      <div className="container-page grid md:grid-cols-2 gap-8 max-w-5xl mx-auto px-4">
        
        {/* --- OUR MISSION CARD --- */}
        <Reveal delay={0.1}>
          <div className="group relative overflow-hidden rounded-3xl p-8 bg-gradient-to-br from-[#6b6da6] to-[#55578a] text-white border border-white/10 shadow-lg transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#55578a]/20">
            {/* Background Decorative Circle Accent */}
            <div className="absolute -bottom-10 -right-10 w-36 h-36 bg-white/5 rounded-full transition-transform duration-500 group-hover:scale-125" />
            
            {/* Icon Wrapper with a gentle background glow */}
            <div className="mb-6 inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/10 text-emerald-300 ring-4 ring-white/5 transition-transform duration-300 group-hover:scale-110">
              {/* Insert your Mission Icon SVG here */}
              <span className="text-xl">🎯</span>
            </div>
            
            <h3 className="text-2xl font-bold tracking-tight mb-3">Our Mission</h3>
            <p className="text-white/80 text-[1.02rem] leading-relaxed font-medium">
              Empowering educators and students through engaging, accessible, and AI-driven learning experiences.
            </p>
          </div>
        </Reveal>

        {/* --- OUR VISION CARD --- */}
        <Reveal delay={0.2}>
          <div className="group relative overflow-hidden rounded-3xl p-8 bg-gradient-to-br from-[#9c6a63] to-[#82544e] text-white border border-white/10 shadow-lg transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#82544e]/20">
            {/* Background Decorative Circle Accent */}
            <div className="absolute -bottom-10 -right-10 w-36 h-36 bg-white/5 rounded-full transition-transform duration-500 group-hover:scale-125" />
            
            {/* Icon Wrapper with a gentle background glow */}
            <div className="mb-6 inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/10 text-emerald-300 ring-4 ring-white/5 transition-transform duration-300 group-hover:scale-110">
              {/* Insert your Vision Icon SVG here */}
              <span className="text-xl">🔭</span>
            </div>
            
            <h3 className="text-2xl font-bold tracking-tight mb-3">Our Vision</h3>
            <p className="text-white/80 text-[1.02rem] leading-relaxed font-medium">
              To build a large-scale learning ecosystem where technology empowers educators rather than replaces them, enabling high-quality personalized education to become accessible, scalable, and truly impactful.
            </p>
          </div>
        </Reveal>

      </div>
    </section>
  );
}