import Reveal from "./Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  heading: string;
  subtext?: string;
  align?: "left" | "center";
  /** "dark" pins the heading to light text regardless of site dark-mode toggle — for sections with a fixed dark background. */
  tone?: "auto" | "dark";
}

export default function SectionHeading({
  eyebrow,
  heading,
  subtext,
  align = "left",
  tone = "auto",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center items-center mx-auto" : "text-left items-start";
  const headingTone = tone === "dark" ? "text-paper" : "heading-ink";
  const subtextTone = tone === "dark" ? "text-paper/70" : "body-ink";

  return (
    <div className={`flex flex-col gap-3 max-w-2xl ${alignClass}`}>
      {eyebrow && (
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
      )}
      <Reveal delay={0.06}>
        <h2 className={`text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] font-semibold tracking-tight ${headingTone}`}>
          {heading}
        </h2>
      </Reveal>
      {subtext && (
        <Reveal delay={0.12}>
          <p className={`text-base sm:text-lg leading-relaxed ${subtextTone}`}>{subtext}</p>
        </Reveal>
      )}
    </div>
  );
}
