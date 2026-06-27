import { useEffect, useRef } from "react";
import { Quote, User } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { TESTIMONIALS } from "../../data/content";

export default function Testimonials() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    // High density constellation count matching image_8aeb6b.png
    const totalParticles = 120;
    const particles: Array<{
      x: number;
      y: number;
      radius: number;
      baseX: number;
      baseY: number;
      speed: number;
      angle: number;
      opacity: number;
    }> = [];

    // Initialize particles clustered inside a diagonal constraint matching image_8aeb6b.png
    const initParticles = () => {
      particles.length = 0;
      for (let i = 0; i < totalParticles; i++) {
        // Linear interpolation pushing points heavily towards the bottom right corner
        const progression = Math.pow(Math.random(), 2); // Exponential bias
        
        // Generate coordinates along a diagonal slope from bottom-right towards top-left
        const angleOffset = Math.random() * Math.PI * 0.5; // 0 to 90 degrees
        const distance = (1 - progression) * Math.min(width, height) * 0.9;
        
        const targetX = width - Math.cos(angleOffset) * distance;
        const targetY = height - Math.sin(angleOffset) * distance;

        particles.push({
          x: targetX,
          y: targetY,
          baseX: targetX,
          baseY: targetY,
          radius: Math.random() * 3.5 + 0.8, // Mixed sizes (fine pinpoints to bold dots)
          speed: Math.random() * 0.15 + 0.05, // Subtle, high-end micro drifting
          angle: Math.random() * Math.PI * 2,
          opacity: progression * 0.75 + 0.1 // Clear structural fade moving inward
        });
      }
    };

    initParticles();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      initParticles();
    };
    window.addEventListener("resize", handleResize);

    // High-performance rendering loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Check current lookbook mode state to shift particle color ink dynamically
      const isDarkMode = document.documentElement.classList.contains("dark");
      
      // Fixed the syntax typo here to compile successfully
      const r = isDarkMode ? 148 : 30;
      const g = isDarkMode ? 163 : 41;
      const b = isDarkMode ? 184 : 59;

      for (let i = 0; i < totalParticles; i++) {
        const p = particles[i];

        // Micro organic drift loop
        p.angle += 0.002;
        p.x += Math.cos(p.angle) * p.speed;
        p.y += Math.sin(p.angle) * p.speed;

        // Reset tracking boundaries if drift moves past corner threshold
        if (p.x < width * 0.2 || p.y < height * 0.2) {
          p.x = p.baseX;
          p.y = p.baseY;
        }

        // Render clean ink circles verbatim to the source image style
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${p.opacity})`;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="py-24 sm:py-28 surface-tint relative overflow-hidden">
      
      {/* --- CORNER DIAGONAL CONSTELLATION CANVAS --- */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-90"
      />

      {/* Main Structural Page Layout */}
      <div className="container-page relative z-10 flex flex-col gap-12">
        <SectionHeading eyebrow="Testimonials" heading="What schools and students say" align="center" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.1}>
              <div className="h-full rounded-2xl surface border p-7 flex flex-col gap-5 shadow-sm hover:shadow-md backdrop-blur-[3px] bg-white/70 dark:bg-primary-950/40 transition-all duration-300 hover:-translate-y-1">
                <Quote className="w-7 h-7 text-accent-400 dark:text-accent-300" strokeWidth={1.5} />
                <p className="text-sm sm:text-base leading-relaxed body-ink flex-1">"{t.quote}"</p>
                <div className="flex items-center gap-3 pt-2 border-t border-primary-100 dark:border-primary-700/40">
                  <div
                    role="img"
                    aria-label={`Photo of ${t.name}`}
                    className="w-11 h-11 rounded-full shrink-0 bg-gradient-to-br from-primary-200 to-accent-100 dark:from-primary-700 dark:to-accent-800 border border-primary-200/70 dark:border-primary-600/40 flex items-center justify-center"
                  >
                    <User className="w-5 h-5 text-primary-400 dark:text-primary-300" strokeWidth={1.5} />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-medium text-sm heading-ink">{t.name}</span>
                    <span className="text-xs text-ink-soft/55 dark:text-paper/45">{t.role}</span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}