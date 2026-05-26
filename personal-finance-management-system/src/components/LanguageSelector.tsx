import { useState } from "react";
import { Globe, Check } from "lucide-react";
import { useLang } from "../context/LanguageContext";
import { languages } from "../lib/i18n";
import { useTheme } from "../context/ThemeContext";

export function LanguageSelector() {
  const { lang, setLang } = useLang();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [open, setOpen] = useState(false);
  const current = languages.find((l) => l.code === lang);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={`inline-flex h-9 items-center gap-2 rounded-lg px-2.5 text-xs font-medium transition ${isDark ? "text-slate-300 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100"}`}
        title="Language"
      >
        <Globe className="h-4 w-4" />
        <span className="uppercase">{current?.code}</span>
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className={`absolute right-0 top-10 z-50 w-44 overflow-hidden rounded-xl shadow-xl animate-scale-in ${isDark ? "bg-slate-900 border border-slate-800" : "bg-white border border-slate-200"}`}>
            {languages.map((l) => (
              <button
                key={l.code}
                onClick={() => { setLang(l.code); setOpen(false); }}
                className={`flex w-full items-center gap-3 px-3 py-2.5 text-sm transition ${
                  lang === l.code
                    ? isDark ? "bg-brand-500/10 text-brand-400" : "bg-brand-50 text-brand-600"
                    : isDark ? "text-slate-300 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <span className="text-base">{l.flag}</span>
                <span className="flex-1 text-left">{l.label}</span>
                {lang === l.code && <Check className="h-3.5 w-3.5" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
