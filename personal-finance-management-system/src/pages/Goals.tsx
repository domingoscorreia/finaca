import { useState } from "react";
import { Plus, Trash2, Wallet, Home, Plane, Car, Shield, GraduationCap, Sparkles, Heart, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useLang } from "../context/LanguageContext";
import { useFinance } from "../context/FinanceContext";
import { fmtCurrency, daysUntil, formatDateShort } from "../lib/format";
import { Card, Button, Input } from "../components/ui";
import { Modal } from "../components/Modal";
import { CategoryIcon } from "../components/CategoryIcon";
import { EmptyState } from "../components/EmptyState";

const goalIcons = [
  { name: "Home", icon: Home, color: "#8b5cf6" },
  { name: "Plane", icon: Plane, color: "#0ea5e9" },
  { name: "Car", icon: Car, color: "#f59e0b" },
  { name: "Shield", icon: Shield, color: "#10b981" },
  { name: "GraduationCap", icon: GraduationCap, color: "#14b8a6" },
  { name: "Heart", icon: Heart, color: "#ec4899" },
  { name: "Sun", icon: Sun, color: "#eab308" },
  { name: "Sparkles", icon: Sparkles, color: "#a855f7" },
];

export function Goals() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { t, lang } = useLang();
  const { data, addGoal, removeGoal, contributeGoal } = useFinance();

  const [openNew, setOpenNew] = useState(false);
  const [contribTo, setContribTo] = useState<string | null>(null);
  const [contribAmount, setContribAmount] = useState("");

  const [form, setForm] = useState({ name: "", target: "", deadline: "", icon: "Sparkles", color: "#10b981" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.target || !form.deadline) return;
    addGoal({
      name: form.name, icon: form.icon, color: form.color,
      currentValue: 0, targetValue: Number(form.target), deadline: form.deadline,
    });
    setForm({ name: "", target: "", deadline: "", icon: "Sparkles", color: "#10b981" });
    setOpenNew(false);
  };

  const doContrib = () => {
    if (!contribTo || !contribAmount) return;
    contributeGoal(contribTo, Number(contribAmount));
    setContribTo(null);
    setContribAmount("");
  };

  const textPrim = isDark ? "text-white" : "text-slate-900";
  const textSec = isDark ? "text-slate-400" : "text-slate-600";

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className={`text-2xl font-bold ${textPrim}`}>{t("goals")}</h1>
          <p className={`text-sm ${textSec}`}>{data.goals.length} {t("goals").toLowerCase()}</p>
        </div>
        <Button onClick={() => setOpenNew(true)}><Plus className="h-4 w-4" />{t("addGoal")}</Button>
      </div>

      {data.goals.length === 0 ? (
        <Card className="p-12">
          <EmptyState
            icon={Wallet}
            title={t("empty")}
            description={t("addGoal")}
            action={<Button onClick={() => setOpenNew(true)}><Plus className="h-4 w-4" />{t("addGoal")}</Button>}
          />
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.goals.map((g) => {
            const pct = Math.min(100, (g.currentValue / g.targetValue) * 100);
            const dias = daysUntil(g.deadline);
            return (
              <Card key={g.id} className="p-5 group">
                <div className="flex items-start justify-between mb-4">
                  <CategoryIcon icon={g.icon} color={g.color} size="lg" />
                  <button onClick={() => removeGoal(g.id)} className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-rose-500 hover:bg-rose-500/10 transition">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className={`text-base font-semibold mb-1 ${textPrim}`}>{g.name}</div>
                <div className={`text-xs mb-3 ${textSec}`}>{formatDateShort(g.deadline, lang)} · {dias > 0 ? `${dias} ${t("daysLeft")}` : t("overdue")}</div>
                <div className="mb-3">
                  <div className="flex items-end justify-between">
                    <span className={`text-xl font-bold ${textPrim}`}>{fmtCurrency(g.currentValue, lang)}</span>
                    <span className={`text-xs ${textSec}`}>/ {fmtCurrency(g.targetValue, lang)}</span>
                  </div>
                  <div className={`mt-2 h-2 rounded-full overflow-hidden ${isDark ? "bg-slate-800" : "bg-slate-200"}`}>
                    <div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-emerald-500 transition-all duration-1000" style={{ width: `${pct}%` }} />
                  </div>
                  <div className="text-xs text-right mt-1 text-brand-500 font-semibold">{pct.toFixed(0)}%</div>
                </div>
                <Button size="sm" className="w-full" onClick={() => setContribTo(g.id)}>
                  <Plus className="h-3.5 w-3.5" />{t("contribute")}
                </Button>
              </Card>
            );
          })}
        </div>
      )}

      <Modal open={openNew} onClose={() => setOpenNew(false)} title={t("addGoal")}
        footer={
          <div className="flex gap-2 justify-end">
            <Button variant="ghost" onClick={() => setOpenNew(false)}>{t("cancel")}</Button>
            <Button type="submit" form="goal-form">{t("save")}</Button>
          </div>
        }>
        <form id="goal-form" onSubmit={submit} className="space-y-4">
          <Input label={t("goalName")} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <div className="grid grid-cols-2 gap-3">
            <Input label={t("targetValue")} type="number" min="0" step="0.01" value={form.target} onChange={(e) => setForm({ ...form, target: e.target.value })} required />
            <Input label={t("deadline")} type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} required />
          </div>
          <div>
            <label className={`text-xs font-medium mb-2 block ${textSec}`}>{t("category")}</label>
            <div className="grid grid-cols-4 gap-2">
              {goalIcons.map((g) => (
                <button key={g.name} type="button" onClick={() => setForm({ ...form, icon: g.name, color: g.color })}
                  className={`p-3 rounded-xl border-2 transition flex items-center justify-center ${form.icon === g.name ? "border-brand-500 bg-brand-500/5" : isDark ? "border-transparent hover:bg-slate-800/50" : "border-transparent hover:bg-slate-50"}`}>
                  <g.icon className="h-5 w-5" style={{ color: g.color }} />
                </button>
              ))}
            </div>
          </div>
        </form>
      </Modal>

      <Modal open={!!contribTo} onClose={() => setContribTo(null)} title={t("contribute")}
        footer={
          <div className="flex gap-2 justify-end">
            <Button variant="ghost" onClick={() => setContribTo(null)}>{t("cancel")}</Button>
            <Button onClick={doContrib}>{t("save")}</Button>
          </div>
        }>
        <Input label={t("amount")} type="number" min="0" step="0.01" value={contribAmount} onChange={(e) => setContribAmount(e.target.value)} autoFocus />
      </Modal>
    </div>
  );
}
