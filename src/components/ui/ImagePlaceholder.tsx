import { ImageIcon } from "lucide-react";

interface ImagePlaceholderProps {
  /** Pass a real image URL here later — that's the only change needed to swap in real art. */
  src?: string;
  alt: string;
  label?: string;
  className?: string;
  ratio?: "square" | "video" | "portrait" | "wide";
}

const ratioClass: Record<NonNullable<ImagePlaceholderProps["ratio"]>, string> = {
  square: "aspect-square",
  video: "aspect-video",
  portrait: "aspect-[3/4]",
  wide: "aspect-[16/7]",
};

export default function ImagePlaceholder({
  src,
  alt,
  label,
  className = "",
  ratio = "video",
}: ImagePlaceholderProps) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`${ratioClass[ratio]} w-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`${ratioClass[ratio]} w-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-primary-100 via-primary-50 to-accent-50 text-primary-400 border border-primary-200/60 ${className}`}
    >
      <ImageIcon className="w-7 h-7 sm:w-9 sm:h-9" strokeWidth={1.4} />
      {label && (
        <span className="font-mono text-[10px] sm:text-xs uppercase tracking-wider text-primary-400 px-3 text-center">
          {label}
        </span>
      )}
    </div>
  );
}
