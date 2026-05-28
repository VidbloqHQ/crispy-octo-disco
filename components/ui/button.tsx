import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

interface ButtonBaseProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
}

const variantClasses: Record<Variant, string> = {
  primary: cn(
    "bg-accent text-accent-fg",
    "shadow-[0_0_0_1px_rgb(var(--color-accent)/0.6),0_8px_24px_-12px_rgb(var(--color-accent)/0.5)]",
    "hover:translate-y-[-1px]",
  ),
  secondary: cn(
    "border border-border-strong bg-surface-1 text-fg",
    "hover:border-fg-muted hover:bg-surface-2",
  ),
  ghost: "text-fg-muted hover:text-fg",
};

const sizeClasses: Record<Size, string> = {
  md: "px-3.5 py-1.5 text-body-s",
  lg: "px-4 py-2.5 text-body-m",
};

const baseClasses = cn(
  "inline-flex items-center justify-center gap-1.5 rounded-md font-medium",
  "transition-[transform,background-color,border-color,color] duration-fast ease-out",
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2",
  "disabled:opacity-50 disabled:pointer-events-none",
);

interface LinkButtonProps extends ButtonBaseProps {
  href: string;
}

export function LinkButton({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
}: LinkButtonProps) {
  return (
    <Link
      href={href}
      className={cn(baseClasses, variantClasses[variant], sizeClasses[size], className)}
    >
      {children}
    </Link>
  );
}

interface ButtonProps
  extends ButtonBaseProps,
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> {}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(baseClasses, variantClasses[variant], sizeClasses[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}
