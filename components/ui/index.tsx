"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

// ─── Card ────────────────────────────────────────────────────────────────────
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  glow?:  boolean;
}

export function Card({ hover, glow, className, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "bg-bg-card border border-border-gold rounded p-6 transition-all duration-400",
        hover && "hover:border-gold-400/50 hover:-translate-y-2 hover:shadow-gold-lg cursor-pointer",
        glow  && "shadow-[inset_0_1px_0_rgba(212,168,67,0.08)]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

// ─── Badge ───────────────────────────────────────────────────────────────────
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "gold" | "muted" | "green" | "red" | "blue";
}

const badgeVariants = {
  gold:  "bg-gold-400/10 text-gold-400 border border-gold-400/25",
  muted: "bg-white/5 text-text-muted border border-white/10",
  green: "bg-green-500/10 text-green-400 border border-green-500/25",
  red:   "bg-red-500/10 text-red-400 border border-red-500/25",
  blue:  "bg-blue-500/10 text-blue-400 border border-blue-500/25",
};

export function Badge({ variant = "gold", className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm",
        "text-[0.62rem] font-bold tracking-widest uppercase",
        badgeVariants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

// ─── Input ───────────────────────────────────────────────────────────────────
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?:    boolean;
  leftIcon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ error, leftIcon, className, ...props }, ref) => (
    <div className="relative">
      {leftIcon && (
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-subtle pointer-events-none">
          {leftIcon}
        </span>
      )}
      <input
        ref={ref}
        className={cn(
          "w-full bg-navy-700 border border-gold-600/20 rounded",
          "px-4 py-3 text-sm text-text-primary placeholder-text-subtle font-body",
          "transition-all duration-200",
          "focus:outline-none focus:border-gold-400/60 focus:ring-1 focus:ring-gold-400/30",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          leftIcon && "pl-10",
          error && "border-red-500/60 focus:border-red-400 focus:ring-red-400/30",
          className,
        )}
        {...props}
      />
    </div>
  ),
);
Input.displayName = "Input";

// ─── Textarea ────────────────────────────────────────────────────────────────
export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ error, className, ...props }, ref) => (
    <textarea
      ref={ref}
      rows={5}
      className={cn(
        "w-full bg-navy-700 border border-gold-600/20 rounded",
        "px-4 py-3 text-sm text-text-primary placeholder-text-subtle font-body",
        "resize-y transition-all duration-200",
        "focus:outline-none focus:border-gold-400/60 focus:ring-1 focus:ring-gold-400/30",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        error && "border-red-500/60 focus:border-red-400 focus:ring-red-400/30",
        className,
      )}
      {...props}
    />
  ),
);
Textarea.displayName = "Textarea";

// ─── Select ──────────────────────────────────────────────────────────────────
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?:   boolean;
  options?: { value: string; label: string }[];
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ error, options, className, children, ...props }, ref) => (
    <select
      ref={ref}
      className={cn(
        "w-full bg-navy-700 border border-gold-600/20 rounded",
        "px-4 py-3 text-sm text-text-primary font-body",
        "transition-all duration-200 appearance-none cursor-pointer",
        "focus:outline-none focus:border-gold-400/60 focus:ring-1 focus:ring-gold-400/30",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        error && "border-red-500/60 focus:border-red-400 focus:ring-red-400/30",
        className,
      )}
      {...props}
    >
      {options
        ? options.map((o) => (
            <option key={o.value} value={o.value} className="bg-navy-700">
              {o.label}
            </option>
          ))
        : children}
    </select>
  ),
);
Select.displayName = "Select";

// ─── FormField (label + input + error message) ────────────────────────────────
export interface FormFieldProps {
  label?:    string;
  error?:    string;
  required?: boolean;
  children:  React.ReactNode;
  className?: string;
}

export function FormField({ label, error, required, children, className }: FormFieldProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label && (
        <label className="text-[0.68rem] font-bold uppercase tracking-widest text-text-muted">
          {label}
          {required && <span className="text-gold-400 ml-1">*</span>}
        </label>
      )}
      {children}
      {error && (
        <p className="text-[0.72rem] text-red-400 flex items-center gap-1.5">
          <span>⚠</span> {error}
        </p>
      )}
    </div>
  );
}

// ─── Section Header ────────────────────────────────────────────────────────
export function SectionHeader({
  tag,
  title,
  subtitle,
  center = false,
  className,
}: {
  tag?:      string;
  title:     React.ReactNode;
  subtitle?: string;
  center?:   boolean;
  className?: string;
}) {
  return (
    <div className={cn(center && "text-center", className)}>
      {tag && (
        <p className="text-[0.68rem] font-bold tracking-[0.3em] uppercase text-gold-400 mb-3">
          — {tag} —
        </p>
      )}
      <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary leading-tight mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className={cn("text-sm text-text-muted leading-relaxed", center && "mx-auto max-w-xl")}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

// ─── Divider ────────────────────────────────────────────────────────────────
export function GoldDivider({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "h-px bg-gradient-to-r from-transparent via-gold-400/40 to-transparent",
        className,
      )}
    />
  );
}
