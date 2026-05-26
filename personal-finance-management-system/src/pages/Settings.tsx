import { Moon, Sun, Bell, Shield, Database, Download, Globe, Trash2, Sparkles } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useLang } from "../context/LanguageContext";
import { useFinance } from "../context/FinanceContext";
import { languages } from "../lib/i18n";
import { Card, Button } from "../components/ui";

export function Settings() {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";
  const { t, lang, setLang } = useLang();
  const { data, loadDemo, resetData } = useFinance();

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `finanai-backup-${new Date().toISOString().slice(0, 10)}.json`; a.click();
    URL.revokeObjectURL(url);
  };

  const textPrim = isDark ? "text-white" : "text-slate-900";
  const textSec = isDark ? "text-slate-400" : "text-slate-600";

  return (
    <div className="space-y-5 animate-fade-in max-w-3xl mx-auto">
      <div>
        <h1 className={`text-2xl font-bold ${textPrim}`}>{t("settings")}</h1>
        <p className={`text-sm ${textSec}`}>{t("aboutApp")}</p>
      </div>

      {/* Appearance */}
      <Card className="p-5">
        <h3 className={`text-base font-semibold mb-4 ${textPrim}`}>{t("appearance")}</h3>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${isDark ? "bg-slate-800" : "bg-slate-100"}`}>
              {isDark ? <Moon className="h-5 w-5 text-slate-400" /> : <Sun className="h-5 w-5 text-amber-500" />}
            </div>
            <div>
              <div className={`text-sm font-medium ${textPrim}`}>{isDark ? t("darkMode") : t("lightMode")}</div>
              <div className={`text-xs ${textSec}`}>{t("appearance")}</div>
            </div>
          </div>
          <button onClick={toggle} className={`relative h-6 w-11 rounded-full transition ${isDark ? "bg-brand-500" : "bg-slate-300"}`}>
            <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${isDark ? "left-[22px]" : "left-0.5"}`} />
          </button>
        </div>
      </Card>

      {/* Language */}
      <Card className="p-5">
        <h3 className={`text-base font-semibold mb-4 flex items-center gap-2 ${textPrim}`}><Globe className="h-4 w-4" />{t("language")}</h3>
        <div className="grid grid-cols-3 gap-2">
          {languages.map((l) => (
            <button key={l.code} onClick={() => setLang(l.code)}
              className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition ${
                lang === l.code ? "border-brand-500 bg-brand-500/5" : isDark ? "border-slate-800 hover:bg-slate-800/30" : "border-slate-200 hover:bg-slate-50"
              }`}>
              <span className="text-2xl">{l.flag}</span>
              <span className={`text-xs font-medium ${textPrim}`}>{l.label}</span>
            </button>
          ))}
        </div>
      </Card>

      {/* Notifications & Security */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className={`h-10 w-10 rounded-xl bg-brand-500/10 flex items-center justify-center`}>
              <Bell className="h-5 w-5 text-brand-500" />
            </div>
            <div>
              <div className={`text-sm font-semibold ${textPrim}`}>{t("notifications")}</div>
              <div className={`text-xs ${textSec}`}>{data.notifications.length} {t("notifications").toLowerCase()}</div>
            </div>
          </div>
        </Card>
        <Card className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className={`h-10 w-10 rounded-xl bg-emerald-500/10 flex items-center justify-center`}>
              <Shield className="h-5 w-5 text-emerald-500" />
            </div>
            <div>
              <div className={`text-sm font-semibold ${textPrim}`}>{t("security")}</div>
              <div className={`text-xs ${textSec}`}>{t("welcomeNotif")}</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Data */}
      <Card className="p-5">
        <h3 className={`text-base font-semibold mb-4 flex items-center gap-2 ${textPrim}`}><Database className="h-4 w-4" />{t("data")}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <Button variant="outline" onClick={exportJSON}><Download className="h-4 w-4" />{t("exportData")}</Button>
          <Button variant="outline" onClick={() => { if (confirm(t("loadDemo") + "?")) loadDemo(); }}><Sparkles className="h-4 w-4" />{t("loadDemo")}</Button>
          <Button variant="outline" onClick={() => { if (confirm(t("clearData") + "?")) resetData(); }}><Trash2 className="h-4 w-4" />{t("clearData")}</Button>
        </div>
      </Card>

      {/* About */}
      <Card className="p-5">
        <h3 className={`text-base font-semibold mb-2 ${textPrim}`}>{t("aboutApp")}</h3>
        <p className={`text-sm mb-4 ${textSec}`}>FinanAI · {t("tagline")}</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className={`rounded-xl p-3 ${isDark ? "bg-slate-800/50" : "bg-slate-50"}`}>
            <div className={textSec}>{t("version")}</div>
            <div className={`font-semibold ${textPrim}`}>3.0.0</div>
          </div>
          <div className={`rounded-xl p-3 ${isDark ? "bg-slate-800/50" : "bg-slate-50"}`}>
            <div className={textSec}>{t("transactions")}</div>
            <div className={`font-semibold ${textPrim}`}>{data.transactions.length}</div>
          </div>
          <div className={`rounded-xl p-3 ${isDark ? "bg-slate-800/50" : "bg-slate-50"}`}>
            <div className={textSec}>{t("categories")}</div>
            <div className={`font-semibold ${textPrim}`}>{data.categories.length}</div>
          </div>
          <div className={`rounded-xl p-3 ${isDark ? "bg-slate-800/50" : "bg-slate-50"}`}>
            <div className={textSec}>{t("goals")}</div>
            <div className={`font-semibold ${textPrim}`}>{data.goals.length}</div>
          </div>
        </div>
      </Card>
    </div>
  );
}
