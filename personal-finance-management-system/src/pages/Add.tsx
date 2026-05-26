import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowDownRight, ArrowUpRight, ArrowLeftRight, TrendingUp, Target, ChevronLeft,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useLang } from "../context/LanguageContext";
import { useFinance } from "../context/FinanceContext";
import { todayISO } from "../lib/format";
import { Card, Button, Input, Select } from "../components/ui";
import { CategoryIcon } from "../components/CategoryIcon";

export function AddTransaction() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { t } = useLang();
  const nav = useNavigate();
  const { data, addTransaction } = useFinance();

  const [step, setStep] = useState<"type" | "form">("type");
  const [type, setType] = useState<"income" | "expense">("expense");
  const [form, setForm] = useState({
    categoryId: "",
    description: "",
    amount: "",
    date: todayISO(),
    paymentMethod: "credit",
    recurring: false,
  });

  const options = [
    { type: "income" as const, label: t("typeIncome"), desc: t("incomeDesc"), color: "from-emerald-500 to-emerald-600", icon: ArrowDownRight },
    { type: "expense" as const, label: t("typeExpense"), desc: t("expenseDesc"), color: "from-rose-500 to-rose-600", icon: ArrowUpRight },
    { type: "transfer" as const, label: t("typeTransfer"), desc: t("transferDesc"), color: "from-sky-500 to-sky-600", icon: ArrowLeftRight },
    { type: "investment" as const, label: t("typeInvestment"), desc: t("investmentDesc"), color: "from-violet-500 to-violet-600", icon: TrendingUp },
    { type: "goal" as const, label: t("typeGoal"), desc: t("goalDesc"), color: "from-amber-500 to-amber-600", icon: Target },
  ];

  const cats = data.categories.filter((c) => c.type === type);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.description || !form.amount || !form.categoryId) return;
    addTransaction({
      type, categoryId: form.categoryId, description: form.description,
      amount: Number(form.amount), date: form.date,
      paymentMethod: form.paymentMethod, recurring: form.recurring,
      status: "paid",
    });
    nav("/transactions");
  };

  const selectType = (tp: "income" | "expense" | "transfer" | "investment" | "goal") => {
    // For demo purposes treat transfer/investment/goal as expense for now
    setType(tp === "income" ? "income" : "expense");
    setForm((f) => ({ ...f, categoryId: data.categories.find((c) => c.type === (tp === "income" ? "income" : "expense"))?.id || "" }));
    setStep("form");
  };

  const textPrim = isDark ? "text-white" : "text-slate-900";
  const textSec = isDark ? "text-slate-400" : "text-slate-600";

  if (step === "type") {
    return (
      <div className="space-y-5 animate-fade-in max-w-2xl mx-auto">
        <div className="flex items-center gap-3">
          <button onClick={() => nav(-1)} className={`p-2 rounded-lg ${isDark ? "text-slate-400 hover:bg-slate-800" : "text-slate-600 hover:bg-slate-100"}`}>
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className={`text-2xl font-bold ${textPrim}`}>{t("add")}</h1>
            <p className={`text-sm ${textSec}`}>{t("whatToAdd")}</p>
          </div>
        </div>

        <div className="space-y-3">
          {options.map((op) => (
            <button key={op.type} onClick={() => selectType(op.type)}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl transition active:scale-[0.99] ${
                isDark ? "bg-slate-900/60 hover:bg-slate-900 border border-slate-800/60" : "bg-white hover:bg-slate-50 border border-slate-200 shadow-sm"
              }`}>
              <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${op.color} flex items-center justify-center shadow-lg`}>
                <op.icon className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1 text-left">
                <div className={`text-sm font-semibold ${textPrim}`}>{op.label}</div>
                <div className={`text-xs ${textSec}`}>{op.desc}</div>
              </div>
              <ChevronLeft className={`h-5 w-5 rotate-180 ${textSec}`} />
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5 animate-fade-in max-w-xl mx-auto">
      <div className="flex items-center gap-3">
        <button onClick={() => setStep("type")} className={`p-2 rounded-lg ${isDark ? "text-slate-400 hover:bg-slate-800" : "text-slate-600 hover:bg-slate-100"}`}>
          <ChevronLeft className="h-5 w-5" />
        </button>
        <h1 className={`text-2xl font-bold ${textPrim}`}>
          {type === "income" ? t("typeIncome") : t("typeExpense")}
        </h1>
      </div>

      <Card className="p-5">
        <form onSubmit={submit} className="space-y-4">
          {/* Category grid */}
          <div>
            <label className={`text-xs font-medium mb-2 block ${textSec}`}>{t("category")}</label>
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
              {cats.map((c) => (
                <button key={c.id} type="button" onClick={() => setForm({ ...form, categoryId: c.id })}
                  className={`flex flex-col items-center gap-1.5 p-2.5 rounded-xl border-2 transition ${
                    form.categoryId === c.id ? "border-brand-500 bg-brand-500/5" : isDark ? "border-transparent hover:bg-slate-800/50" : "border-transparent hover:bg-slate-50"
                  }`}>
                  <CategoryIcon icon={c.icon} color={c.color} size="sm" />
                  <span className={`text-[10px] truncate w-full text-center ${textPrim}`}>{t(c.nameKey as never)}</span>
                </button>
              ))}
            </div>
          </div>

          <Input label={t("description")} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Ex: Almoço" required />

          <div className="grid grid-cols-2 gap-3">
            <Input label={t("amount")} type="number" step="0.01" min="0" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} placeholder="0,00" required />
            <Input label={t("date")} type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
          </div>

          <Select label={t("paymentMethod")} value={form.paymentMethod} onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}>
            <option value="credit">Cartão de Crédito</option>
            <option value="debit">Cartão de Débito</option>
            <option value="pix">PIX</option>
            <option value="cash">Dinheiro</option>
            <option value="transfer">Transferência</option>
          </Select>

          <div className={`flex items-center justify-between p-3.5 rounded-xl ${isDark ? "bg-slate-800/50" : "bg-slate-50"}`}>
            <div>
              <div className={`text-sm font-medium ${textPrim}`}>{t("recurring")}</div>
              <div className={`text-xs ${textSec}`}>{t("repeatMonthly")}</div>
            </div>
            <button type="button" onClick={() => setForm({ ...form, recurring: !form.recurring })}
              className={`relative h-6 w-11 rounded-full transition ${form.recurring ? "bg-brand-500" : isDark ? "bg-slate-700" : "bg-slate-300"}`}>
              <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${form.recurring ? "left-[22px]" : "left-0.5"}`} />
            </button>
          </div>

          <div className="flex gap-3 pt-2">
            <Button variant="ghost" onClick={() => nav(-1)} type="button" className="flex-1">{t("cancel")}</Button>
            <Button type="submit" className="flex-1">{type === "income" ? t("saveIncome") : t("saveExpense")}</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
