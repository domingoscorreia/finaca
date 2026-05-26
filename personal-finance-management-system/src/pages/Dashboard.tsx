import { useMemo, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  TrendingUp, TrendingDown, Eye, EyeOff, Wallet, ArrowUpRight, ArrowDownRight,
  Plus, Sparkles, ChevronRight, Calendar, PiggyBank, Receipt, Activity,
} from "lucide-react";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis, RadialBar, RadialBarChart,
} from "recharts";
import { useTheme } from "../context/ThemeContext";
import { useLang } from "../context/LanguageContext";
import { useFinance } from "../context/FinanceContext";
import { fmtCurrency, fmtShort, monthKey, monthLabel, greeting, daysUntil, formatDateShort } from "../lib/format";
import { Card } from "../components/ui";
import { CategoryIcon } from "../components/CategoryIcon";
import { EmptyState } from "../components/EmptyState";

export function Dashboard() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { lang, t } = useLang();
  const { data, isEmpty, loadDemo } = useFinance();
  const [showBalance, setShowBalance] = useState(true);
  const [year, setYear] = useState(new Date().getFullYear());
  const [month, setMonth] = useState(new Date().getMonth());
  const [animateCharts, setAnimateCharts] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimateCharts(true), 100);
    return () => clearTimeout(t);
  }, []);

  const curMonth = monthKey(0);

  // Calculations
  const monthIncome = useMemo(() =>
    data.transactions.filter((tr) => tr.type === "income" && tr.date.startsWith(curMonth)).reduce((s, t) => s + t.amount, 0),
    [data.transactions, curMonth]);
  const monthExpenses = useMemo(() =>
    data.transactions.filter((tr) => tr.type === "expense" && tr.date.startsWith(curMonth) && tr.status !== "pending").reduce((s, t) => s + t.amount, 0),
    [data.transactions, curMonth]);
  const balance = monthIncome - monthExpenses;
  const totalAccountBalance = data.accounts.reduce((s, a) => s + a.balance, 0);
  const investmentTotal = data.investments.reduce((s, i) => s + i.current, 0);
  const netWorth = totalAccountBalance + investmentTotal + balance;

  // 12 months data
  const monthlyData = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => {
      const m = 11 - i;
      const mk = monthKey(m);
      const inc = data.transactions.filter((t) => t.type === "income" && t.date.startsWith(mk)).reduce((s, t) => s + t.amount, 0);
      const exp = data.transactions.filter((t) => t.type === "expense" && t.date.startsWith(mk) && t.status !== "pending").reduce((s, t) => s + t.amount, 0);
      return { month: monthLabel(mk, lang), monthKey: mk, income: inc, expenses: exp, savings: inc - exp };
    });
  }, [data.transactions, lang]);

  // Expenses by category
  const expensesByCategory = useMemo(() => {
    const map = new Map<string, number>();
    data.transactions
      .filter((tr) => tr.type === "expense" && tr.date.startsWith(curMonth) && tr.status !== "pending")
      .forEach((tr) => map.set(tr.categoryId, (map.get(tr.categoryId) ?? 0) + tr.amount));
    const total = Array.from(map.values()).reduce((s, v) => s + v, 0) || 1;
    return Array.from(map.entries())
      .map(([cid, value]) => {
        const cat = data.categories.find((c) => c.id === cid);
        return {
          name: cat ? t(cat.nameKey as never) : "?",
          value, percent: (value / total) * 100,
          color: cat?.color ?? "#64748b",
          icon: cat?.icon ?? "MoreHorizontal",
        };
      })
      .sort((a, b) => b.value - a.value);
  }, [data.transactions, data.categories, curMonth, t]);

  // Expenses Year
  const expensesByCategoryYear = useMemo(() => {
    const yearStr = String(new Date().getFullYear());
    const map = new Map<string, number>();
    data.transactions
      .filter((tr) => tr.type === "expense" && tr.date.startsWith(yearStr) && tr.status !== "pending")
      .forEach((tr) => map.set(tr.categoryId, (map.get(tr.categoryId) ?? 0) + tr.amount));
    const total = Array.from(map.values()).reduce((s, v) => s + v, 0) || 1;
    return Array.from(map.entries())
      .map(([cid, value]) => {
        const cat = data.categories.find((c) => c.id === cid);
        return {
          name: cat ? t(cat.nameKey as never) : "?",
          value, percent: (value / total) * 100,
          color: cat?.color ?? "#64748b",
        };
      })
      .sort((a, b) => b.value - a.value);
  }, [data.transactions, data.categories, t]);

  // Upcoming bills
  const upcoming = useMemo(() => data.transactions
    .filter((t) => t.status === "pending")
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 4), [data.transactions]);

  // Recent transactions
  const recent = useMemo(() => [...data.transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5), [data.transactions]);

  // Year/Month radial
  const yearTotalExp = expensesByCategoryYear.reduce((s, c) => s + c.value, 0);
  const monthTotalExp = expensesByCategory.reduce((s, c) => s + c.value, 0);

  // Chart styles
  const gridColor = isDark ? "#1e293b" : "#e2e8f0";
  const axisColor = isDark ? "#64748b" : "#94a3b8";
  const tooltipStyle = {
    backgroundColor: isDark ? "#0f172a" : "#ffffff",
    border: `1px solid ${gridColor}`,
    borderRadius: "12px",
    fontSize: "12px",
    color: isDark ? "#fff" : "#000",
  };

  const textPrim = isDark ? "text-white" : "text-slate-900";
  const textSec = isDark ? "text-slate-400" : "text-slate-600";
  const textMute = isDark ? "text-slate-500" : "text-slate-500";

  if (isEmpty && data.user) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className={`text-sm ${textSec}`}>{t(greeting(lang))}</p>
            <h1 className={`text-2xl font-bold ${textPrim}`}>{t("hello")}, {data.user.name.split(" ")[0]}</h1>
          </div>
        </div>
        <Card className="p-12">
          <EmptyState
            icon={Receipt}
            title={t("noTransactions")}
            description={t("addFirstTransaction")}
            action={
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/add" className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 text-white font-medium shadow-lg shadow-brand-500/30 hover:shadow-brand-500/50 transition">
                  <Plus className="h-4 w-4" /> {t("add")}
                </Link>
                <button onClick={loadDemo} className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border font-medium transition ${isDark ? "border-slate-700 text-slate-300 hover:bg-slate-800" : "border-slate-200 text-slate-700 hover:bg-slate-50"}`}>
                  <Sparkles className="h-4 w-4" /> {t("loadDemo")}
                </button>
              </div>
            }
          />
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Greeting */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <p className={`text-sm ${textSec}`}>{t(greeting(lang))}</p>
          <h1 className={`text-2xl font-bold tracking-tight ${textPrim}`}>{t("hello")}, {data.user?.name.split(" ")[0] || "User"}</h1>
        </div>
        <div className="flex items-center gap-2">
          <select value={year} onChange={(e) => setYear(+e.target.value)} className={`rounded-lg px-3 py-2 text-sm outline-none ${isDark ? "bg-slate-900 border border-slate-800 text-white" : "bg-white border border-slate-200 text-slate-900"}`}>
            {[2024, 2025, 2026].map((y) => <option key={y}>{y}</option>)}
          </select>
          <select value={month} onChange={(e) => setMonth(+e.target.value)} className={`rounded-lg px-3 py-2 text-sm outline-none ${isDark ? "bg-slate-900 border border-slate-800 text-white" : "bg-white border border-slate-200 text-slate-900"}`}>
            {Array.from({ length: 12 }, (_, i) => (
              <option key={i} value={i}>{new Date(2024, i, 1).toLocaleDateString(lang === "pt" ? "pt-BR" : lang === "en" ? "en-US" : "es-ES", { month: "long" })}</option>
            ))}
          </select>
        </div>
      </div>

      {/* TOP ROW - 4 KPI cards (Power BI style) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        {/* Saldo do mês */}
        <Card className="p-4 lg:p-5 relative overflow-hidden">
          <div className="flex items-center justify-between mb-2">
            <span className={`text-xs ${textSec}`}>{t("monthBalance")}</span>
            <button onClick={() => setShowBalance(!showBalance)} className={textMute}>
              {showBalance ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            </button>
          </div>
          <div className={`text-xl lg:text-2xl font-bold ${textPrim}`}>
            {showBalance ? fmtShort(balance, lang) : "••••"}
          </div>
          <div className={`text-[11px] mt-1 flex items-center gap-1 ${balance >= 0 ? "text-emerald-500" : "text-rose-500"}`}>
            {balance >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
            {monthIncome > 0 ? `${((balance / monthIncome) * 100).toFixed(0)}%` : "0%"}
          </div>
          {/* Sparkline */}
          <div className="h-10 mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData.slice(-6)}>
                <defs>
                  <linearGradient id="spark1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="savings" stroke="#10b981" strokeWidth={1.5} fill="url(#spark1)" isAnimationActive={animateCharts} animationDuration={1200} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Despesas do mês */}
        <Card className="p-4 lg:p-5">
          <div className="flex items-center justify-between mb-2">
            <span className={`text-xs ${textSec}`}>{t("monthExpenses")}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-rose-500" />
          </div>
          <div className={`text-xl lg:text-2xl font-bold ${textPrim}`}>{fmtShort(monthExpenses, lang)}</div>
          <div className="text-[11px] mt-1 text-rose-500 flex items-center gap-1">
            <Activity className="h-3 w-3" />
            {upcoming.length} {t("pending").toLowerCase()}
          </div>
          <div className="h-10 mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData.slice(-6)}>
                <defs>
                  <linearGradient id="spark2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ef4444" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={1.5} fill="url(#spark2)" isAnimationActive={animateCharts} animationDuration={1200} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Receitas */}
        <Card className="p-4 lg:p-5">
          <div className="flex items-center justify-between mb-2">
            <span className={`text-xs ${textSec}`}>{t("monthIncome")}</span>
            <ArrowDownRight className="h-3.5 w-3.5 text-emerald-500" />
          </div>
          <div className={`text-xl lg:text-2xl font-bold ${textPrim}`}>{fmtShort(monthIncome, lang)}</div>
          <div className="text-[11px] mt-1 text-emerald-500 flex items-center gap-1">
            <TrendingUp className="h-3 w-3" /> +12%
          </div>
          <div className="h-10 mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData.slice(-6)}>
                <defs>
                  <linearGradient id="spark3" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0ea5e9" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="income" stroke="#0ea5e9" strokeWidth={1.5} fill="url(#spark3)" isAnimationActive={animateCharts} animationDuration={1200} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Patrimônio */}
        <Card className="p-4 lg:p-5">
          <div className="flex items-center justify-between mb-2">
            <span className={`text-xs ${textSec}`}>{t("netWorth")}</span>
            <Wallet className="h-3.5 w-3.5 text-violet-500" />
          </div>
          <div className={`text-xl lg:text-2xl font-bold ${textPrim}`}>{showBalance ? fmtShort(netWorth, lang) : "••••"}</div>
          <div className="text-[11px] mt-1 text-violet-500 flex items-center gap-1">
            <TrendingUp className="h-3 w-3" /> +8.4%
          </div>
          <div className="h-10 mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData.slice(-6)}>
                <defs>
                  <linearGradient id="spark4" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="income" stroke="#8b5cf6" strokeWidth={1.5} fill="url(#spark4)" isAnimationActive={animateCharts} animationDuration={1200} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* MIDDLE ROW - Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Análise Mensal - Bar chart */}
        <Card className="lg:col-span-2 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className={`text-base font-semibold ${textPrim}`}>{t("monthlyAnalysis")}</h3>
              <p className={`text-xs ${textMute}`}>{t("incomeVsExpenses")}</p>
            </div>
            <div className="flex items-center gap-3 text-[11px]">
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" /><span className={textSec}>{t("incomeShort")}</span></span>
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-violet-500" /><span className={textSec}>{t("expensesShort")}</span></span>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} barGap={6}>
                <defs>
                  <linearGradient id="barInc" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={1} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0.6} />
                  </linearGradient>
                  <linearGradient id="barExp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity={1} />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.6} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis dataKey="month" stroke={axisColor} fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke={axisColor} fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => fmtShort(Number(v), lang).replace(/[A-Z]/g, "")} />
                <Tooltip contentStyle={tooltipStyle} formatter={((v: unknown) => fmtCurrency(Number(v), lang)) as never} cursor={{ fill: isDark ? "rgba(139,92,246,0.08)" : "rgba(139,92,246,0.05)" }} />
                <Bar dataKey="income" fill="url(#barInc)" radius={[6, 6, 0, 0]} isAnimationActive={animateCharts} animationDuration={1400} />
                <Bar dataKey="expenses" fill="url(#barExp)" radius={[6, 6, 0, 0]} isAnimationActive={animateCharts} animationDuration={1400} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Despesas no mês - Donut */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className={`text-base font-semibold ${textPrim}`}>{t("expensesMonth")}</h3>
              <p className={`text-xs ${textMute}`}>{t("byCategory")}</p>
            </div>
          </div>
          <div className="h-40 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={expensesByCategory} dataKey="value" nameKey="name" innerRadius={48} outerRadius={70} paddingAngle={2} isAnimationActive={animateCharts} animationDuration={1200}>
                  {expensesByCategory.map((e, i) => <Cell key={i} fill={e.color} stroke="none" />)}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} formatter={((v: unknown) => fmtCurrency(Number(v), lang)) as never} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <div className={`text-[10px] uppercase tracking-wider ${textMute}`}>Total</div>
              <div className={`text-base font-bold ${textPrim}`}>{fmtShort(monthTotalExp, lang)}</div>
            </div>
          </div>
          <div className="mt-3 space-y-1.5">
            {expensesByCategory.slice(0, 4).map((c) => (
              <div key={c.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="h-2 w-2 rounded-full shrink-0" style={{ background: c.color }} />
                  <span className={`truncate ${textSec}`}>{c.name}</span>
                </div>
                <span className={`font-medium ${textPrim}`}>{c.percent.toFixed(0)}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* THIRD ROW - Donut year + Annual participation */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Despesas no Ano */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className={`text-base font-semibold ${textPrim}`}>{t("expensesYear")}</h3>
              <p className={`text-xs ${textMute}`}>{t("byCategory")}</p>
            </div>
          </div>
          <div className="h-40 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={expensesByCategoryYear} dataKey="value" nameKey="name" innerRadius={48} outerRadius={70} paddingAngle={2} isAnimationActive={animateCharts} animationDuration={1400}>
                  {expensesByCategoryYear.map((e, i) => <Cell key={i} fill={e.color} stroke="none" />)}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} formatter={((v: unknown) => fmtCurrency(Number(v), lang)) as never} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <div className={`text-[10px] uppercase tracking-wider ${textMute}`}>Total</div>
              <div className={`text-base font-bold ${textPrim}`}>{fmtShort(yearTotalExp, lang)}</div>
            </div>
          </div>
        </Card>

        {/* Participação anual - small rings */}
        <Card className="lg:col-span-2 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className={`text-base font-semibold ${textPrim}`}>{t("annualParticipation")}</h3>
              <p className={`text-xs ${textMute}`}>{t("byCategory")}</p>
            </div>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {expensesByCategoryYear.slice(0, 6).map((c) => {
              const data = [{ name: c.name, value: c.percent, fill: c.color }];
              return (
                <div key={c.name} className="text-center">
                  <div className="h-20 relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadialBarChart innerRadius="65%" outerRadius="100%" data={data} startAngle={90} endAngle={-270}>
                        <RadialBar background={{ fill: isDark ? "#1e293b" : "#e2e8f0" }} dataKey="value" cornerRadius={10} isAnimationActive={animateCharts} animationDuration={1200} />
                      </RadialBarChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className={`text-xs font-bold ${textPrim}`}>{c.percent.toFixed(0)}%</span>
                    </div>
                  </div>
                  <div className={`text-[10px] truncate mt-1 ${textSec}`}>{c.name}</div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* FOURTH ROW - Expense detail + Cash flow line */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Detalhamento */}
        <Card className="p-5">
          <h3 className={`text-base font-semibold mb-4 ${textPrim}`}>{t("expenseDetail")}</h3>
          <div className="space-y-3">
            {expensesByCategory.slice(0, 6).map((c) => (
              <div key={c.name}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className={textSec}>{c.name}</span>
                  <span className={`font-medium ${textPrim}`}>{fmtCurrency(c.value, lang)}</span>
                </div>
                <div className={`h-2 rounded-full overflow-hidden ${isDark ? "bg-slate-800" : "bg-slate-100"}`}>
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{ width: animateCharts ? `${c.percent}%` : "0%", background: c.color, transition: "width 1.2s ease-out" }}
                  />
                </div>
              </div>
            ))}
            {expensesByCategory.length === 0 && (
              <div className={`text-center py-6 text-sm ${textMute}`}>{t("empty")}</div>
            )}
          </div>
        </Card>

        {/* Receitas vs Despesas - Line */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className={`text-base font-semibold ${textPrim}`}>{t("incomeVsExpenses")}</h3>
              <p className={`text-xs ${textMute}`}>{t("annual")}</p>
            </div>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="lineInc" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="lineExp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ec4899" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#ec4899" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis dataKey="month" stroke={axisColor} fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke={axisColor} fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => fmtShort(Number(v), lang).replace(/R\$|US|€/g, "")} />
                <Tooltip contentStyle={tooltipStyle} formatter={((v: unknown) => fmtCurrency(Number(v), lang)) as never} />
                <Area type="monotone" dataKey="income" stroke="#10b981" strokeWidth={2.5} fill="url(#lineInc)" isAnimationActive={animateCharts} animationDuration={1500} />
                <Area type="monotone" dataKey="expenses" stroke="#ec4899" strokeWidth={2.5} fill="url(#lineExp)" isAnimationActive={animateCharts} animationDuration={1500} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* FIFTH ROW - Upcoming + Recent */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Upcoming bills */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Calendar className={`h-4 w-4 ${textMute}`} />
              <h3 className={`text-base font-semibold ${textPrim}`}>{t("upcomingBills")}</h3>
            </div>
            <Link to="/transactions" className="text-xs text-brand-500 flex items-center gap-1">{t("seeAll")} <ChevronRight className="h-3 w-3" /></Link>
          </div>
          {upcoming.length === 0 ? (
            <EmptyState icon={Calendar} title={t("empty")} description="" />
          ) : (
            <div className="space-y-2">
              {upcoming.map((tr) => {
                const cat = data.categories.find((c) => c.id === tr.categoryId);
                const dias = daysUntil(tr.date);
                return (
                  <div key={tr.id} className={`flex items-center gap-3 p-3 rounded-xl transition ${isDark ? "hover:bg-slate-800/30" : "hover:bg-slate-50"}`}>
                    <CategoryIcon icon={cat?.icon ?? "MoreHorizontal"} color={cat?.color ?? "#64748b"} size="sm" />
                    <div className="flex-1 min-w-0">
                      <div className={`text-sm font-medium truncate ${textPrim}`}>{tr.description}</div>
                      <div className={`text-[11px] ${textMute}`}>{cat ? t(cat.nameKey as never) : "—"} · {formatDateShort(tr.date, lang)}</div>
                    </div>
                    <div className="text-right">
                      <div className={`text-sm font-semibold ${textPrim}`}>{fmtCurrency(tr.amount, lang)}</div>
                      <div className={`text-[10px] ${dias <= 0 ? "text-rose-500" : dias <= 3 ? "text-amber-500" : textMute}`}>
                        {dias <= 0 ? t("overdue") : `${dias}d`}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </Card>

        {/* Recent */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className={`text-base font-semibold ${textPrim}`}>{t("recentTransactions")}</h3>
            <Link to="/transactions" className="text-xs text-brand-500 flex items-center gap-1">{t("seeAll")} <ChevronRight className="h-3 w-3" /></Link>
          </div>
          {recent.length === 0 ? (
            <EmptyState icon={Receipt} title={t("empty")} description="" />
          ) : (
            <div className="space-y-2">
              {recent.map((tr) => {
                const cat = data.categories.find((c) => c.id === tr.categoryId);
                const isIncome = tr.type === "income";
                return (
                  <div key={tr.id} className={`flex items-center gap-3 p-3 rounded-xl transition ${isDark ? "hover:bg-slate-800/30" : "hover:bg-slate-50"}`}>
                    <CategoryIcon icon={cat?.icon ?? "MoreHorizontal"} color={cat?.color ?? "#64748b"} size="sm" />
                    <div className="flex-1 min-w-0">
                      <div className={`text-sm font-medium truncate ${textPrim}`}>{tr.description}</div>
                      <div className={`text-[11px] ${textMute}`}>{cat ? t(cat.nameKey as never) : "—"} · {formatDateShort(tr.date, lang)}</div>
                    </div>
                    <div className={`text-sm font-semibold ${isIncome ? "text-emerald-500" : textPrim}`}>
                      {isIncome ? "+" : "−"}{fmtCurrency(tr.amount, lang)}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </Card>
      </div>

      {/* Goals quick view */}
      {data.goals.length > 0 && (
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <PiggyBank className={`h-4 w-4 ${textMute}`} />
              <h3 className={`text-base font-semibold ${textPrim}`}>{t("goals")}</h3>
            </div>
            <Link to="/goals" className="text-xs text-brand-500 flex items-center gap-1">{t("seeAll")} <ChevronRight className="h-3 w-3" /></Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {data.goals.slice(0, 3).map((g) => {
              const pct = Math.min(100, (g.currentValue / g.targetValue) * 100);
              return (
                <div key={g.id} className={`p-4 rounded-xl border ${isDark ? "border-slate-800 bg-slate-800/20" : "border-slate-100 bg-slate-50"}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <CategoryIcon icon={g.icon} color={g.color} size="sm" />
                    <div className={`text-sm font-medium truncate ${textPrim}`}>{g.name}</div>
                  </div>
                  <div className={`text-[11px] mb-1 ${textMute}`}>{fmtCurrency(g.currentValue, lang)} / {fmtCurrency(g.targetValue, lang)}</div>
                  <div className={`h-2 rounded-full overflow-hidden ${isDark ? "bg-slate-800" : "bg-slate-200"}`}>
                    <div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-emerald-500" style={{ width: animateCharts ? `${pct}%` : "0%", transition: "width 1s ease-out" }} />
                  </div>
                  <div className="flex items-center justify-between mt-1.5">
                    <span className={`text-[10px] ${textMute}`}>{pct.toFixed(0)}%</span>
                    <span className={`text-[10px] ${textMute}`}>{daysUntil(g.deadline)} {t("daysLeft")}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      )}
    </div>
  );
}
