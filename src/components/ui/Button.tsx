import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "accent" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-secondary text-primary-dark hover:bg-secondary-light shadow-sm hover:shadow-glow-secondary",
  secondary:
    "bg-primary text-white hover:bg-primary-light shadow-sm hover:shadow-lg",
  accent:
    "bg-accent text-white hover:bg-accent-light shadow-sm hover:shadow-lg",
  outline:
    "border border-white/70 text-white hover:bg-white/10 hover:border-white",
  ghost: "text-primary hover:bg-primary/5",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-xs sm:text-sm",
  lg: "px-8 py-4 text-sm sm:text-base",
};

/**
 * `active:scale-[0.97]` gives a tactile press confirmation — important on
 * touch, where there is no hover state to signal the tap registered.
 * `motion-reduce:` opt-outs keep this honest for reduced-motion users.
 */
const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold uppercase tracking-wider min-h-11 " +
  "transition-[color,background-color,border-color,box-shadow,transform] duration-300 ease-out-soft " +
  "hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] " +
  "motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 " +
  "disabled:opacity-50 disabled:pointer-events-none disabled:hover:translate-y-0";

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  icon?: ReactNode;
}

interface ButtonAsButton
  extends CommonProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> {
  href?: undefined;
}

interface ButtonAsLink extends CommonProps {
  href: string;
  target?: string;
  rel?: string;
  "aria-label"?: string;
}

type ButtonProps = ButtonAsButton | ButtonAsLink;

export default function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    className,
    children,
    icon,
  } = props;

  const classes = cn(
    base,
    variantClasses[variant],
    sizeClasses[size],
    className ?? undefined
  );

  if ("href" in props && props.href) {
    const { href, target, rel } = props;
    return (
      <Link
        href={href}
        target={target}
        rel={rel}
        aria-label={props["aria-label"]}
        className={classes}
      >
        {children}
        {icon}
      </Link>
    );
  }

  const buttonProps = props as ButtonAsButton;
  return (
    <button {...buttonProps} className={classes}>
      {children}
      {icon}
    </button>
  );
}
