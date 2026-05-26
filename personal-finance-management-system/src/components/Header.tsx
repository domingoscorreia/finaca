import { useState } from "react";
import { Link } from "react-router-dom";
import { Bell, Moon, Sun, Search, Menu, Check, X } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useFinance } from "../context/FinanceContext";
import { useLang } from "../context/LanguageContext";
import { LanguageSelector } from "./LanguageSelector";

type Props = { onMenuClick: () => void };

export function Header({ onMenuClick }: Props) {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";
  const { data, markRead } = useFinance();
  const { t } = useLang();
  const [notifOpen, setNotifOpen] = useState(false);
  const [search, setSearch] = useState("");
  const unread = data.notifications.filter((n) => !n.read);

  const initials = data.user?.name
    ? data.user.name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase()
    : "?";

  return (
    <header className={`sticky top-0 z-30 flex h-16 items-center gap-3 border-b px-4 backdrop-blur-xl sm:px-6 ${
      isDark ? "border-slate-800/60 bg-[#0a0a0f]/80" : "border-slate-200 bg-white/80"
    }`}>
      <button
        onClick={onMenuClick}
        className={`inline-flex h-9 w-9 items-center justify-center rounded-lg lg:hidden ${
          isDark ? "text-slate-400 hover:bg-slate-800" : "text-slate-600 hover:bg-slate-100"
        }`}
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="relative flex-1 max-w-md hidden sm:block">
        <Search className={`pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 ${isDark ? "text-slate-500" : "text-slate-400"}`} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t("search")}
          className={`w-full rounded-xl border py-2 pl-9 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 ${
            isDark ? "border-slate-800 bg-slate-900/50 text-white" : "border-slate-200 bg-slate-50 text-slate-900"
          }`}
        />
      </div>

      <div className="ml-auto flex items-center gap-1">
        <LanguageSelector />

        <button
          onClick={toggle}
          className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ${isDark ? "text-slate-400 hover:bg-slate-800" : "text-slate-600 hover:bg-slate-100"}`}
          title={isDark ? t("lightMode") : t("darkMode")}
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className={`relative inline-flex h-9 w-9 items-center justify-center rounded-lg ${isDark ? "text-slate-400 hover:bg-slate-800" : "text-slate-600 hover:bg-slate-100"}`}
          >
            <Bell className="h-4 w-4" />
            {unread.length > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-500 px-1 text-[10px] font-bold text-white">
                {unread.length}
              </span>
            )}
          </button>
          {notifOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />
              <div className={`absolute right-0 top-11 z-50 w-80 overflow-hidden rounded-2xl shadow-2xl animate-scale-in ${isDark ? "bg-slate-900 border border-slate-800" : "bg-white border border-slate-200"}`}>
                <div className={`flex items-center justify-between border-b px-4 py-3 ${isDark ? "border-slate-800" : "border-slate-100"}`}>
                  <span className={`text-sm font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>{t("notifications")}</span>
                  <button onClick={() => setNotifOpen(false)} className="text-slate-400 hover:text-slate-200">
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {data.notifications.length === 0 && (
                    <div className="p-8 text-center text-sm text-slate-500">
                      <Bell className="mx-auto h-8 w-8 mb-2 opacity-30" />
                      {t("empty")}
                    </div>
                  )}
                  {data.notifications.map((n) => (
                    <div key={n.id} className={`flex gap-3 border-b px-4 py-3 last:border-0 ${isDark ? "border-slate-800/50" : "border-slate-50"}`}>
                      <div className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
                        n.read ? "bg-slate-700" : n.type === "danger" ? "bg-rose-500" : n.type === "warning" ? "bg-amber-500" : n.type === "success" ? "bg-brand-500" : "bg-brand-400"
                      }`} />
                      <div className="flex-1">
                        <div className={`text-sm font-medium ${isDark ? "text-white" : "text-slate-900"}`}>{n.title}</div>
                        <div className="mt-0.5 text-xs text-slate-500">{n.message}</div>
                        {!n.read && (
                          <button onClick={() => markRead(n.id)} className="mt-2 inline-flex items-center gap-1 text-xs text-brand-500 hover:text-brand-400">
                            <Check className="h-3 w-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        <Link to="/profile" className={`ml-2 flex items-center gap-2 rounded-xl p-1 pr-3 ${isDark ? "hover:bg-slate-800/50" : "hover:bg-slate-50"}`}>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 text-xs font-bold text-white">
            {initials}
          </div>
          <div className="hidden sm:block">
            <div className={`text-xs font-medium ${isDark ? "text-white" : "text-slate-900"}`}>{data.user?.name || "Guest"}</div>
            <div className="text-[10px] text-slate-500">{data.user?.email || ""}</div>
          </div>
        </Link>
      </div>
    </header>
  );
}
