import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Gem, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useLang } from "../context/LanguageContext";
import { useFinance } from "../context/FinanceContext";
import { LanguageSelector } from "../components/LanguageSelector";

export function Login() {
  const nav = useNavigate();
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";
  const { t } = useLang();
  const { setUser } = useFinance();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password) { setError(t("loading")); return; }
    setLoading(true);
    setTimeout(() => {
      const name = email.split("@")[0].split(/[._-]/).map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(" ");
      setUser({ name, email, goals: [], createdAt: new Date().toISOString() });
      localStorage.setItem("finanai:authed", "1");
      setLoading(false);
      nav("/", { replace: true });
    }, 600);
  };

  return (
    <div className={`min-h-screen ${isDark ? "bg-[#0a0a0f]" : "bg-white"}`}>
      <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
        <LanguageSelector />
        <button onClick={toggle} className={`h-9 w-9 rounded-lg flex items-center justify-center ${isDark ? "text-slate-300 hover:bg-slate-800" : "text-slate-600 hover:bg-slate-100"}`}>
          {isDark ? <span className="text-base">☀</span> : <span className="text-base">☾</span>}
        </button>
      </div>

      <div className="mx-auto max-w-md px-6 py-12 lg:py-20">
        <div className="mb-10 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-600 shadow-xl shadow-brand-500/30">
            <Gem className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold">
            <span className="gradient-text">Finan</span><span className={isDark ? "text-white" : "text-slate-900"}>AI</span>
          </h1>
          <p className={`mt-2 text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`}>{t("tagline")}</p>
        </div>

        <div className="mb-6">
          <h2 className={`text-2xl font-bold mb-1 ${isDark ? "text-white" : "text-slate-900"}`}>{t("welcomeBack")}</h2>
          <p className={`text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`}>{t("loginSubtitle")}</p>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <label className="block">
            <span className={`text-xs font-medium mb-1.5 block ${isDark ? "text-slate-400" : "text-slate-600"}`}>{t("email")}</span>
            <div className="relative">
              <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 ${isDark ? "text-slate-500" : "text-slate-400"}`} />
              <input
                type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                className={`w-full rounded-xl py-3.5 pl-10 pr-3 text-sm outline-none transition focus:ring-4 focus:ring-brand-500/10 ${isDark ? "bg-slate-900 border border-slate-800 text-white focus:border-brand-500 placeholder:text-slate-600" : "bg-slate-50 border border-slate-200 text-slate-900 focus:border-brand-500 placeholder:text-slate-400"}`}
              />
            </div>
          </label>

          <label className="block">
            <span className={`text-xs font-medium mb-1.5 block ${isDark ? "text-slate-400" : "text-slate-600"}`}>{t("password")}</span>
            <div className="relative">
              <Lock className={`absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 ${isDark ? "text-slate-500" : "text-slate-400"}`} />
              <input
                type={showPwd ? "text" : "password"} required value={password} onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={`w-full rounded-xl py-3.5 pl-10 pr-10 text-sm outline-none transition focus:ring-4 focus:ring-brand-500/10 ${isDark ? "bg-slate-900 border border-slate-800 text-white focus:border-brand-500 placeholder:text-slate-600" : "bg-slate-50 border border-slate-200 text-slate-900 focus:border-brand-500 placeholder:text-slate-400"}`}
              />
              <button type="button" onClick={() => setShowPwd(!showPwd)} className={`absolute right-3 top-1/2 -translate-y-1/2 ${isDark ? "text-slate-500" : "text-slate-400"}`}>
                {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </label>

          {error && <div className="text-xs text-rose-500">{error}</div>}

          <div className="text-right">
            <a href="#" className="text-xs text-brand-500 hover:text-brand-400">{t("forgotPassword")}</a>
          </div>

          <button type="submit" disabled={loading} className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 text-white font-semibold shadow-lg shadow-brand-500/30 hover:shadow-brand-500/50 transition disabled:opacity-70 active:scale-[0.99]">
            {loading ? t("loading") : t("login")}
          </button>
        </form>

        <div className={`mt-8 text-center text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`}>
          {t("noAccount")}{" "}
          <button onClick={() => nav("/onboarding")} className="text-brand-500 font-semibold hover:text-brand-400">{t("register")}</button>
        </div>
      </div>
    </div>
  );
}
