import { Link, useLocation } from "react-router-dom";
import { Home, ArrowLeftRight, Plus, BarChart3, User } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useLang } from "../context/LanguageContext";

export function BottomNav() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { t } = useLang();
  const location = useLocation();

  const items = [
    { path: "/", label: t("dashboard"), icon: Home },
    { path: "/transactions", label: t("transactions"), icon: ArrowLeftRight },
    { path: "/add", label: "", icon: Plus, center: true },
    { path: "/reports", label: t("reports"), icon: BarChart3 },
    { path: "/profile", label: t("profile"), icon: User },
  ];

  return (
    <div className={`fixed bottom-0 left-0 right-0 z-30 border-t lg:hidden ${
      isDark ? "border-slate-800/60 bg-[#0a0a0f]/95 backdrop-blur-xl" : "border-slate-200 bg-white/95 backdrop-blur-xl"
    }`}>
      <div className="mx-auto max-w-md flex items-center justify-around py-2 pb-3">
        {items.map((item) => {
          const isActive = location.pathname === item.path;
          if (item.center) {
            return (
              <Link key={item.path} to={item.path} className="relative -top-3">
                <div className="h-14 w-14 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center shadow-xl shadow-brand-500/40 active:scale-95 transition">
                  <item.icon className="h-6 w-6 text-white" strokeWidth={2.5} />
                </div>
              </Link>
            );
          }
          return (
            <Link key={item.path} to={item.path} className="flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg">
              <item.icon className={`h-5 w-5 ${isActive ? "text-brand-500" : isDark ? "text-slate-500" : "text-slate-400"}`} />
              <span className={`text-[10px] ${isActive ? "text-brand-500 font-semibold" : isDark ? "text-slate-500" : "text-slate-500"}`}>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
