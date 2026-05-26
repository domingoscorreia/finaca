import { createContext, useContext, useState, useEffect, useMemo, type ReactNode } from "react";
import { uid, todayISO } from "../lib/format";

export type CategoryType = "income" | "expense";

export type Category = {
  id: string;
  nameKey: string; // i18n key like "catFood"
  type: CategoryType;
  color: string;
  icon: string; // Lucide icon name
};

export type Transaction = {
  id: string;
  type: "income" | "expense";
  categoryId: string;
  description: string;
  amount: number;
  date: string; // ISO YYYY-MM-DD
  recurring?: boolean;
  paymentMethod?: string;
  status?: "paid" | "pending" | "overdue";
};

export type Goal = {
  id: string;
  name: string;
  icon: string;
  color: string;
  currentValue: number;
  targetValue: number;
  deadline: string;
  createdAt: string;
};

export type Budget = {
  categoryId: string;
  limit: number;
  monthRef: string; // YYYY-MM
};

export type Investment = {
  id: string;
  name: string;
  type: "stocks" | "etf" | "fund" | "treasury" | "crypto" | "cdb" | "savings" | "other";
  invested: number;
  current: number;
  startDate: string;
};

export type Account = {
  id: string;
  name: string;
  type: "checking" | "savings" | "investment" | "cash";
  balance: number;
  bank?: string;
  color: string;
};

export type Notification = {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "danger";
  read: boolean;
  createdAt: string;
};

export type User = {
  name: string;
  email: string;
  goals: string[]; // ids of selected onboarding goals
  createdAt: string;
};

export type AppData = {
  user: User | null;
  categories: Category[];
  transactions: Transaction[];
  goals: Goal[];
  budgets: Budget[];
  investments: Investment[];
  accounts: Account[];
  notifications: Notification[];
};

// Default categories for new users
export const defaultCategories: Category[] = [
  { id: "c-salary", nameKey: "catSalary", type: "income", color: "#10b981", icon: "Briefcase" },
  { id: "c-freelance", nameKey: "catFreelance", type: "income", color: "#0ea5e9", icon: "Laptop" },
  { id: "c-invest-in", nameKey: "catInvestmentsCat", type: "income", color: "#8b5cf6", icon: "TrendingUp" },
  { id: "c-sales", nameKey: "catSales", type: "income", color: "#14b8a6", icon: "Tag" },
  { id: "c-other-in", nameKey: "catOthers", type: "income", color: "#64748b", icon: "Wallet" },
  { id: "c-food", nameKey: "catFood", type: "expense", color: "#f59e0b", icon: "UtensilsCrossed" },
  { id: "c-transport", nameKey: "catTransport", type: "expense", color: "#06b6d4", icon: "Car" },
  { id: "c-housing", nameKey: "catHousing", type: "expense", color: "#8b5cf6", icon: "Home" },
  { id: "c-health", nameKey: "catHealth", type: "expense", color: "#ef4444", icon: "Heart" },
  { id: "c-leisure", nameKey: "catLeisure", type: "expense", color: "#ec4899", icon: "PartyPopper" },
  { id: "c-education", nameKey: "catEducation", type: "expense", color: "#14b8a6", icon: "GraduationCap" },
  { id: "c-subscriptions", nameKey: "catSubscriptions", type: "expense", color: "#6366f1", icon: "Tv" },
  { id: "c-shopping", nameKey: "catShopping", type: "expense", color: "#a855f7", icon: "ShoppingBag" },
  { id: "c-clothing", nameKey: "catClothing", type: "expense", color: "#f97316", icon: "Shirt" },
  { id: "c-utilities", nameKey: "catUtilities", type: "expense", color: "#eab308", icon: "Zap" },
  { id: "c-other-out", nameKey: "catOthers", type: "expense", color: "#64748b", icon: "MoreHorizontal" },
];

const emptyData = (user: User | null = null): AppData => ({
  user,
  categories: defaultCategories,
  transactions: [],
  goals: [],
  budgets: [],
  investments: [],
  accounts: [],
  notifications: [],
});

// Demo data generator
export function generateDemoData(user: User | null): AppData {
  const pastDate = (daysAgo: number) => {
    const d = new Date(); d.setDate(d.getDate() - daysAgo);
    return d.toISOString().slice(0, 10);
  };
  const monthlyDate = (monthsAgo: number, day = 5) => {
    const d = new Date(); d.setMonth(d.getMonth() - monthsAgo); d.setDate(Math.min(day, 28));
    return d.toISOString().slice(0, 10);
  };
  const mk = (m = 0) => { const d = new Date(); d.setMonth(d.getMonth() - m); return d.toISOString().slice(0, 7); };

  const transactions: Transaction[] = [];
  // 6 months of salary
  for (let i = 0; i < 6; i++) {
    transactions.push({
      id: uid(), type: "income", categoryId: "c-salary",
      description: "Salário", amount: 8500, date: monthlyDate(i, 5), status: "paid", recurring: true,
    });
  }
  // Recent expenses
  const recentExpenses = [
    { cat: "c-food", desc: "Supermercado mensal", val: 1180, days: 5 },
    { cat: "c-utilities", desc: "Conta de luz", val: 215, days: 8 },
    { cat: "c-subscriptions", desc: "Netflix", val: 39.9, days: 4 },
    { cat: "c-subscriptions", desc: "Spotify Premium", val: 19.9, days: 3 },
    { cat: "c-transport", desc: "Combustível", val: 320, days: 7 },
    { cat: "c-leisure", desc: "Cinema", val: 85, days: 2 },
    { cat: "c-food", desc: "Restaurante", val: 156, days: 1 },
    { cat: "c-transport", desc: "Uber", val: 28.5, days: 1 },
    { cat: "c-health", desc: "Farmácia", val: 78.5, days: 2 },
    { cat: "c-housing", desc: "Aluguel", val: 2400, days: 5 },
    { cat: "c-shopping", desc: "Roupas", val: 380, days: 6 },
    { cat: "c-utilities", desc: "Internet", val: 129.9, days: 10 },
    { cat: "c-leisure", desc: "Show musical", val: 280, days: 12 },
  ];
  recentExpenses.forEach((e) => {
    transactions.push({
      id: uid(), type: "expense", categoryId: e.cat,
      description: e.desc, amount: e.val, date: pastDate(e.days), status: "paid",
    });
  });
  // Past month expenses
  for (let m = 1; m < 6; m++) {
    transactions.push({ id: uid(), type: "expense", categoryId: "c-housing", description: "Aluguel", amount: 2400, date: monthlyDate(m, 5), status: "paid" });
    transactions.push({ id: uid(), type: "expense", categoryId: "c-food", description: "Supermercado", amount: 950 + Math.random() * 300, date: monthlyDate(m, 8), status: "paid" });
    transactions.push({ id: uid(), type: "expense", categoryId: "c-transport", description: "Combustível", amount: 280 + Math.random() * 100, date: monthlyDate(m, 10), status: "paid" });
    transactions.push({ id: uid(), type: "expense", categoryId: "c-utilities", description: "Contas", amount: 350 + Math.random() * 80, date: monthlyDate(m, 12), status: "paid" });
    transactions.push({ id: uid(), type: "expense", categoryId: "c-leisure", description: "Lazer", amount: 150 + Math.random() * 200, date: monthlyDate(m, 18), status: "paid" });
  }
  // Pending bill
  transactions.push({
    id: uid(), type: "expense", categoryId: "c-health",
    description: "Plano de saúde", amount: 489, date: pastDate(-3), status: "pending",
  });
  transactions.push({
    id: uid(), type: "expense", categoryId: "c-education",
    description: "Curso online", amount: 289, date: pastDate(-7), status: "pending",
  });
  // Extra income
  transactions.push({
    id: uid(), type: "income", categoryId: "c-freelance",
    description: "Projeto freelance", amount: 2800, date: pastDate(10), status: "paid",
  });

  return {
    user,
    categories: defaultCategories,
    transactions,
    goals: [
      { id: uid(), name: "Viagem para Europa", icon: "Plane", color: "#0ea5e9", currentValue: 6150, targetValue: 18000, deadline: pastDate(-120), createdAt: pastDate(180) },
      { id: uid(), name: "Fundo de Emergência", icon: "Shield", color: "#10b981", currentValue: 12400, targetValue: 30000, deadline: pastDate(-240), createdAt: pastDate(365) },
      { id: uid(), name: "Comprar Carro", icon: "Car", color: "#f59e0b", currentValue: 18250, targetValue: 50000, deadline: pastDate(-540), createdAt: pastDate(180) },
    ],
    budgets: [
      { categoryId: "c-food", limit: 1500, monthRef: mk(0) },
      { categoryId: "c-leisure", limit: 600, monthRef: mk(0) },
      { categoryId: "c-transport", limit: 600, monthRef: mk(0) },
      { categoryId: "c-subscriptions", limit: 150, monthRef: mk(0) },
      { categoryId: "c-shopping", limit: 500, monthRef: mk(0) },
    ],
    investments: [
      { id: uid(), name: "Tesouro IPCA+ 2035", type: "treasury", invested: 18000, current: 19450, startDate: pastDate(540) },
      { id: uid(), name: "ITSA4", type: "stocks", invested: 12500, current: 14280, startDate: pastDate(420) },
      { id: uid(), name: "IVVB11", type: "etf", invested: 8000, current: 9120, startDate: pastDate(300) },
      { id: uid(), name: "Bitcoin", type: "crypto", invested: 5000, current: 6840, startDate: pastDate(240) },
      { id: uid(), name: "CDB 120% CDI", type: "cdb", invested: 10000, current: 10540, startDate: pastDate(360) },
    ],
    accounts: [
      { id: uid(), name: "Conta Principal", type: "checking", bank: "Nubank", balance: 8420, color: "#8b5cf6" },
      { id: uid(), name: "Poupança", type: "savings", bank: "Inter", balance: 24680, color: "#f97316" },
    ],
    notifications: [],
  };
}

const STORAGE = "finanai:data:v3";

type Ctx = {
  data: AppData;
  isEmpty: boolean;
  // user
  setUser: (u: User) => void;
  logout: () => void;
  // transactions
  addTransaction: (t: Omit<Transaction, "id">) => void;
  updateTransaction: (id: string, patch: Partial<Transaction>) => void;
  removeTransaction: (id: string) => void;
  // goals
  addGoal: (g: Omit<Goal, "id" | "createdAt">) => void;
  contributeGoal: (id: string, amount: number) => void;
  removeGoal: (id: string) => void;
  // budgets
  setBudget: (b: Budget) => void;
  // investments
  addInvestment: (i: Omit<Investment, "id">) => void;
  removeInvestment: (id: string) => void;
  // categories
  addCategory: (c: Omit<Category, "id">) => void;
  removeCategory: (id: string) => void;
  // notifications
  markRead: (id: string) => void;
  pushNotification: (n: Omit<Notification, "id" | "createdAt" | "read">) => void;
  // demo / reset
  loadDemo: () => void;
  resetData: () => void;
};

const FinanceContext = createContext<Ctx | null>(null);

export function FinanceProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(() => {
    try {
      const raw = localStorage.getItem(STORAGE);
      if (raw) return JSON.parse(raw);
    } catch { /* ignore */ }
    return emptyData();
  });

  useEffect(() => { localStorage.setItem(STORAGE, JSON.stringify(data)); }, [data]);

  const isEmpty = data.transactions.length === 0 && data.goals.length === 0 && data.investments.length === 0;

  const setUser = (u: User) => setData((d) => ({ ...d, user: u }));
  const logout = () => {
    localStorage.removeItem("finanai:authed");
    localStorage.removeItem("finanai:onboarded");
    setData(emptyData());
  };

  const addTransaction: Ctx["addTransaction"] = (t) => setData((d) => ({ ...d, transactions: [{ ...t, id: uid() }, ...d.transactions] }));
  const updateTransaction: Ctx["updateTransaction"] = (id, patch) => setData((d) => ({ ...d, transactions: d.transactions.map((x) => x.id === id ? { ...x, ...patch } : x) }));
  const removeTransaction: Ctx["removeTransaction"] = (id) => setData((d) => ({ ...d, transactions: d.transactions.filter((x) => x.id !== id) }));

  const addGoal: Ctx["addGoal"] = (g) => setData((d) => ({ ...d, goals: [...d.goals, { ...g, id: uid(), createdAt: todayISO() }] }));
  const contributeGoal: Ctx["contributeGoal"] = (id, amount) => setData((d) => ({
    ...d,
    goals: d.goals.map((g) => g.id === id ? { ...g, currentValue: g.currentValue + amount } : g),
  }));
  const removeGoal: Ctx["removeGoal"] = (id) => setData((d) => ({ ...d, goals: d.goals.filter((x) => x.id !== id) }));

  const setBudget: Ctx["setBudget"] = (b) => setData((d) => {
    const exists = d.budgets.find((x) => x.categoryId === b.categoryId && x.monthRef === b.monthRef);
    if (exists) return { ...d, budgets: d.budgets.map((x) => x === exists ? b : x) };
    return { ...d, budgets: [...d.budgets, b] };
  });

  const addInvestment: Ctx["addInvestment"] = (i) => setData((d) => ({ ...d, investments: [...d.investments, { ...i, id: uid() }] }));
  const removeInvestment: Ctx["removeInvestment"] = (id) => setData((d) => ({ ...d, investments: d.investments.filter((x) => x.id !== id) }));

  const addCategory: Ctx["addCategory"] = (c) => setData((d) => ({ ...d, categories: [...d.categories, { ...c, id: uid() }] }));
  const removeCategory: Ctx["removeCategory"] = (id) => setData((d) => ({ ...d, categories: d.categories.filter((c) => c.id !== id) }));

  const markRead: Ctx["markRead"] = (id) => setData((d) => ({ ...d, notifications: d.notifications.map((n) => n.id === id ? { ...n, read: true } : n) }));
  const pushNotification: Ctx["pushNotification"] = (n) => setData((d) => ({
    ...d,
    notifications: [{ ...n, id: uid(), read: false, createdAt: new Date().toISOString() }, ...d.notifications],
  }));

  const loadDemo = () => setData((d) => generateDemoData(d.user));
  const resetData = () => setData((d) => emptyData(d.user));

  const value = useMemo<Ctx>(() => ({
    data, isEmpty, setUser, logout,
    addTransaction, updateTransaction, removeTransaction,
    addGoal, contributeGoal, removeGoal,
    setBudget, addInvestment, removeInvestment,
    addCategory, removeCategory, markRead, pushNotification,
    loadDemo, resetData,
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [data]);

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
}

export const useFinance = () => {
  const ctx = useContext(FinanceContext);
  if (!ctx) throw new Error("useFinance outside provider");
  return ctx;
};
