"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:  "primary" | "outline" | "ghost" | "danger";
  size?:     "sm" | "md" | "lg";
  loading?:  boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  as?: "button" | "a";
  href?: string;
}

const variantClasses = {
  primary: [
    "bg-gradient-to-r from-gold-700 via-gold-400 to-gold-200 bg-[length:200%_auto]",
    "text-navy-950 font-bold",
    "hover:bg-right hover:shadow-gold-md hover:-translate-y-px",
    "focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900",
  ],
  outline: [
    "bg-transparent text-gold-400 border border-gold-600/40",
    "hover:border-gold-400 hover:bg-gold-400/10",
    "focus-visible:ring-2 focus-visible:ring-gold-400",
  ],
  ghost: [
    "bg-transparent text-text-muted",
    "hover:text-text-primary hover:bg-white/5",
    "focus-visible:ring-1 focus-visible:ring-white/20",
  ],
  danger: [
    "bg-red-700/80 text-white border border-red-600/40",
    "hover:bg-red-600",
    "focus-visible:ring-2 focus-visible:ring-red-500",
  ],
};

const sizeClasses = {
  sm: "px-4 py-2 text-[0.65rem] tracking-[0.15em]",
  md: "px-6 py-3 text-[0.72rem] tracking-[0.12em]",
  lg: "px-8 py-4 text-[0.76rem] tracking-[0.12em]",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant   = "primary",
      size      = "md",
      loading   = false,
      leftIcon,
      rightIcon,
      children,
      className,
      disabled,
      ...props
    },
    ref,
  ) => {
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        className={cn(
          // Base
          "inline-flex items-center justify-center gap-2",
          "font-body font-bold uppercase rounded-sm",
          "transition-all duration-300 outline-none border-none cursor-pointer",
          "select-none whitespace-nowrap",
          // Variant
          variantClasses[variant],
          // Size
          sizeClasses[size],
          // Disabled
          isDisabled && "opacity-50 cursor-not-allowed pointer-events-none",
          className,
        )}
        {...props}
      >
        {loading ? (
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
        ) : (
          leftIcon
        )}
        {children}
        {!loading && rightIcon}
      </button>
    );
  },
);

Button.displayName = "Button";
