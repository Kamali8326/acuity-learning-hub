import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

// Integrated data layout with highly relevant, modern imagery mappings
const WORKSHOPS = [
  {
    id: "01",
    number: "01",
    title: "AI Unlocked: Exploring Artificial Intelligence",
    theme: "Artificial Intelligence & Critical Thinking",
    // Focus: Modern, focused technology discovery
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800",
    topics: ["Introduction to AI", "How AI Thinks and Learns", "AI Mystery Challenge", "ChatGPT and AI Tools", "Prompt Engineering"],
    takeaways: ["Understanding AI", "Prompt Writing", "Responsible AI Usage", "Critical Thinking"]
  },
  {
    id: "02",
    number: "02",
    title: "Startup in 60 Minutes: If They Can, Why Can't You?",
    theme: "Entrepreneurship & Innovation",
    // Focus: Collaborative workspace brainstorming
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800",
    topics: ["Ideation & Value Creation", "Target Market Discovery", "The 1-Page Business Canvas", "Pitching Your Masterpiece", "Confidence Acceleration"],
    takeaways: ["Startup Thinking", "Creativity", "Teamwork", "Presentation Skills", "Innovation Mindset"]
  },
  {
    id: "03",
    number: "03",
    title: "AI Is Everywhere – Are We Using It Right?",
    theme: "Responsible AI Usage",
    // Focus: Peer-to-peer organic learning and analytical discussion over a screen
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800",
    topics: ["Digital Footprint Safety", "Identifying Misinformation", "Ethical Machine Frameworks", "Productivity Architecture", "Future-Proof Strategies"],
    takeaways: ["Ethical AI Usage", "Better Learning Strategies", "Communication Skills", "Productivity"]
  }
];

export default function Workshops() {
  return (
    <section id="workshops" className="py-24 sm:py-32 bg-primary-950 text-paper scroll-mt-20">
      <div className="container-page flex flex-col gap-16">
        <SectionHeading
          eyebrow="Workshops"
          heading="Three sessions, three different muscles"
          tone="dark"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {WORKSHOPS.map((w, i) => (
            <Reveal key={w.id} delay={i * 0.05}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="h-full flex flex-col gap-5 group"
              >
                {/* 1. Mandatory Image Framing Window (Minimal lookbook style) */}
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl bg-primary-900/30 border border-paper/5">
                  {/* Subtle dark ambient gradient overlay to settle screen illumination fields */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-950/30 via-transparent to-transparent z-10" />
                  
                  <img
                    src={w.image}
                    alt={w.title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-103"
                    loading="lazy"
                  />

                  {/* High-contrast crisp index tag */}
                  <span className="absolute top-4 left-4 font-mono text-xs font-semibold px-2 py-1 rounded bg-primary-950/80 text-paper/50 backdrop-blur-sm z-20">
                    {w.number}
                  </span>
                </div>

                {/* 2. Hyper-Minimal Metadata Area */}
                <div className="flex flex-col gap-3 px-1 flex-grow justify-between">
                  <div>
                    {/* Title Text and Vector Target Link */}
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-lg font-medium text-paper tracking-tight leading-snug group-hover:text-white transition-colors">
                        {w.title}
                      </h3>
                      <ArrowUpRight className="w-4 h-4 text-paper/30 group-hover:text-accent-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1" />
                    </div>

                    {/* Highly streamlined inline topic structure (removes bulky vertical list lines) */}
                    {w.topics && (
                      <p className="text-xs text-paper/40 font-mono tracking-wide mt-2.5 leading-relaxed">
                        {w.topics.join(" • ")}
                      </p>
                    )}
                  </div>

                  {/* 3. Base Horizontal Footnote Metrics Section */}
                  <div className="pt-3 border-t border-paper/5 flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-mono tracking-wide text-accent-400/80">
                    {w.takeaways.map((t, idx) => (
                      <span key={t}>
                        {t}{idx < w.takeaways.length - 1 && <span className="text-paper/10 ml-3">/</span>}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}