import { useMemo, useState } from "react";
import { Plus, Trash2, TrendingUp, TrendingDown, DollarSign } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { useTheme } from "../context/ThemeContext";
import { useLang } from "../context/LanguageContext";
import { useFinance } from "../context/FinanceContext";
import { fmtCurrency } from "../lib/format";
import { Card, Button, Input, Select } from "../components/ui";
import { Modal } from "../components/Modal";
import { EmptyState } from "../components/EmptyState";

const typeMeta: Record<string, { label: string; color: string }> = {
  stocks: { label: "Ações", color: "#0ea5e9" },
  etf: { label: "ETF", color: "#8b5cf6" },
  fund: { label: "Fundos", color: "#14b8a6" },
  treasury: { label: "Tesouro", color: "#10b981" },
  crypto: { label: "Cripto", color: "#f59e0b" },
  cdb: { label: "CDB", color: "#6366f1" },
  savings: { label: "Poupança", color: "#ec4899" },
  other: { label: "Outros", color: "#64748b" },
};

export function Investments() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { t, lang } = useLang();
  const { data, addInvestment, removeInvestment } = useFinance();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", type: "stocks", invested: "", current: "", startDate: new Date().toISOString().slice(0, 10) });

  const totalInvested = data.investments.reduce((s, i) => s + i.invested, 0);
  const totalCurrent = data.investments.reduce((s, i) => s + i.current, 0);
  const profit = totalCurrent - totalInvested;
  const returnPct = totalInvested > 0 ? (profit / totalInvested) * 100 : 0;

  const distribution = useMemo(() => {
    const map = new Map<string, number>();
    data.investments.forEach((i) => map.set(i.type, (map.get(i.type) ?? 0) + i.current));
    return Array.from(map.entries()).map(([type, value]) => ({
      name: typeMeta[type]?.label ?? type, value, color: typeMeta[type]?.color ?? "#64748b",
      percent: totalCurrent > 0 ? (value / totalCurrent) * 100 : 0,
    }));
  }, [data.investments, totalCurrent]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    addInvestment({
      name: form.name, type: form.type as never,
      invested: Number(form.invested), current: Number(form.current || form.invested),
      startDate: form.startDate,
    });
    setForm({ name: "", type: "stocks", invested: "", current: "", startDate: new Date().toISOString().slice(0, 10) });
    setOpen(false);
  };

  const textPrim = isDark ? "text-white" : "text-slate-900";
  const textSec = isDark ? "text-slate-400" : "text-slate-600";
  const gridColor = isDark ? "#1e293b" : "#e2e8f0";
  const axisColor = isDark ? "#64748b" : "#94a3b8";
  const tooltipStyle = { backgroundColor: isDark ? "#0f172a" : "#ffffff", border: `1px solid ${gridColor}`, borderRadius: "12px", fontSize: "12px" };

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className={`text-2xl font-bold ${textPrim}`}>{t("investments")}</h1>
          <p className={`text-sm ${textSec}`}>{data.investments.length} {t("investments").toLowerCase()}</p>
        </div>
        <Button onClick={() => setOpen(true)}><Plus className="h-4 w-4" />{t("add")}</Button>
      </div>

      {data.investments.length === 0 ? (
        <Card className="p-12">
          <EmptyState icon={TrendingUp} title={t("empty")} description={t("investments")} action={<Button onClick={() => setOpen(true)}><Plus className="h-4 w-4" />{t("add")}</Button>} />
        </Card>
      ) : (
        <>
          {/* KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { label: t("invested"), value: fmtCurrency(totalInvested, lang), color: textPrim },
              { label: t("currentVal"), value: fmtCurrency(totalCurrent, lang), color: "text-sky-500" },
              { label: t("profitability"), value: fmtCurrency(profit, lang), color: profit >= 0 ? "text-emerald-500" : "text-rose-500" },
              { label: "%", value: `${returnPct >= 0 ? "+" : ""}${returnPct.toFixed(2)}%`, color: returnPct >= 0 ? "text-emerald-500" : "text-rose-500" },
            ].map((kpi, i) => (
              <Card key={i} className="p-4">
                <div className={`text-xs ${textSec}`}>{kpi.label}</div>
                <div className={`text-xl font-bold mt-1 ${kpi.color}`}>{kpi.value}</div>
              </Card>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <Card className="lg:col-span-2 p-5">
              <h3 className={`text-base font-semibold mb-4 ${textPrim}`}>{t("portfolio")}</h3>
              <div className="h-64">
                <ResponsiveContainer>
                  <BarChart data={data.investments.map((i) => ({ name: i.name, value: i.current }))} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke={gridColor} horizontal={false} />
                    <XAxis type="number" stroke={axisColor} fontSize={11} tickFormatter={(v) => `${(Number(v) / 1000).toFixed(0)}k`} />
                    <YAxis type="category" dataKey="name" stroke={axisColor} fontSize={11} width={100} />
                    <Tooltip contentStyle={tooltipStyle} formatter={((v: unknown) => fmtCurrency(Number(v), lang)) as never} />
                    <Bar dataKey="value" fill="#10b981" radius={[0, 8, 8, 0]} isAnimationActive animationDuration={1400} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card className="p-5">
              <h3 className={`text-base font-semibold mb-4 ${textPrim}`}>{t("distribution")}</h3>
              <div className="h-48 relative">
                <ResponsiveContainer>
                  <PieChart>
                    <Pie data={distribution} dataKey="value" innerRadius={48} outerRadius={75} paddingAngle={2} isAnimationActive animationDuration={1200}>
                      {distribution.map((e, i) => <Cell key={i} fill={e.color} stroke="none" />)}
                    </Pie>
                    <Tooltip contentStyle={tooltipStyle} formatter={((v: unknown) => fmtCurrency(Number(v), lang)) as never} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-3 space-y-1.5">
                {distribution.map((p) => (
                  <div key={p.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full" style={{ background: p.color }} />
                      <span className={textSec}>{p.name}</span>
                    </div>
                    <span className={`font-medium ${textPrim}`}>{p.percent.toFixed(0)}%</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {data.investments.map((i) => {
              const p = i.current - i.invested;
              const pPct = i.invested > 0 ? (p / i.invested) * 100 : 0;
              const meta = typeMeta[i.type];
              return (
                <Card key={i.id} className="p-4 group">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: meta.color + "22", color: meta.color }}>
                      <DollarSign className="h-4 w-4" />
                    </div>
                    <button onClick={() => removeInvestment(i.id)} className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-rose-500 hover:bg-rose-500/10 transition">
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className={`text-[10px] uppercase tracking-wider ${textSec}`}>{meta.label}</div>
                  <div className={`text-sm font-semibold ${textPrim}`}>{i.name}</div>
                  <div className="mt-3 flex items-end justify-between">
                    <div>
                      <div className={`text-xs ${textSec}`}>{t("currentVal")}</div>
                      <div className={`text-lg font-bold ${textPrim}`}>{fmtCurrency(i.current, lang)}</div>
                    </div>
                    <span className={`text-xs font-semibold flex items-center gap-1 ${pPct >= 0 ? "text-emerald-500" : "text-rose-500"}`}>
                      {pPct >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                      {pPct >= 0 ? "+" : ""}{pPct.toFixed(1)}%
                    </span>
                  </div>
                </Card>
              );
            })}
          </div>
        </>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title={t("add")}
        footer={<div className="flex justify-end gap-2"><Button variant="ghost" onClick={() => setOpen(false)}>{t("cancel")}</Button><Button type="submit" form="inv-form">{t("save")}</Button></div>}>
        <form id="inv-form" onSubmit={submit} className="space-y-4">
          <Input label="Nome" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <Select label={t("transactionType")} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
            {Object.entries(typeMeta).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </Select>
          <div className="grid grid-cols-2 gap-3">
            <Input label={t("invested")} type="number" min="0" step="0.01" value={form.invested} onChange={(e) => setForm({ ...form, invested: e.target.value })} required />
            <Input label={t("currentVal")} type="number" min="0" step="0.01" value={form.current} onChange={(e) => setForm({ ...form, current: e.target.value })} placeholder="=" />
          </div>
          <Input label={t("date")} type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
        </form>
      </Modal>
    </div>
  );
}
