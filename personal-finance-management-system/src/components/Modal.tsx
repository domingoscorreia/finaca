import { type ReactNode, useEffect } from "react";
import { X } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  size?: "sm" | "md" | "lg";
};

export function Modal({ open, onClose, title, description, children, footer, size = "md" }: Props) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, onClose]);

  if (!open) return null;
  const widths = { sm: "max-w-md", md: "max-w-lg", lg: "max-w-2xl" };

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      <div className={`relative z-10 w-full ${widths[size]} rounded-t-3xl sm:rounded-2xl shadow-2xl animate-fade-in ${isDark ? "bg-slate-900 border border-slate-800" : "bg-white border border-slate-200"}`}>
        <div className={`flex items-start justify-between gap-4 border-b p-5 ${isDark ? "border-slate-800" : "border-slate-100"}`}>
          <div>
            <h3 className={`text-lg font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>{title}</h3>
            {description && <p className={`mt-1 text-sm ${isDark ? "text-slate-400" : "text-slate-500"}`}>{description}</p>}
          </div>
          <button onClick={onClose} className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${isDark ? "text-slate-400 hover:bg-slate-800 hover:text-white" : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"}`}>
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="max-h-[70vh] overflow-y-auto p-5">{children}</div>
        {footer && <div className={`border-t p-4 ${isDark ? "border-slate-800" : "border-slate-100"}`}>{footer}</div>}
      </div>
    </div>
  );
}
