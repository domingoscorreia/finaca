import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Search, Plus, Trash2, Receipt, Check } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useLang } from "../context/LanguageContext";
import { useFinance } from "../context/FinanceContext";
import { fmtCurrency, formatDateShort } from "../lib/format";
import { Card, Button } from "../components/ui";
import { CategoryIcon } from "../components/CategoryIcon";
import { EmptyState } from "../components/EmptyState";

export function Transactions() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { t, lang } = useLang();
  const { data, removeTransaction, updateTransaction } = useFinance();
  const [tab, setTab] = useState<"all" | "income" | "expense">("all");
  const [query, setQuery] = useState("");
  const [filterCat, setFilterCat] = useState("");

  const filtered = useMemo(() => {
    return data.transactions
      .filter((tr) => tab === "all" || tr.type === tab)
      .filter((tr) => !filterCat || tr.categoryId === filterCat)
      .filter((tr) => !query || tr.description.toLowerCase().includes(query.toLowerCase()))
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [data.transactions, tab, query, filterCat]);

  const grouped = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    const groups: { label: string; items: typeof filtered }[] = [];
    filtered.forEach((tr) => {
      let label: string;
      if (tr.date === today) label = t("today");
      else if (tr.date === yesterday) label = t("yesterday");
      else label = formatDateShort(tr.date, lang);
      const g = groups.find((x) => x.label === label);
      if (g) g.items.push(tr);
      else groups.push({ label, items: [tr] });
    });
    return groups;
  }, [filtered, t, lang]);

  const textPrim = isDark ? "text-white" : "text-slate-900";
  const textSec = isDark ? "text-slate-400" : "text-slate-600";

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <h1 className={`text-2xl font-bold ${textPrim}`}>{t("transactions")}</h1>
          <p className={`text-sm ${textSec}`}>{filtered.length} {t("transactions").toLowerCase()}</p>
        </div>
        <Link to="/add">
          <Button><Plus className="h-4 w-4" /> {t("add")}</Button>
        </Link>
      </div>

      {/* Tabs */}
      <div className={`inline-flex rounded-xl p-1 ${isDark ? "bg-slate-900 border border-slate-800" : "bg-slate-100"}`}>
        {[
          { v: "all" as const, label: t("all") },
          { v: "income" as const, label: t("incomeShort") },
          { v: "expense" as const, label: t("expensesShort") },
        ].map((f) => (
          <button
            key={f.v}
            onClick={() => setTab(f.v)}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition ${
              tab === f.v ? "bg-brand-500 text-white shadow-md shadow-brand-500/30" : isDark ? "text-slate-400" : "text-slate-600"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className={`absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 ${isDark ? "text-slate-500" : "text-slate-400"}`} />
          <input
            value={query} onChange={(e) => setQuery(e.target.value)}
            placeholder={t("search")}
            className={`w-full rounded-xl py-2.5 pl-9 pr-3 text-sm outline-none border focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 ${
              isDark ? "border-slate-800 bg-slate-900 text-white placeholder:text-slate-600" : "border-slate-200 bg-white text-slate-900"
            }`}
          />
        </div>
        <select value={filterCat} onChange={(e) => setFilterCat(e.target.value)}
          className={`rounded-xl px-3 py-2.5 text-sm outline-none border ${isDark ? "border-slate-800 bg-slate-900 text-white" : "border-slate-200 bg-white text-slate-900"}`}>
          <option value="">{t("all")}</option>
          {data.categories.map((c) => <option key={c.id} value={c.id}>{t(c.nameKey as never)}</option>)}
        </select>
      </div>

      {/* List */}
      <Card className="p-5">
        {grouped.length === 0 ? (
          <EmptyState
            icon={Receipt}
            title={t("noTransactions")}
            description={t("addFirstTransaction")}
            action={<Link to="/add"><Button><Plus className="h-4 w-4" /> {t("add")}</Button></Link>}
          />
        ) : (
          <div className="space-y-5">
            {grouped.map((g) => (
              <div key={g.label}>
                <div className={`text-xs font-semibold uppercase tracking-wider mb-3 ${isDark ? "text-slate-500" : "text-slate-500"}`}>{g.label}</div>
                <div className="space-y-1.5">
                  {g.items.map((tr) => {
                    const cat = data.categories.find((c) => c.id === tr.categoryId);
                    const isIncome = tr.type === "income";
                    return (
                      <div key={tr.id} className={`group flex items-center gap-3 p-3 rounded-xl transition ${isDark ? "hover:bg-slate-800/30" : "hover:bg-slate-50"}`}>
                        <CategoryIcon icon={cat?.icon ?? "MoreHorizontal"} color={cat?.color ?? "#64748b"} size="md" />
                        <div className="flex-1 min-w-0">
                          <div className={`text-sm font-medium truncate ${textPrim}`}>{tr.description}</div>
                          <div className={`text-[11px] ${textSec}`}>{cat ? t(cat.nameKey as never) : "—"} {tr.recurring && "· ↻"}</div>
                        </div>
                        <div className="text-right">
                          <div className={`text-sm font-semibold ${isIncome ? "text-emerald-500" : textPrim}`}>
                            {isIncome ? "+" : "−"}{fmtCurrency(tr.amount, lang)}
                          </div>
                          {tr.status === "pending" && <span className="text-[10px] text-amber-500">{t("pending")}</span>}
                        </div>
                        <div className="opacity-0 group-hover:opacity-100 flex items-center gap-1 transition">
                          {tr.status === "pending" && (
                            <button onClick={() => updateTransaction(tr.id, { status: "paid" })} className="p-1.5 rounded-lg text-emerald-500 hover:bg-emerald-500/10">
                              <Check className="h-3.5 w-3.5" />
                            </button>
                          )}
                          <button onClick={() => removeTransaction(tr.id)} className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-500/10">
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
