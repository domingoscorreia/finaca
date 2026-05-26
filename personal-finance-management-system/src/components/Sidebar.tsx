import { NavLink, Link } from "react-router-dom";
import { clsx } from "clsx";
import {
  LayoutDashboard, ArrowLeftRight, Target, Wallet, TrendingUp,
  BarChart3, User, Settings, ChevronLeft, Gem, X, Plus, LogOut,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useLang } from "../context/LanguageContext";
import { useFinance } from "../context/FinanceContext";

type Props = {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
  mobileOpen: boolean;
  closeMobile: () => void;
};

export function Sidebar({ collapsed, setCollapsed, mobileOpen, closeMobile }: Props) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { t } = useLang();
  const { logout } = useFinance();

  const items = [
    { to: "/", label: t("dashboard"), icon: LayoutDashboard, end: true },
    { to: "/transactions", label: t("transactions"), icon: ArrowLeftRight },
    { to: "/budget", label: t("budget"), icon: Target },
    { to: "/goals", label: t("goals"), icon: Wallet },
    { to: "/investments", label: t("investments"), icon: TrendingUp },
    { to: "/reports", label: t("reports"), icon: BarChart3 },
  ];

  const bottomItems = [
    { to: "/profile", label: t("profile"), icon: User },
    { to: "/settings", label: t("settings"), icon: Settings },
  ];

  const sidebarContent = (
    <>
      <div className={`flex h-16 items-center gap-3 border-b px-5 ${isDark ? "border-slate-800/60" : "border-slate-100"}`}>
        <Link to="/" className="flex items-center gap-3" onClick={closeMobile}>
          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 text-white shadow-lg shadow-brand-500/30">
            <Gem className="h-5 w-5" />
          </div>
          {!collapsed && (
            <div className="animate-fade-in">
              <div className="text-sm font-bold tracking-tight">
                <span className="gradient-text">Finan</span><span className={isDark ? "text-white" : "text-slate-900"}>AI</span>
              </div>
              <div className="text-[10px] uppercase tracking-widest text-slate-500">Finance</div>
            </div>
          )}
        </Link>
        <button onClick={closeMobile} className={`ml-auto lg:hidden ${isDark ? "text-slate-400 hover:text-white" : "text-slate-500 hover:text-slate-900"}`}>
          <X className="h-5 w-5" />
        </button>
      </div>

      <Link
        to="/add"
        onClick={closeMobile}
        className={clsx(
          "mx-3 mt-4 flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-white",
          "bg-gradient-to-r from-brand-500 to-brand-600 shadow-lg shadow-brand-500/30 hover:shadow-brand-500/50 transition",
        )}
      >
        <Plus className="h-4 w-4" />
        {!collapsed && <span>{t("add")}</span>}
      </Link>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        <div className="space-y-1">
          {items.map((it) => (
            <NavLink
              key={it.to}
              to={it.to}
              end={it.end}
              onClick={closeMobile}
              className={({ isActive }) =>
                clsx(
                  "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
                  isActive
                    ? isDark ? "bg-brand-500/10 text-brand-400" : "bg-brand-50 text-brand-600"
                    : isDark ? "text-slate-400 hover:bg-slate-800/50 hover:text-white" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && <span className="absolute -left-3 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-brand-500" />}
                  <it.icon className="h-[18px] w-[18px] shrink-0" />
                  {!collapsed && <span className="animate-fade-in">{it.label}</span>}
                </>
              )}
            </NavLink>
          ))}
        </div>

        <div className={`pt-4 border-t space-y-1 ${isDark ? "border-slate-800/60" : "border-slate-100"}`}>
          {bottomItems.map((it) => (
            <NavLink
              key={it.to}
              to={it.to}
              onClick={closeMobile}
              className={({ isActive }) =>
                clsx(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
                  isActive
                    ? isDark ? "bg-brand-500/10 text-brand-400" : "bg-brand-50 text-brand-600"
                    : isDark ? "text-slate-400 hover:bg-slate-800/50 hover:text-white" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                )
              }
            >
              <it.icon className="h-[18px] w-[18px] shrink-0" />
              {!collapsed && <span>{it.label}</span>}
            </NavLink>
          ))}
          <button
            onClick={() => { logout(); window.location.href = "/login"; }}
            className={clsx(
              "w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
              isDark ? "text-slate-400 hover:bg-rose-500/10 hover:text-rose-400" : "text-slate-600 hover:bg-rose-50 hover:text-rose-600",
            )}
          >
            <LogOut className="h-[18px] w-[18px] shrink-0" />
            {!collapsed && <span>{t("logout")}</span>}
          </button>
        </div>
      </nav>

      <button
        onClick={() => setCollapsed(!collapsed)}
        className={`mx-3 mb-4 hidden lg:flex items-center justify-center gap-2 rounded-xl border py-2 text-xs font-medium transition ${
          isDark ? "border-slate-800 bg-slate-900/50 text-slate-400 hover:bg-slate-800" : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
        }`}
      >
        <ChevronLeft className={clsx("h-4 w-4 transition-transform", collapsed && "rotate-180")} />
      </button>
    </>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className={clsx(
        "fixed inset-y-0 left-0 z-40 hidden flex-col border-r transition-all duration-300 lg:flex",
        isDark ? "border-slate-800/60 bg-[#0f1117]" : "border-slate-200 bg-white",
        collapsed ? "w-[76px]" : "w-64",
      )}>
        {sidebarContent}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in" onClick={closeMobile} />
          <aside className={`absolute inset-y-0 left-0 w-72 flex flex-col border-r animate-slide-right ${
            isDark ? "border-slate-800 bg-[#0f1117]" : "border-slate-200 bg-white"
          }`}>
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
