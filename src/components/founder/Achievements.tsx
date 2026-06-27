import { Award } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { ACHIEVEMENTS } from "../../data/content";

export default function Achievements() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-page flex flex-col gap-12">
        <SectionHeading eyebrow="Achievements" heading="Milestones along the way" align="center" />

        <div className="grid sm:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((a, i) => {
            let imageUrl = a.image;
            
            if (i === 0) {
              // 📁 1st Card: Uses your local uploaded file!
              imageUrl = "/images/msme-recognition.jpg"; 
            } else if (i === 1) {
              // 🌐 2nd Card: High-quality fallback for College Incubation
              imageUrl = "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80";
            } else if (i === 2) {
              // 🌐 3rd Card: High-quality fallback for Multi-School Reach
              imageUrl = "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80";
            }

            return (
              <Reveal key={a.id} delay={i * 0.1}>
                <div className="rounded-3xl border surface overflow-hidden group shadow-sm hover:shadow-md transition-shadow duration-300">
                  
                  <div className="relative aspect-video w-full overflow-hidden bg-primary-100 dark:bg-primary-900/40 border-b border-primary-100 dark:border-primary-800/40">
                    <img
                      src={imageUrl}
                      alt={a.title}
                      className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  <div className="p-6 flex flex-col gap-2">
                    <Award className="w-5 h-5 text-secondary-500 dark:text-secondary-300" />
                    <h3 className="font-display text-lg font-semibold heading-ink">{a.title}</h3>
                    <p className="text-sm body-ink leading-relaxed">{a.description}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}