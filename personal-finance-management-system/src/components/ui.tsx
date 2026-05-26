import { clsx } from "clsx";
import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes, ButtonHTMLAttributes } from "react";
import { useTheme } from "../context/ThemeContext";

export function Input({ label, error, className, ...rest }: InputHTMLAttributes<HTMLInputElement> & { label?: string; error?: string }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  return (
    <label className="block">
      {label && <span className={`mb-1.5 block text-xs font-medium ${isDark ? "text-slate-400" : "text-slate-600"}`}>{label}</span>}
      <input
        {...rest}
        className={clsx(
          "block w-full rounded-xl px-3.5 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:ring-4 focus:ring-brand-500/10",
          isDark
            ? "border border-slate-800 bg-slate-900/80 text-white focus:border-brand-500 placeholder:text-slate-600"
            : "border border-slate-200 bg-white text-slate-900 focus:border-brand-500",
          error && "!border-rose-500 focus:!ring-rose-500/10",
          className,
        )}
      />
      {error && <span className="mt-1 block text-xs text-rose-500">{error}</span>}
    </label>
  );
}

export function Select({ label, children, className, ...rest }: SelectHTMLAttributes<HTMLSelectElement> & { label?: string }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  return (
    <label className="block">
      {label && <span className={`mb-1.5 block text-xs font-medium ${isDark ? "text-slate-400" : "text-slate-600"}`}>{label}</span>}
      <select
        {...rest}
        className={clsx(
          "block w-full rounded-xl px-3.5 py-3 text-sm outline-none transition focus:ring-4 focus:ring-brand-500/10",
          isDark
            ? "border border-slate-800 bg-slate-900/80 text-white focus:border-brand-500"
            : "border border-slate-200 bg-white text-slate-900 focus:border-brand-500",
          className,
        )}
      >
        {children}
      </select>
    </label>
  );
}

export function Textarea({ label, className, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  return (
    <label className="block">
      {label && <span className={`mb-1.5 block text-xs font-medium ${isDark ? "text-slate-400" : "text-slate-600"}`}>{label}</span>}
      <textarea
        {...rest}
        className={clsx(
          "block w-full rounded-xl px-3.5 py-3 text-sm outline-none transition focus:ring-4 focus:ring-brand-500/10",
          isDark
            ? "border border-slate-800 bg-slate-900/80 text-white focus:border-brand-500 placeholder:text-slate-600"
            : "border border-slate-200 bg-white text-slate-900 focus:border-brand-500",
          className,
        )}
      />
    </label>
  );
}

type ButtonProps = {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "outline";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  children: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ variant = "primary", size = "md", loading, children, className, ...rest }: ButtonProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const variants = {
    primary: "bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-lg shadow-brand-500/30 hover:shadow-brand-500/50",
    secondary: isDark ? "bg-slate-800 text-white hover:bg-slate-700 border border-slate-700" : "bg-slate-100 text-slate-900 hover:bg-slate-200",
    outline: isDark ? "border border-slate-700 text-slate-200 hover:bg-slate-800" : "border border-slate-200 text-slate-700 hover:bg-slate-50",
    ghost: isDark ? "text-slate-300 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100",
    danger: "bg-rose-500 text-white shadow-lg shadow-rose-500/30 hover:bg-rose-600",
  };
  const sizes = { sm: "px-3 py-1.5 text-xs", md: "px-4 py-2.5 text-sm", lg: "px-6 py-3.5 text-base" };
  return (
    <button
      {...rest}
      disabled={loading || rest.disabled}
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]",
        variants[variant], sizes[size], className,
      )}
    >
      {loading && <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />}
      {children}
    </button>
  );
}

export function Badge({ children, tone = "default" }: { children: ReactNode; tone?: "default" | "success" | "warning" | "danger" | "primary" }) {
  const tones = {
    default: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
    success: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
    warning: "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
    danger: "bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400",
    primary: "bg-brand-100 text-brand-700 dark:bg-brand-500/10 dark:text-brand-400",
  };
  return <span className={clsx("inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium", tones[tone])}>{children}</span>;
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  return (
    <div className={clsx(
      "rounded-2xl transition",
      isDark ? "bg-slate-900/60 border border-slate-800/60" : "bg-white border border-slate-200 shadow-sm",
      className,
    )}>
      {children}
    </div>
  );
}
