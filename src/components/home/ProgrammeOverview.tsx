import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Sparkles, 
  Terminal, 
  Clock, 
  GraduationCap, 
  CheckCircle2, 
  Gift, 
  ArrowUpRight 
} from "lucide-react";

const TRACKS = [
  {
    id: "foundations",
    badge: "Classes 6 - 10",
    duration: "60-90 Minutes",
    title: "Foundations Track",
    description: "Interactive workshops designed to promote curiosity, creativity, communication, critical thinking, problem solving, and self-learning.",
    skills: ["Curiosity", "Creativity", "Communication", "Critical Thinking", "Problem Solving", "Self-Learning"],
    topics: [
      "Artificial Intelligence",
      "Entrepreneurship",
      "Future-Ready Skills",
      "Effective Use of AI",
      "Digital Literacy"
    ],
    accent: "from-blue-600 to-indigo-600",
    lightAccent: "bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400"
  },
  {
    id: "builder",
    badge: "Classes 9 - 12",
    duration: "Self-Paced Projects",
    title: "Builder Track",
    description: "Hands-on training programs focusing on website development, coding, AI tools, prompt engineering, and content creation. Students gain practical project experience.",
    skills: ["Website Development", "Coding", "AI Tools", "Prompt Engineering", "Content Creation"],
    topics: [
      "Full Stack Implementations",
      "Advanced Prompt Systems",
      "UI/UX Design Frameworks",
      "Project Deployment Workflows",
      "Innovation & Confidence Scaling"
    ],
    accent: "from-emerald-600 to-teal-600",
    lightAccent: "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400",
    mementoNote: "At the end of every session, students receive a special Acuity Memento Card wishing them success in their learning journey."
  }
];

export default function ProgramOverview() {
  const [hoveredTrack, setHoveredTrack] = useState<string | null>(null);

  return (
    <section className="relative py-24 sm:py-32 bg-slate-50 dark:bg-slate-950 overflow-hidden">
      {/* Subtle ambient blur backdrops */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-500/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        
        {/* Header from image_7ef8d5.png */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <span className="text-xs font-bold tracking-widest text-slate-400 uppercase block mb-3">
            Programme Overview
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight leading-[1.1] mb-6">
            Two tracks, one goal: <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 dark:from-indigo-400">
              confident, capable learners
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            Each track is tuned to where students are developmentally — building judgment first, then giving them tools to build with.
          </p>
        </div>

        {/* Interactive Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {TRACKS.map((track) => {
            const isHovered = hoveredTrack === track.id;
            const isAnyHovered = hoveredTrack !== null;
            const Icon = track.id === "foundations" ? Sparkles : Terminal;

            return (
              <motion.div
                key={track.id}
                onMouseEnter={() => setHoveredTrack(track.id)}
                onMouseLeave={() => setHoveredTrack(null)}
                animate={{
                  scale: isHovered ? 1.015 : 1,
                  opacity: isAnyHovered && !isHovered ? 0.65 : 1,
                  y: isHovered ? -4 : 0
                }}
                transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
                className={`relative rounded-3xl border p-8 sm:p-10 flex flex-col justify-between transition-colors duration-300 bg-white dark:bg-slate-900 ${
                  isHovered 
                    ? "border-slate-300 dark:border-slate-700 shadow-2xl" 
                    : "border-slate-200 dark:border-slate-800/80 shadow-md"
                }`}
              >
                {/* Top Corner Decorative Arrow Accent */}
                <div className={`absolute top-6 right-6 w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-300 ${
                  isHovered ? "border-slate-400 text-slate-900 dark:text-white rotate-45 bg-slate-50 dark:bg-slate-800" : "border-slate-200 text-slate-400 dark:border-slate-800"
                }`}>
                  <ArrowUpRight className="w-4 h-4" />
                </div>

                <div>
                  {/* Meta Pills row */}
                  <div className="flex flex-wrap items-center gap-3 mb-6">
                    <span className={`text-xs font-bold px-3 py-1 rounded-full tracking-wide flex items-center gap-1.5 ${track.lightAccent}`}>
                      <GraduationCap className="w-3.5 h-3.5" />
                      {track.badge}
                    </span>
                    <span className="text-xs font-medium text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800/60 px-3 py-1 rounded-full flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {track.duration}
                    </span>
                  </div>

                  {/* Header Title with Dynamic Icon Background Glow */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${track.accent} text-white flex items-center justify-center shadow-md`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-display font-bold text-2xl text-slate-900 dark:text-white tracking-tight">
                      {track.title}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-8">
                    {track.description}
                  </p>

                  {/* Skills/Tags Fluid Container */}
                  <div className="mb-8">
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Core Focus Metrics</h4>
                    <div className="flex flex-wrap gap-2">
                      {track.skills.map((skill, sIdx) => (
                        <span 
                          key={sIdx}
                          className="text-xs bg-slate-100 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 px-3 py-1.5 rounded-lg border border-slate-200/40 dark:border-slate-700/30 transition-all hover:bg-slate-200/60 dark:hover:bg-slate-700/80 cursor-default"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Custom Separator Rule */}
                  <div className="h-[1px] w-full bg-gradient-to-r from-slate-200/80 via-slate-100 to-transparent dark:from-slate-800 dark:via-slate-800/40 mb-8" />

                  {/* Topics Covered Section */}
                  <div>
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">Topics Covered</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {track.topics.map((topic, tIdx) => (
                        <div key={tIdx} className="flex items-start gap-2.5 group">
                          <CheckCircle2 className="w-4 h-4 text-indigo-500 dark:text-indigo-400 mt-0.5 shrink-0 transition-transform group-hover:scale-110" />
                          <span className="text-sm text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                            {topic}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Optional Custom Special Memento Callout Box from Builder Track */}
                {track.mementoNote && (
                  <div className="mt-10 p-4 rounded-xl border border-amber-200/60 dark:border-amber-900/30 bg-gradient-to-r from-amber-50/60 to-orange-50/20 dark:from-amber-950/20 dark:to-transparent flex gap-3 items-start">
                    <Gift className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                    <p className="text-xs leading-relaxed text-amber-800/90 dark:text-amber-300/80 font-medium">
                      {track.mementoNote}
                    </p>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}