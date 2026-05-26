import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { useTheme } from "../context/ThemeContext";

type Props = {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: ReactNode;
};

export function EmptyState({ icon: Icon, title, description, action }: Props) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  return (
    <div className="flex flex-col items-center justify-center py-12 px-6 text-center animate-fade-in">
      <div className={`flex h-20 w-20 items-center justify-center rounded-3xl mb-4 ${isDark ? "bg-slate-800/50" : "bg-slate-100"}`}>
        <Icon className={`h-10 w-10 ${isDark ? "text-slate-500" : "text-slate-400"}`} />
      </div>
      <h3 className={`text-base font-semibold mb-1 ${isDark ? "text-white" : "text-slate-900"}`}>{title}</h3>
      <p className={`text-sm max-w-xs mb-6 ${isDark ? "text-slate-400" : "text-slate-500"}`}>{description}</p>
      {action}
    </div>
  );
}
