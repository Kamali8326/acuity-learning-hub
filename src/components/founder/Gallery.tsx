import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import ImagePlaceholder from "../ui/ImagePlaceholder";

const galleryItems = [
  { id: "g1", label: "Gallery — Workshop Floor",    ratio: "square" as const, span: "" },
  { id: "g2", label: "Gallery — Student Showcase",  ratio: "video"  as const, span: "sm:col-span-2" },
  { id: "g3", label: "Gallery — Team",              ratio: "square" as const, span: "" },
  { id: "g4", label: "Gallery — Founder Speaking",  ratio: "video"  as const, span: "sm:col-span-2" },
  { id: "g5", label: "Gallery — Classroom Session", ratio: "square" as const, span: "" },
  { id: "g6", label: "Gallery — School Visit",      ratio: "square" as const, span: "" },
];

export default function Gallery() {
  return (
    <section className="py-20 sm:py-24 surface-tint">
      <div className="container-page flex flex-col gap-12">
        <SectionHeading eyebrow="Gallery" heading="Moments from the field" align="center" />

        <div className="grid sm:grid-cols-3 gap-4">
          {galleryItems.map((item, i) => (
            <Reveal key={item.id} delay={(i % 3) * 0.08} className={item.span}>
              <div className="rounded-2xl overflow-hidden border border-primary-200/60 dark:border-primary-700/40 h-full">
                <ImagePlaceholder alt={item.label} label={item.label} ratio={item.ratio} className="h-full" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
