import { useMemo, useState } from "react";
import { Target, AlertCircle, TrendingUp, Edit3 } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useLang } from "../context/LanguageContext";
import { useFinance } from "../context/FinanceContext";
import { fmtCurrency, monthKey } from "../lib/format";
import { Card, Button, Input } from "../components/ui";
import { Modal } from "../components/Modal";
import { CategoryIcon } from "../components/CategoryIcon";
import { EmptyState } from "../components/EmptyState";

export function Budget() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { t, lang } = useLang();
  const { data, setBudget } = useFinance();
  const [editing, setEditing] = useState<{ catId: string; current: number } | null>(null);
  const [newLimit, setNewLimit] = useState("");

  const mk = monthKey(0);
  const expCats = data.categories.filter((c) => c.type === "expense");

  const spent = useMemo(() => {
    const map = new Map<string, number>();
    data.transactions.filter((t) => t.type === "expense" && t.date.startsWith(mk) && t.status !== "pending")
      .forEach((t) => map.set(t.categoryId, (map.get(t.categoryId) ?? 0) + t.amount));
    return map;
  }, [data.transactions, mk]);

  const rows = expCats.map((cat) => {
    const budget = data.budgets.find((b) => b.categoryId === cat.id && b.monthRef === mk);
    const used = spent.get(cat.id) ?? 0;
    return { cat, limit: budget?.limit ?? 0, used, pct: budget ? (used / budget.limit) * 100 : 0 };
  });

  const totalLimit = rows.reduce((s, r) => s + r.limit, 0);
  const totalSpent = rows.reduce((s, r) => s + r.used, 0);
  const totalPct = totalLimit > 0 ? (totalSpent / totalLimit) * 100 : 0;
  const circ = 2 * Math.PI * 36;
  const offset = circ - (Math.min(totalPct, 100) / 100) * circ;

  const save = () => {
    if (!editing || !newLimit) return;
    setBudget({ categoryId: editing.catId, limit: Number(newLimit), monthRef: mk });
    setEditing(null);
    setNewLimit("");
  };

  const openEdit = (catId: string, current: number) => {
    setEditing({ catId, current });
    setNewLimit(current > 0 ? String(current) : "");
  };

  const textPrim = isDark ? "text-white" : "text-slate-900";
  const textSec = isDark ? "text-slate-400" : "text-slate-600";

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className={`text-2xl font-bold ${textPrim}`}>{t("budget")}</h1>
        <p className={`text-sm ${textSec}`}>{t("monthly")} · {t("byCategory")}</p>
      </div>

      {totalLimit === 0 ? (
        <Card className="p-12">
          <EmptyState
            icon={Target}
            title={t("empty")}
            description={t("setBudget")}
          />
        </Card>
      ) : (
        <>
          {/* Hero ring */}
          <Card className="p-6 relative overflow-hidden">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-500/5" />
            <div className="relative flex flex-col sm:flex-row items-center gap-6">
              <div className="relative shrink-0">
                <svg width="120" height="120" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="36" fill="none" stroke={isDark ? "#1e293b" : "#e2e8f0"} strokeWidth="10" />
                  <circle cx="60" cy="60" r="36" fill="none"
                    stroke={totalPct > 100 ? "#ef4444" : totalPct > 80 ? "#f59e0b" : "#10b981"}
                    strokeWidth="10" strokeLinecap="round"
                    strokeDasharray={circ} strokeDashoffset={offset}
                    transform="rotate(-90 60 60)"
                    style={{ transition: "stroke-dashoffset 1.5s ease-out" }} />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className={`text-2xl font-bold ${textPrim}`}>{totalPct.toFixed(0)}%</span>
                  <span className={`text-[10px] ${textSec}`}>{t("spent")}</span>
                </div>
              </div>
              <div className="flex-1 grid grid-cols-3 gap-4 w-full">
                <div>
                  <div className={`text-xs ${textSec}`}>{t("totalLimit")}</div>
                  <div className={`text-lg font-bold ${textPrim}`}>{fmtCurrency(totalLimit, lang)}</div>
                </div>
                <div>
                  <div className={`text-xs ${textSec}`}>{t("spent")}</div>
                  <div className={`text-lg font-bold text-rose-500`}>{fmtCurrency(totalSpent, lang)}</div>
                </div>
                <div>
                  <div className={`text-xs ${textSec}`}>{t("available")}</div>
                  <div className={`text-lg font-bold text-emerald-500`}>{fmtCurrency(totalLimit - totalSpent, lang)}</div>
                </div>
              </div>
            </div>
          </Card>
        </>
      )}

      {/* Categories */}
      <div className="space-y-3">
        {rows.map((r) => {
          const over = r.limit > 0 && r.used > r.limit;
          const warn = r.pct >= 80 && r.pct <= 100;
          return (
            <Card key={r.cat.id} className="p-4">
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-3 min-w-0">
                  <CategoryIcon icon={r.cat.icon} color={r.cat.color} size="md" />
                  <div className="min-w-0">
                    <div className={`text-sm font-semibold ${textPrim}`}>{t(r.cat.nameKey as never)}</div>
                    <div className={`text-xs ${textSec}`}>
                      {fmtCurrency(r.used, lang)} {r.limit > 0 && `/ ${fmtCurrency(r.limit, lang)}`}
                    </div>
                  </div>
                </div>
                <button onClick={() => openEdit(r.cat.id, r.limit)}
                  className={`p-2 rounded-lg ${isDark ? "text-slate-400 hover:bg-slate-800" : "text-slate-500 hover:bg-slate-100"}`}>
                  <Edit3 className="h-4 w-4" />
                </button>
              </div>
              {r.limit > 0 ? (
                <>
                  <div className={`h-2 rounded-full overflow-hidden ${isDark ? "bg-slate-800" : "bg-slate-200"}`}>
                    <div className={`h-full rounded-full transition-all duration-1000 ${over ? "bg-rose-500" : warn ? "bg-amber-500" : ""}`}
                      style={{ width: `${Math.min(r.pct, 100)}%`, background: !over && !warn ? r.cat.color : undefined }} />
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-xs">
                    <span className={textSec}>{r.pct.toFixed(0)}%</span>
                    {over ? <span className="flex items-center gap-1 text-rose-500"><AlertCircle className="h-3 w-3" />{t("overBudget")}</span>
                      : warn ? <span className="text-amber-500">{t("nearLimit")}</span>
                      : <span className="flex items-center gap-1 text-emerald-500"><TrendingUp className="h-3 w-3" />{fmtCurrency(r.limit - r.used, lang)}</span>}
                  </div>
                </>
              ) : (
                <div className={`text-xs ${textSec}`}>{t("setBudget")}</div>
              )}
            </Card>
          );
        })}
      </div>

      <Modal open={!!editing} onClose={() => setEditing(null)} title={t("setBudget")}
        footer={
          <div className="flex gap-2 justify-end">
            <Button variant="ghost" onClick={() => setEditing(null)}>{t("cancel")}</Button>
            <Button onClick={save}>{t("save")}</Button>
          </div>
        }>
        <Input label={t("amount")} type="number" min="0" step="0.01" value={newLimit} onChange={(e) => setNewLimit(e.target.value)} autoFocus />
      </Modal>
    </div>
  );
}
