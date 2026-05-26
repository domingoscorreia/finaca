import { useState, useMemo } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Pie, PieChart, Cell, Area, AreaChart } from "recharts";
import { FileDown, FileText, FileSpreadsheet } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useLang } from "../context/LanguageContext";
import { useFinance } from "../context/FinanceContext";
import { fmtCurrency, monthKey, monthLabel } from "../lib/format";
import { Card, Button } from "../components/ui";

export function Reports() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { t, lang } = useLang();
  const { data } = useFinance();
  const [tab, setTab] = useState<"summary" | "categories" | "cashflow">("summary");

  const monthly12 = useMemo(() => Array.from({ length: 12 }, (_, i) => {
    const m = 11 - i;
    const mk = monthKey(m);
    const income = data.transactions.filter((t) => t.type === "income" && t.date.startsWith(mk)).reduce((s, t) => s + t.amount, 0);
    const expenses = data.transactions.filter((t) => t.type === "expense" && t.date.startsWith(mk) && t.status !== "pending").reduce((s, t) => s + t.amount, 0);
    return { month: monthLabel(mk, lang), monthKey: mk, income, expenses, savings: income - expenses };
  }), [data.transactions, lang]);

  const categoriesPie = useMemo(() => {
    const map = new Map<string, number>();
    data.transactions.filter((t) => t.type === "expense" && t.status !== "pending")
      .forEach((t) => map.set(t.categoryId, (map.get(t.categoryId) ?? 0) + t.amount));
    return Array.from(map.entries())
      .map(([cid, value]) => {
        const cat = data.categories.find((c) => c.id === cid);
        return { name: cat ? t(cat.nameKey as never) : "?", value, color: cat?.color ?? "#64748b" };
      })
      .sort((a, b) => b.value - a.value);
  }, [data.transactions, data.categories, t]);

  const totalIncome = monthly12.reduce((s, m) => s + m.income, 0);
  const totalExpenses = monthly12.reduce((s, m) => s + m.expenses, 0);

  const exportCSV = () => {
    const rows = [
      [t("monthBalance"), t("incomeShort"), t("expensesShort"), t("monthSavings")],
      ...monthly12.map((m) => [m.monthKey, m.income.toFixed(2), m.expenses.toFixed(2), m.savings.toFixed(2)]),
    ];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `finanai-report-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  const textPrim = isDark ? "text-white" : "text-slate-900";
  const textSec = isDark ? "text-slate-400" : "text-slate-600";
  const gridColor = isDark ? "#1e293b" : "#e2e8f0";
  const axisColor = isDark ? "#64748b" : "#94a3b8";
  const tooltipStyle = { backgroundColor: isDark ? "#0f172a" : "#ffffff", border: `1px solid ${gridColor}`, borderRadius: "12px", fontSize: "12px" };

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-end justify-between gap-3 flex-wrap">
        <div>
          <h1 className={`text-2xl font-bold ${textPrim}`}>{t("reports")}</h1>
          <p className={`text-sm ${textSec}`}>{t("annual")}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={exportCSV}><FileSpreadsheet className="h-3.5 w-3.5" /> CSV</Button>
          <Button variant="outline" size="sm"><FileText className="h-3.5 w-3.5" /> PDF</Button>
          <Button variant="outline" size="sm"><FileDown className="h-3.5 w-3.5" /> Excel</Button>
        </div>
      </div>

      {/* Tabs */}
      <div className={`inline-flex rounded-xl p-1 ${isDark ? "bg-slate-900 border border-slate-800" : "bg-slate-100"}`}>
        {[
          { v: "summary" as const, label: t("summary") },
          { v: "categories" as const, label: t("categories") },
          { v: "cashflow" as const, label: t("cashFlow") },
        ].map((f) => (
          <button key={f.v} onClick={() => setTab(f.v)}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition ${tab === f.v ? "bg-brand-500 text-white shadow-md shadow-brand-500/30" : textSec}`}>
            {f.label}
          </button>
        ))}
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Card className="p-5">
          <div className={`text-xs ${textSec}`}>{t("incomeShort")} (12m)</div>
          <div className="text-2xl font-bold text-emerald-500 mt-1">{fmtCurrency(totalIncome, lang)}</div>
        </Card>
        <Card className="p-5">
          <div className={`text-xs ${textSec}`}>{t("expensesShort")} (12m)</div>
          <div className="text-2xl font-bold text-rose-500 mt-1">{fmtCurrency(totalExpenses, lang)}</div>
        </Card>
        <Card className="p-5">
          <div className={`text-xs ${textSec}`}>{t("monthSavings")} (12m)</div>
          <div className={`text-2xl font-bold mt-1 ${textPrim}`}>{fmtCurrency(totalIncome - totalExpenses, lang)}</div>
        </Card>
      </div>

      {tab === "summary" && (
        <Card className="p-5">
          <h3 className={`text-base font-semibold mb-4 ${textPrim}`}>{t("incomeVsExpenses")}</h3>
          <div className="h-72">
            <ResponsiveContainer>
              <BarChart data={monthly12} barGap={6}>
                <defs>
                  <linearGradient id="rIn" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#10b981" stopOpacity={1} /><stop offset="100%" stopColor="#10b981" stopOpacity={0.6} /></linearGradient>
                  <linearGradient id="rEx" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#ef4444" stopOpacity={1} /><stop offset="100%" stopColor="#ef4444" stopOpacity={0.6} /></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis dataKey="month" stroke={axisColor} fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke={axisColor} fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${(Number(v) / 1000).toFixed(0)}k`} />
                <Tooltip contentStyle={tooltipStyle} formatter={((v: unknown) => fmtCurrency(Number(v), lang)) as never} />
                <Bar dataKey="income" fill="url(#rIn)" radius={[8, 8, 0, 0]} isAnimationActive animationDuration={1400} />
                <Bar dataKey="expenses" fill="url(#rEx)" radius={[8, 8, 0, 0]} isAnimationActive animationDuration={1400} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      )}

      {tab === "categories" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card className="p-5">
            <h3 className={`text-base font-semibold mb-4 ${textPrim}`}>{t("categories")}</h3>
            <div className="h-72">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={categoriesPie} dataKey="value" innerRadius={60} outerRadius={100} paddingAngle={2} isAnimationActive animationDuration={1200}>
                    {categoriesPie.map((e, i) => <Cell key={i} fill={e.color} stroke="none" />)}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} formatter={((v: unknown) => fmtCurrency(Number(v), lang)) as never} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
          <Card className="p-5">
            <h3 className={`text-base font-semibold mb-4 ${textPrim}`}>Top {t("categories")}</h3>
            <div className="space-y-3">
              {categoriesPie.slice(0, 8).map((c) => {
                const total = categoriesPie.reduce((s, x) => s + x.value, 0) || 1;
                const pct = (c.value / total) * 100;
                return (
                  <div key={c.name}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className={textSec}>{c.name}</span>
                      <span className={`font-medium ${textPrim}`}>{fmtCurrency(c.value, lang)}</span>
                    </div>
                    <div className={`h-2 rounded-full overflow-hidden ${isDark ? "bg-slate-800" : "bg-slate-200"}`}>
                      <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${pct}%`, background: c.color }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      )}

      {tab === "cashflow" && (
        <Card className="p-5">
          <h3 className={`text-base font-semibold mb-4 ${textPrim}`}>{t("cashFlow")}</h3>
          <div className="h-72">
            <ResponsiveContainer>
              <AreaChart data={monthly12}>
                <defs>
                  <linearGradient id="cfA" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#10b981" stopOpacity={0.4} /><stop offset="100%" stopColor="#10b981" stopOpacity={0} /></linearGradient>
                  <linearGradient id="cfB" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#ec4899" stopOpacity={0.4} /><stop offset="100%" stopColor="#ec4899" stopOpacity={0} /></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis dataKey="month" stroke={axisColor} fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke={axisColor} fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} formatter={((v: unknown) => fmtCurrency(Number(v), lang)) as never} />
                <Area type="monotone" dataKey="income" stroke="#10b981" strokeWidth={2.5} fill="url(#cfA)" isAnimationActive animationDuration={1500} />
                <Area type="monotone" dataKey="expenses" stroke="#ec4899" strokeWidth={2.5} fill="url(#cfB)" isAnimationActive animationDuration={1500} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      )}

      {/* Monthly table */}
      <Card className="overflow-hidden">
        <div className={`px-5 py-3 border-b ${isDark ? "border-slate-800" : "border-slate-100"}`}>
          <h3 className={`text-base font-semibold ${textPrim}`}>{t("monthSummary")}</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className={isDark ? "bg-slate-800/30" : "bg-slate-50"}>
              <tr>
                <th className={`px-5 py-3 text-left text-xs uppercase tracking-wider font-semibold ${textSec}`}>Mês</th>
                <th className={`px-5 py-3 text-right text-xs uppercase tracking-wider font-semibold ${textSec}`}>{t("incomeShort")}</th>
                <th className={`px-5 py-3 text-right text-xs uppercase tracking-wider font-semibold ${textSec}`}>{t("expensesShort")}</th>
                <th className={`px-5 py-3 text-right text-xs uppercase tracking-wider font-semibold ${textSec}`}>{t("monthSavings")}</th>
              </tr>
            </thead>
            <tbody>
              {monthly12.map((m) => (
                <tr key={m.monthKey} className={`border-b last:border-0 ${isDark ? "border-slate-800/40" : "border-slate-50"}`}>
                  <td className={`px-5 py-3 font-medium ${textPrim}`}>{m.month}</td>
                  <td className="px-5 py-3 text-right text-emerald-500">{fmtCurrency(m.income, lang)}</td>
                  <td className="px-5 py-3 text-right text-rose-500">{fmtCurrency(m.expenses, lang)}</td>
                  <td className={`px-5 py-3 text-right font-semibold ${textPrim}`}>{fmtCurrency(m.savings, lang)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
