import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Layers,
  Award,
  Users,
  ShieldCheck,
  type LucideIcon,
  ArrowRight
} from "lucide-react";
import SectionHeading from "../ui/SectionHeading";

// Combined and condensed core pillars for a grounded presentation
const CORE_PILLARS = [
  {
    id: "personalized-ai",
    icon: Sparkles,
    title: "Adaptive & Personalized Learning",
    description: "Lessons and pacing shaped continuously by intelligent tools that meet each student exactly where they are, catering directly to individual thinking styles.",
    metricLabel: "Student-Centered Adaptability"
  },
  {
    id: "practical-skills",
    icon: Layers,
    title: "Hands-On, Future-Ready Workflows",
    description: "Moving past theoretical notes. Students build interactive projects using real-world tools, developing deep critical thinking and practical digital literacy.",
    metricLabel: "Project-Based Outcomes"
  },
  {
    id: "confidence-growth",
    icon: Award,
    title: "Confidence & Creative Innovation",
    description: "Creating an experimental space where students can build, fail safely, and present complex ideas—concluding every workshop with measurable confidence.",
    metricLabel: "Measurable Impact Rate"
  },
  {
    id: "collaborative-ecosystems",
    icon: Users,
    title: "Collaborative Learning Ecosystems",
    description: "We bridge the gap between isolated classrooms and professional teams, fostering environments where students learn to communicate, mentor, and build together.",
    metricLabel: "Peer Collaboration Index"
  },
  {
    id: "ethical-stewardship",
    icon: ShieldCheck,
    title: "Ethical AI Stewardship",
    description: "We guide students to question, evaluate, and use information responsibly, ensuring the next generation understands both the power and the guardrails of modern technology.",
    metricLabel: "Digital Citizenship Growth"
  }
];

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Array<{ x: number; y: number; radius: number; vx: number; vy: number; alpha: number }> = [];

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      const count = Math.min(25, Math.floor((canvas.width * canvas.height) / 25000));
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 2.5 + 1.5,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          alpha: Math.random() * 0.3 + 0.1,
        });
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(99, 102, 241, ${p.alpha})`;
        ctx.fill();
      });
      animationFrameId = requestAnimationFrame(render);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    render();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-60 dark:opacity-40" />;
}

export default function WhyChooseUs() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative py-24 sm:py-32 bg-slate-50 dark:bg-slate-950 overflow-hidden">
      <ParticleCanvas />

      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-indigo-500/5 dark:bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none z-0" />
      
      <div className="container-page relative z-10 flex flex-col gap-16 max-w-5xl mx-auto px-4">
        <SectionHeading
          eyebrow="Our Approach"
          heading="How we support schools and educators"
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Menu Track List */}
          <div className="lg:col-span-5 flex flex-col gap-3 relative z-20">
            {CORE_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              const isActive = idx === activeIndex;

              return (
                <button
                  key={pillar.id}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`relative w-full text-left p-5 rounded-xl flex items-center gap-4 transition-all duration-300 group backdrop-blur-sm ${
                    isActive 
                      ? "bg-white dark:bg-slate-900 shadow-md border-l-4 border-indigo-600 dark:border-indigo-400 translate-x-1" 
                      : "bg-white/40 dark:bg-slate-900/20 hover:bg-white/80 dark:hover:bg-slate-900/50 border-l-4 border-transparent"
                  }`}
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 ${
                    isActive 
                      ? "bg-indigo-600 text-white scale-105" 
                      : "bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white"
                  }`}>
                    <Icon className="w-5 h-5" strokeWidth={2} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className={`font-display text-base font-semibold tracking-tight transition-colors ${
                      isActive ? "text-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-400"
                    }`}>
                      {pillar.title}
                    </h3>
                  </div>

                  <ArrowRight className={`w-4 h-4 transition-all duration-300 ${
                    isActive ? "text-indigo-600 dark:text-indigo-400 opacity-100 translate-x-0" : "opacity-0 -translate-x-2 group-hover:opacity-50 group-hover:translate-x-0"
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Right Live Stage Feature View Screen */}
          <div className="lg:col-span-7 min-h-[340px] relative z-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -10 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="w-full h-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 p-8 sm:p-10 shadow-xl flex flex-col justify-between relative overflow-hidden backdrop-blur-md"
              >
                <div className="absolute -right-12 -bottom-12 w-44 h-44 bg-indigo-600/10 rounded-full blur-2xl pointer-events-none" />

                <div>
                  <span className="text-xs font-bold tracking-widest text-indigo-600 dark:text-indigo-400 uppercase bg-indigo-50 dark:bg-indigo-950/50 px-3 py-1 rounded-full">
                    Pillar 0{activeIndex + 1}
                  </span>

                  <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 dark:text-white tracking-tight mt-5 mb-4">
                    {CORE_PILLARS[activeIndex].title}
                  </h2>

                  <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300 max-w-xl">
                    {CORE_PILLARS[activeIndex].description}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-slate-100 dark:border-slate-800/60 pt-5">
                  <div className="text-slate-400 dark:text-slate-500 font-display text-xs font-medium tracking-wide">
                    {CORE_PILLARS[activeIndex].metricLabel}
                  </div>
                  <div className="text-5xl font-black text-slate-100 dark:text-slate-800/30 select-none tracking-tighter">
                    0{activeIndex + 1}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}