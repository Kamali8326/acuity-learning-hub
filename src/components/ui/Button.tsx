import { motion } from "framer-motion";
import type { ReactNode, AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost";

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  icon?: ReactNode;
  className?: string;
}

// Framer Motion's event types (onAnimationStart/onDrag/etc.) conflict with the
// native DOM event types of the same name, so those are omitted before spreading.
type ConflictingHandlers =
  | "onAnimationStart"
  | "onAnimationEnd"
  | "onAnimationIteration"
  | "onDrag"
  | "onDragStart"
  | "onDragEnd";

type AnchorProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, ConflictingHandlers>;
type NativeButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, ConflictingHandlers>;

const variantClass: Record<Variant, string> = {
  primary:
    "bg-primary-500 text-paper hover:bg-primary-600 shadow-[0_10px_30px_-10px_rgba(103,104,152,0.55)]",
  secondary:
    "bg-accent-500 text-paper hover:bg-accent-600 shadow-[0_10px_30px_-10px_rgba(104,152,103,0.5)]",
  ghost:
    "bg-transparent text-primary-700 border border-primary-300 hover:bg-primary-50 dark:text-paper dark:border-primary-400/40 dark:hover:bg-primary-800/40",
};

const base =
  "inline-flex items-center gap-2 rounded-full px-6 py-3 font-medium text-sm sm:text-base transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-accent-500";

export function ButtonLink({
  children,
  variant = "primary",
  icon,
  className = "",
  ...rest
}: BaseProps & AnchorProps) {
  return (
    <motion.a
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={`${base} ${variantClass[variant]} ${className}`}
      {...rest}
    >
      {children}
      {icon}
    </motion.a>
  );
}

export function Button({
  children,
  variant = "primary",
  icon,
  className = "",
  ...rest
}: BaseProps & NativeButtonProps) {
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={`${base} ${variantClass[variant]} ${className}`}
      {...rest}
    >
      {children}
      {icon}
    </motion.button>
  );
}
