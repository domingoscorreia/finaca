import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Camera, Mail, Shield, Bell, Smartphone, LogOut, Edit3, Receipt, Wallet, TrendingUp, Target } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useLang } from "../context/LanguageContext";
import { useFinance } from "../context/FinanceContext";
import { Card, Button, Input } from "../components/ui";
import { Modal } from "../components/Modal";
import { formatDateShort } from "../lib/format";

export function Profile() {
  const nav = useNavigate();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { t, lang } = useLang();
  const { data, setUser, logout } = useFinance();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(data.user?.name || "");
  const [email, setEmail] = useState(data.user?.email || "");

  const initials = data.user?.name?.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase() || "?";

  const save = () => {
    if (!data.user) return;
    setUser({ ...data.user, name, email });
    setEditing(false);
  };

  const handleLogout = () => {
    if (confirm(t("logout") + "?")) {
      logout();
      nav("/login", { replace: true });
    }
  };

  const stats = [
    { icon: Receipt, label: t("transactions"), value: data.transactions.length, color: "text-brand-500" },
    { icon: Wallet, label: t("goals"), value: data.goals.length, color: "text-violet-500" },
    { icon: TrendingUp, label: t("investments"), value: data.investments.length, color: "text-sky-500" },
    { icon: Target, label: t("budget"), value: data.budgets.length, color: "text-amber-500" },
  ];

  const textPrim = isDark ? "text-white" : "text-slate-900";
  const textSec = isDark ? "text-slate-400" : "text-slate-600";

  return (
    <div className="space-y-5 animate-fade-in max-w-3xl mx-auto">
      <h1 className={`text-2xl font-bold ${textPrim}`}>{t("profile")}</h1>

      {/* Hero */}
      <Card className="overflow-hidden">
        <div className="relative bg-gradient-to-br from-brand-500 via-brand-600 to-emerald-500 p-6">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
          <div className="absolute -bottom-20 -left-10 h-60 w-60 rounded-full bg-white/5" />
          <div className="relative flex items-center gap-5">
            <div className="relative">
              <div className="h-20 w-20 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center text-2xl font-bold text-white">
                {initials}
              </div>
              <button className="absolute -bottom-1 -right-1 h-8 w-8 rounded-full bg-white flex items-center justify-center text-slate-900 shadow-lg">
                <Camera className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1">
              <div className="text-xl font-bold text-white">{data.user?.name || "Guest"}</div>
              <div className="text-sm text-white/80 flex items-center gap-1.5"><Mail className="h-3.5 w-3.5" /> {data.user?.email}</div>
              {data.user?.createdAt && (
                <div className="text-[11px] text-white/60 mt-1">Member since {formatDateShort(data.user.createdAt, lang)}</div>
              )}
            </div>
            <button onClick={() => setEditing(true)} className="h-9 w-9 rounded-lg bg-white/20 hover:bg-white/30 backdrop-blur flex items-center justify-center text-white transition">
              <Edit3 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {stats.map((s, i) => (
          <Card key={i} className="p-4">
            <s.icon className={`h-5 w-5 ${s.color} mb-2`} />
            <div className={`text-xs ${textSec}`}>{s.label}</div>
            <div className={`text-xl font-bold ${textPrim}`}>{s.value}</div>
          </Card>
        ))}
      </div>

      {/* Security */}
      <Card className="p-5">
        <h3 className={`text-base font-semibold mb-4 flex items-center gap-2 ${textPrim}`}>
          <Shield className="h-4 w-4" /> {t("security")}
        </h3>
        <div className="space-y-3 text-sm">
          {[
            { icon: Mail, label: t("email"), value: t("paid"), tone: "emerald" },
            { icon: Smartphone, label: "2FA", value: "Off", tone: "amber" },
            { icon: Bell, label: t("notifications"), value: "On", tone: "emerald" },
          ].map((item, i) => (
            <div key={i} className={`flex items-center justify-between py-2 ${i < 2 ? `border-b ${isDark ? "border-slate-800/50" : "border-slate-100"}` : ""}`}>
              <div className={`flex items-center gap-2 ${textSec}`}><item.icon className="h-4 w-4" /> {item.label}</div>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${item.tone === "emerald" ? "bg-emerald-500/10 text-emerald-500" : "bg-amber-500/10 text-amber-500"}`}>{item.value}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Logout */}
      <Button variant="danger" className="w-full" onClick={handleLogout}>
        <LogOut className="h-4 w-4" />{t("logout")}
      </Button>

      {/* Edit modal */}
      <Modal open={editing} onClose={() => setEditing(false)} title={t("edit")}
        footer={<div className="flex justify-end gap-2"><Button variant="ghost" onClick={() => setEditing(false)}>{t("cancel")}</Button><Button onClick={save}>{t("save")}</Button></div>}>
        <div className="space-y-4">
          <Input label={t("fullName")} value={name} onChange={(e) => setName(e.target.value)} />
          <Input label={t("email")} type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
      </Modal>
    </div>
  );
}
