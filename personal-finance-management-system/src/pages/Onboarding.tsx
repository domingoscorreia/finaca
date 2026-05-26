import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Gem, Home, Plane, Car, Shield, TrendingUp, Users, Mail, Check, ChevronLeft, Eye, EyeOff, Delete } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useLang } from "../context/LanguageContext";
import { useFinance } from "../context/FinanceContext";
import { LanguageSelector } from "../components/LanguageSelector";

export function Onboarding() {
  const nav = useNavigate();
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";
  const { t } = useLang();
  const { setUser, pushNotification } = useFinance();
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(true);
  const [pin, setPin] = useState("");

  const objectives = [
    { id: "house", icon: Home, label: t("goalHouse"), color: "#8b5cf6" },
    { id: "travel", icon: Plane, label: t("goalTravel"), color: "#0ea5e9" },
    { id: "car", icon: Car, label: t("goalCar"), color: "#f59e0b" },
    { id: "emergency", icon: Shield, label: t("goalEmergency"), color: "#10b981" },
    { id: "retirement", icon: Users, label: t("goalRetirement"), color: "#ec4899" },
    { id: "invest", icon: TrendingUp, label: t("goalInvest"), color: "#6366f1" },
  ];

  const toggleObj = (id: string) => {
    if (selected.includes(id)) setSelected(selected.filter((x) => x !== id));
    else if (selected.length < 3) setSelected([...selected, id]);
  };

  const completeOnboarding = () => {
    setUser({ name, email, goals: selected, createdAt: new Date().toISOString() });
    pushNotification({
      title: t("welcomeNotif"),
      message: t("welcomeNotifMsg"),
      type: "success",
    });
    localStorage.setItem("finanai:authed", "1");
    localStorage.setItem("finanai:onboarded", "1");
    nav("/", { replace: true });
  };

  const StepProgress = ({ current, total }: { current: number; total: number }) => (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} className={`h-1 rounded-full transition-all ${
          i <= current ? "bg-brand-500 w-8" : isDark ? "bg-slate-800 w-4" : "bg-slate-200 w-4"
        }`} />
      ))}
    </div>
  );

  const containerClasses = `min-h-screen ${isDark ? "bg-[#0a0a0f]" : "bg-white"}`;
  const textPrim = isDark ? "text-white" : "text-slate-900";
  const textSec = isDark ? "text-slate-400" : "text-slate-600";

  return (
    <div className={containerClasses}>
      <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
        <LanguageSelector />
        <button onClick={toggle} className={`h-9 w-9 rounded-lg flex items-center justify-center ${isDark ? "text-slate-300 hover:bg-slate-800" : "text-slate-600 hover:bg-slate-100"}`}>
          {isDark ? <span className="text-base">☀</span> : <span className="text-base">☾</span>}
        </button>
      </div>

      <div className="mx-auto max-w-md px-6 min-h-screen flex flex-col">
        {/* STEP 0: Welcome */}
        {step === 0 && (
          <div className="flex-1 flex flex-col items-center justify-center animate-fade-in">
            <div className="mb-8 animate-fade-in">
              <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-brand-400 to-brand-600 shadow-2xl shadow-brand-500/40">
                <Gem className="h-12 w-12 text-white" />
              </div>
            </div>
            <h1 className={`text-4xl font-bold mb-3 text-center ${textPrim}`}>
              <span className="gradient-text">Finan</span>AI
            </h1>
            <p className={`text-base text-center max-w-xs mb-12 ${textSec}`}>{t("tagline")}</p>
            <button onClick={() => setStep(1)} className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 text-white font-semibold shadow-xl shadow-brand-500/30 mb-3 active:scale-[0.99] transition">
              {t("register")}
            </button>
            <button onClick={() => nav("/login")} className={`w-full py-4 rounded-xl border font-semibold transition ${isDark ? "border-slate-800 text-white hover:bg-slate-900" : "border-slate-200 text-slate-900 hover:bg-slate-50"}`}>
              {t("login")}
            </button>
            <p className={`mt-8 text-[11px] text-center ${isDark ? "text-slate-600" : "text-slate-400"}`}>{t("acceptTerms")}</p>
          </div>
        )}

        {/* STEP 1: Goals */}
        {step === 1 && (
          <div className="py-12 animate-fade-in flex flex-col flex-1">
            <div className="flex items-center justify-between mb-8">
              <button onClick={() => setStep(0)} className={`p-2 rounded-lg ${isDark ? "text-slate-400 hover:bg-slate-800" : "text-slate-600 hover:bg-slate-100"}`}>
                <ChevronLeft className="h-5 w-5" />
              </button>
              <StepProgress current={0} total={4} />
              <div className="w-9" />
            </div>
            <h2 className={`text-2xl font-bold mb-2 ${textPrim}`}>{t("onbGoalsTitle")}</h2>
            <p className={`text-sm mb-6 ${textSec}`}>{t("onbGoalsSub")}</p>
            <div className="grid grid-cols-2 gap-3 flex-1">
              {objectives.map((o) => {
                const isActive = selected.includes(o.id);
                return (
                  <button key={o.id} onClick={() => toggleObj(o.id)} className={`relative p-4 rounded-2xl border text-left transition-all ${
                    isActive ? "border-brand-500 bg-brand-500/10" : isDark ? "border-slate-800 bg-slate-900/50 hover:bg-slate-900" : "border-slate-200 bg-white hover:bg-slate-50"
                  }`}>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl mb-3" style={{ background: o.color + "22", color: o.color }}>
                      <o.icon className="h-5 w-5" />
                    </div>
                    <div className={`text-sm font-medium ${textPrim}`}>{o.label}</div>
                    {isActive && (
                      <div className="absolute top-3 right-3 h-5 w-5 rounded-full bg-brand-500 flex items-center justify-center">
                        <Check className="h-3 w-3 text-white" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
            <button onClick={() => selected.length > 0 && setStep(2)} disabled={selected.length === 0}
              className="mt-6 w-full py-4 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 text-white font-semibold disabled:opacity-40 active:scale-[0.99] transition">
              {t("continue")}
            </button>
          </div>
        )}

        {/* STEP 2: Account */}
        {step === 2 && (
          <div className="py-12 animate-fade-in flex flex-col flex-1">
            <div className="flex items-center justify-between mb-8">
              <button onClick={() => setStep(1)} className={`p-2 rounded-lg ${isDark ? "text-slate-400 hover:bg-slate-800" : "text-slate-600 hover:bg-slate-100"}`}>
                <ChevronLeft className="h-5 w-5" />
              </button>
              <StepProgress current={1} total={4} />
              <div className="w-9" />
            </div>
            <h2 className={`text-2xl font-bold mb-2 ${textPrim}`}>{t("onbCreateAccount")}</h2>
            <p className={`text-sm mb-6 ${textSec}`}>{t("onbCreateSub")}</p>
            <div className="space-y-4 flex-1">
              <label className="block">
                <span className={`text-xs font-medium mb-1.5 block ${textSec}`}>{t("fullName")}</span>
                <input value={name} onChange={(e) => setName(e.target.value)} className={`w-full rounded-xl py-3.5 px-4 text-sm outline-none transition focus:ring-4 focus:ring-brand-500/10 ${isDark ? "bg-slate-900 border border-slate-800 text-white focus:border-brand-500" : "bg-slate-50 border border-slate-200 text-slate-900 focus:border-brand-500"}`} />
              </label>
              <label className="block">
                <span className={`text-xs font-medium mb-1.5 block ${textSec}`}>{t("email")}</span>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={`w-full rounded-xl py-3.5 px-4 text-sm outline-none transition focus:ring-4 focus:ring-brand-500/10 ${isDark ? "bg-slate-900 border border-slate-800 text-white focus:border-brand-500" : "bg-slate-50 border border-slate-200 text-slate-900 focus:border-brand-500"}`} />
              </label>
              <label className="block">
                <span className={`text-xs font-medium mb-1.5 block ${textSec}`}>{t("password")}</span>
                <div className="relative">
                  <input type={showPwd ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className={`w-full rounded-xl py-3.5 px-4 pr-10 text-sm outline-none transition focus:ring-4 focus:ring-brand-500/10 ${isDark ? "bg-slate-900 border border-slate-800 text-white focus:border-brand-500 placeholder:text-slate-600" : "bg-slate-50 border border-slate-200 text-slate-900 focus:border-brand-500 placeholder:text-slate-400"}`} />
                  <button type="button" onClick={() => setShowPwd(!showPwd)} className={`absolute right-3 top-1/2 -translate-y-1/2 ${isDark ? "text-slate-500" : "text-slate-400"}`}>
                    {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </label>
              <label className="flex items-start gap-2 mt-4">
                <input type="checkbox" checked={acceptTerms} onChange={(e) => setAcceptTerms(e.target.checked)} className="mt-1 h-4 w-4 rounded text-brand-500" />
                <span className={`text-xs ${textSec}`}>{t("acceptTerms")}</span>
              </label>
            </div>
            <button onClick={() => name && email && password && acceptTerms && setStep(3)} disabled={!name || !email || !password || !acceptTerms}
              className="mt-6 w-full py-4 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 text-white font-semibold disabled:opacity-40 active:scale-[0.99] transition">
              {t("register")}
            </button>
          </div>
        )}

        {/* STEP 3: Verify Email */}
        {step === 3 && (
          <div className="py-12 animate-fade-in flex flex-col flex-1">
            <div className="flex items-center justify-between mb-8">
              <button onClick={() => setStep(2)} className={`p-2 rounded-lg ${isDark ? "text-slate-400 hover:bg-slate-800" : "text-slate-600 hover:bg-slate-100"}`}>
                <ChevronLeft className="h-5 w-5" />
              </button>
              <StepProgress current={2} total={4} />
              <div className="w-9" />
            </div>
            <div className="flex-1 flex flex-col items-center justify-center">
              <div className="relative mb-8">
                <div className="flex h-28 w-28 items-center justify-center rounded-3xl bg-gradient-to-br from-brand-500/20 to-emerald-500/20">
                  <Mail className="h-14 w-14 text-brand-500" />
                </div>
                <div className="absolute -bottom-2 -right-2 h-9 w-9 rounded-full bg-brand-500 flex items-center justify-center shadow-lg">
                  <Check className="h-5 w-5 text-white" />
                </div>
              </div>
              <h2 className={`text-2xl font-bold mb-2 text-center ${textPrim}`}>{t("onbVerifyEmail")}</h2>
              <p className={`text-sm text-center mb-6 max-w-xs ${textSec}`}>
                {t("onbVerifySub")}<br />
                <span className="text-brand-500 font-medium mt-1 block">{email}</span>
              </p>
            </div>
            <button onClick={() => setStep(4)} className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 text-white font-semibold active:scale-[0.99] transition">
              {t("continue")}
            </button>
            <button className="mt-4 text-sm text-brand-500 mx-auto">{t("resendEmail")}</button>
          </div>
        )}

        {/* STEP 4: PIN */}
        {step === 4 && (
          <div className="py-12 animate-fade-in flex flex-col flex-1">
            <div className="flex items-center justify-between mb-8">
              <button onClick={() => setStep(3)} className={`p-2 rounded-lg ${isDark ? "text-slate-400 hover:bg-slate-800" : "text-slate-600 hover:bg-slate-100"}`}>
                <ChevronLeft className="h-5 w-5" />
              </button>
              <StepProgress current={3} total={4} />
              <div className="w-9" />
            </div>
            <div className="flex-1 flex flex-col items-center">
              <h2 className={`text-2xl font-bold mb-2 text-center ${textPrim}`}>{t("onbPinTitle")}</h2>
              <p className={`text-sm mb-8 ${textSec}`}>{t("onbPinSub")}</p>
              <div className="flex gap-3 mb-12">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className={`h-3 w-3 rounded-full transition-all ${i < pin.length ? "bg-brand-500 scale-125" : isDark ? "bg-slate-800" : "bg-slate-200"}`} />
                ))}
              </div>
              <div className="grid grid-cols-3 gap-3 max-w-[280px] w-full">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                  <button key={n} onClick={() => pin.length < 6 && setPin(pin + n)} className={`h-16 rounded-2xl text-xl font-medium transition active:scale-95 ${isDark ? "bg-slate-900 text-white hover:bg-slate-800 border border-slate-800" : "bg-slate-50 text-slate-900 hover:bg-slate-100 border border-slate-200"}`}>
                    {n}
                  </button>
                ))}
                <div />
                <button onClick={() => pin.length < 6 && setPin(pin + "0")} className={`h-16 rounded-2xl text-xl font-medium transition active:scale-95 ${isDark ? "bg-slate-900 text-white hover:bg-slate-800 border border-slate-800" : "bg-slate-50 text-slate-900 hover:bg-slate-100 border border-slate-200"}`}>0</button>
                <button onClick={() => setPin(pin.slice(0, -1))} className={`h-16 rounded-2xl flex items-center justify-center transition active:scale-95 ${isDark ? "text-slate-400 hover:bg-slate-800" : "text-slate-600 hover:bg-slate-100"}`}>
                  <Delete className="h-5 w-5" />
                </button>
              </div>
            </div>
            <button onClick={() => pin.length === 6 && completeOnboarding()} disabled={pin.length !== 6}
              className="mt-6 w-full py-4 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 text-white font-semibold disabled:opacity-40 active:scale-[0.99] transition">
              {t("finish")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
