import { motion } from "framer-motion";

interface FocusMarkProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

/**
 * The brand's signature device: a lens/aperture made of concentric rings
 * snapping toward a single point of focus — a literal reading of "Acuity"
 * (sharpness, keenness of perception). Used as the logo mark, and reused
 * at larger scale as an ambient background motif and loading indicator.
 */
export default function FocusMark({ size = 36, className = "", animated = false }: FocusMarkProps) {
  const RingMotion = animated ? motion.circle : "circle";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      role="img"
      aria-label="Acuity Learning Hub mark"
    >
      <circle cx="32" cy="32" r="30" className="fill-primary-500" />
      <RingMotion
        cx="32"
        cy="32"
        r="21"
        stroke="currentColor"
        className="text-paper"
        strokeWidth="2"
        fill="none"
        opacity={0.45}
        {...(animated
          ? {
              animate: { r: [21, 17, 21] },
              transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
            }
          : {})}
      />
      <RingMotion
        cx="32"
        cy="32"
        r="12"
        stroke="currentColor"
        className="text-paper"
        strokeWidth="2"
        fill="none"
        opacity={0.75}
        {...(animated
          ? {
              animate: { r: [12, 9, 12] },
              transition: { duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.15 },
            }
          : {})}
      />
      <circle cx="32" cy="32" r="4.5" className="fill-accent-500" />
      <path
        d="M32 2 L32 10 M62 32 L54 32 M32 62 L32 54 M2 32 L10 32"
        stroke="currentColor"
        className="text-secondary-500"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
