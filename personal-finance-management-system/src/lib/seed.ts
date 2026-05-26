import type { AppData } from "./types";

const iso = (daysFromToday: number) => {
  const d = new Date();
  d.setDate(d.getDate() + daysFromToday);
  return d.toISOString().slice(0, 10);
};

const pastMonth = (monthsAgo: number, day = 5) => {
  const d = new Date();
  d.setMonth(d.getMonth() - monthsAgo);
  d.setDate(Math.min(day, 28));
  return d.toISOString().slice(0, 10);
};

const monthKey = (monthsAgo = 0) => {
  const d = new Date();
  d.setMonth(d.getMonth() - monthsAgo);
  return d.toISOString().slice(0, 7);
};

export function seedData(): AppData {
  return {
    usuario: {
      id: "u1",
      nome: "Ana Ribeiro",
      email: "ana@finora.app",
      criadoEm: pastMonth(14, 1),
    },
    categorias: [
      { id: "c1", nome: "Salário", tipo: "receita", cor: "#22c55e", icone: "Wallet" },
      { id: "c2", nome: "Freelance", tipo: "receita", cor: "#0ea5e9", icone: "Laptop" },
      { id: "c3", nome: "Investimentos", tipo: "receita", cor: "#a855f7", icone: "TrendingUp" },
      { id: "c4", nome: "Alimentação", tipo: "despesa", cor: "#f59e0b", icone: "Utensils" },
      { id: "c5", nome: "Transporte", tipo: "despesa", cor: "#06b6d4", icone: "Car" },
      { id: "c6", nome: "Moradia", tipo: "despesa", cor: "#8b5cf6", icone: "Home" },
      { id: "c7", nome: "Saúde", tipo: "despesa", cor: "#ef4444", icone: "Heart" },
      { id: "c8", nome: "Lazer", tipo: "despesa", cor: "#ec4899", icone: "Music" },
      { id: "c9", nome: "Educação", tipo: "despesa", cor: "#14b8a6", icone: "GraduationCap" },
      { id: "c10", nome: "Assinaturas", tipo: "despesa", cor: "#6366f1", icone: "Tv" },
      { id: "c11", nome: "Energia", tipo: "despesa", cor: "#eab308", icone: "Zap" },
      { id: "c12", nome: "Internet", tipo: "despesa", cor: "#0ea5e9", icone: "Wifi" },
      { id: "c13", nome: "Outros", tipo: "despesa", cor: "#64748b", icone: "MoreHorizontal" },
    ],
    receitas: [
      { id: "r1", categoriaId: "c1", descricao: "Salário mensal", valor: 9500, data: iso(-3), status: "recebido", recorrente: true },
      { id: "r2", categoriaId: "c2", descricao: "Projeto freelance — Landing page", valor: 2800, data: iso(-10), status: "recebido", recorrente: false },
      { id: "r3", categoriaId: "c3", descricao: "Dividendos ITSA4", valor: 184.55, data: iso(-6), status: "recebido", recorrente: false },
      { id: "r4", categoriaId: "c1", descricao: "Salário mensal", valor: 9500, data: pastMonth(1, 5), status: "recebido", recorrente: true },
      { id: "r5", categoriaId: "c2", descricao: "Consultoria UX", valor: 3200, data: pastMonth(1, 18), status: "recebido", recorrente: false },
      { id: "r6", categoriaId: "c1", descricao: "Salário mensal", valor: 9500, data: pastMonth(2, 5), status: "recebido", recorrente: true },
      { id: "r7", categoriaId: "c1", descricao: "Salário mensal", valor: 9500, data: pastMonth(3, 5), status: "recebido", recorrente: true },
      { id: "r8", categoriaId: "c1", descricao: "Salário mensal", valor: 9500, data: pastMonth(4, 5), status: "recebido", recorrente: true },
      { id: "r9", categoriaId: "c1", descricao: "Salário mensal", valor: 9500, data: pastMonth(5, 5), status: "recebido", recorrente: true },
      { id: "r10", categoriaId: "c2", descricao: "Freelance — App mobile", valor: 4500, data: pastMonth(2, 22), status: "recebido", recorrente: false },
      { id: "r11", categoriaId: "c2", descricao: "Freelance esperado", valor: 1800, data: iso(8), status: "pendente", recorrente: false },
    ],
    despesas: [
      { id: "d1", categoriaId: "c6", descricao: "Aluguel", valor: 2400, vencimento: iso(-2), pagamento: iso(-2), status: "pago", parcelas: 1 },
      { id: "d2", categoriaId: "c4", descricao: "Supermercado mensal", valor: 1180, vencimento: iso(-5), pagamento: iso(-5), status: "pago", parcelas: 1 },
      { id: "d3", categoriaId: "c11", descricao: "Conta de luz", valor: 215, vencimento: iso(-8), pagamento: iso(-8), status: "pago", parcelas: 1 },
      { id: "d4", categoriaId: "c12", descricao: "Internet fibra", valor: 129.9, vencimento: iso(-10), pagamento: iso(-10), status: "pago", parcelas: 1 },
      { id: "d5", categoriaId: "c10", descricao: "Netflix + Spotify", valor: 75.9, vencimento: iso(-4), pagamento: iso(-4), status: "pago", parcelas: 1 },
      { id: "d6", categoriaId: "c5", descricao: "Combustível", valor: 320, vencimento: iso(-7), pagamento: iso(-7), status: "pago", parcelas: 1 },
      { id: "d7", categoriaId: "c8", descricao: "Jantar com amigos", valor: 185, vencimento: iso(-1), pagamento: iso(-1), status: "pago", parcelas: 1 },
      { id: "d8", categoriaId: "c7", descricao: "Plano de saúde", valor: 489, vencimento: iso(2), status: "pendente", parcelas: 1 },
      { id: "d9", categoriaId: "c9", descricao: "Curso de inglês (parcela 3/12)", valor: 289, vencimento: iso(5), status: "pendente", parcelas: 12, parcelaAtual: 3 },
      { id: "d10", categoriaId: "c6", descricao: "Aluguel", valor: 2400, vencimento: pastMonth(1, 5), pagamento: pastMonth(1, 5), status: "pago", parcelas: 1 },
      { id: "d11", categoriaId: "c4", descricao: "Supermercado", valor: 1050, vencimento: pastMonth(1, 8), pagamento: pastMonth(1, 8), status: "pago", parcelas: 1 },
      { id: "d12", categoriaId: "c8", descricao: "Show musical", valor: 280, vencimento: pastMonth(1, 15), pagamento: pastMonth(1, 15), status: "pago", parcelas: 1 },
      { id: "d13", categoriaId: "c6", descricao: "Aluguel", valor: 2400, vencimento: pastMonth(2, 5), pagamento: pastMonth(2, 5), status: "pago", parcelas: 1 },
      { id: "d14", categoriaId: "c4", descricao: "Supermercado", valor: 980, vencimento: pastMonth(2, 7), pagamento: pastMonth(2, 7), status: "pago", parcelas: 1 },
      { id: "d15", categoriaId: "c5", descricao: "Combustível", valor: 290, vencimento: pastMonth(2, 10), pagamento: pastMonth(2, 10), status: "pago", parcelas: 1 },
      { id: "d16", categoriaId: "c6", descricao: "Aluguel", valor: 2400, vencimento: pastMonth(3, 5), pagamento: pastMonth(3, 5), status: "pago", parcelas: 1 },
      { id: "d17", categoriaId: "c4", descricao: "Supermercado", valor: 1020, vencimento: pastMonth(3, 8), pagamento: pastMonth(3, 8), status: "pago", parcelas: 1 },
      { id: "d18", categoriaId: "c6", descricao: "Aluguel", valor: 2400, vencimento: pastMonth(4, 5), pagamento: pastMonth(4, 5), status: "pago", parcelas: 1 },
      { id: "d19", categoriaId: "c4", descricao: "Supermercado", valor: 940, vencimento: pastMonth(4, 8), pagamento: pastMonth(4, 8), status: "pago", parcelas: 1 },
      { id: "d20", categoriaId: "c6", descricao: "Aluguel", valor: 2400, vencimento: pastMonth(5, 5), pagamento: pastMonth(5, 5), status: "pago", parcelas: 1 },
      { id: "d21", categoriaId: "c4", descricao: "Supermercado", valor: 1100, vencimento: pastMonth(5, 8), pagamento: pastMonth(5, 8), status: "pago", parcelas: 1 },
      { id: "d22", categoriaId: "c12", descricao: "Internet", valor: 129.9, vencimento: iso(-40), status: "vencido", parcelas: 1 },
    ],
    contas: [
      { id: "ct1", nome: "Conta Principal", tipo: "corrente", banco: "Nubank", saldo: 8420.55, cor: "#8b5cf6", icone: "CreditCard" },
      { id: "ct2", nome: "Reserva", tipo: "poupanca", banco: "Inter", saldo: 24680, cor: "#f97316", icone: "PiggyBank" },
      { id: "ct3", nome: "Investimentos", tipo: "investimento", banco: "XP", saldo: 58240, cor: "#0ea5e9", icone: "TrendingUp" },
      { id: "ct4", nome: "Dinheiro vivo", tipo: "dinheiro", saldo: 450, cor: "#22c55e", icone: "Banknote" },
    ],
    cartoes: [
      { id: "ca1", nome: "Platinum", bandeira: "Mastercard", limite: 15000, faturaAtual: 2140.75, fechamento: 22, vencimento: 2, cor: "from-violet-600 to-indigo-700" },
      { id: "ca2", nome: "Gold", bandeira: "Visa", limite: 8000, faturaAtual: 485.3, fechamento: 15, vencimento: 25, cor: "from-amber-500 to-orange-600" },
      { id: "ca3", nome: "Black", bandeira: "Elo", limite: 25000, faturaAtual: 0, fechamento: 10, vencimento: 20, cor: "from-slate-800 to-slate-950" },
    ],
    orcamentos: [
      { id: "o1", categoriaId: "c4", limite: 1500, mesReferencia: monthKey(0) },
      { id: "o2", categoriaId: "c8", limite: 500, mesReferencia: monthKey(0) },
      { id: "o3", categoriaId: "c5", limite: 600, mesReferencia: monthKey(0) },
      { id: "o4", categoriaId: "c10", limite: 150, mesReferencia: monthKey(0) },
      { id: "o5", categoriaId: "c13", limite: 300, mesReferencia: monthKey(0) },
    ],
    metas: [
      { id: "m1", nome: "Fundo de emergência", tipo: "emergencia", valorAlvo: 50000, valorAcumulado: 24680, prazo: iso(365), criadoEm: pastMonth(12, 1) },
      { id: "m2", nome: "Viagem — Japão 2027", tipo: "viagem", valorAlvo: 25000, valorAcumulado: 7800, prazo: iso(450), criadoEm: pastMonth(6, 1) },
      { id: "m3", nome: "Entrada do apê", tipo: "casa", valorAlvo: 120000, valorAcumulado: 18400, prazo: iso(1100), criadoEm: pastMonth(3, 1) },
      { id: "m4", nome: "MBA internacional", tipo: "educacao", valorAlvo: 45000, valorAcumulado: 5200, prazo: iso(720), criadoEm: pastMonth(4, 1) },
    ],
    contribuicoesMeta: [
      { id: "cm1", metaId: "m1", valor: 2000, data: pastMonth(0, 10) },
      { id: "cm2", metaId: "m2", valor: 800, data: pastMonth(0, 12) },
      { id: "cm3", metaId: "m3", valor: 1500, data: pastMonth(0, 15) },
    ],
    investimentos: [
      { id: "i1", nome: "Tesouro IPCA+ 2035", tipo: "tesouro", valorInvestido: 18000, valorAtual: 19450, dataInicio: pastMonth(18, 1) },
      { id: "i2", nome: "ITSA4", tipo: "acoes", valorInvestido: 12500, valorAtual: 14280, dataInicio: pastMonth(14, 1) },
      { id: "i3", nome: "IVVB11", tipo: "etf", valorInvestido: 8000, valorAtual: 9120, dataInicio: pastMonth(10, 1) },
      { id: "i4", nome: "Bitcoin", tipo: "cripto", valorInvestido: 5000, valorAtual: 6840, dataInicio: pastMonth(8, 1) },
      { id: "i5", nome: "CDB 120% CDI", tipo: "cdb", valorInvestido: 10000, valorAtual: 10540, dataInicio: pastMonth(12, 1) },
    ],
    movimentacoesInvestimento: [
      { id: "mv1", investimentoId: "i1", tipo: "aporte", valor: 500, data: pastMonth(0, 5) },
      { id: "mv2", investimentoId: "i2", tipo: "aporte", valor: 1000, data: pastMonth(0, 8) },
    ],
    notificacoes: [
      { id: "n1", titulo: "Conta a vencer", mensagem: "Plano de saúde vence em 2 dias (R$ 489,00)", tipo: "warning", lida: false, criadoEm: new Date().toISOString() },
      { id: "n2", titulo: "Conta vencida", mensagem: "Internet fibra está atrasada há 10 dias", tipo: "danger", lida: false, criadoEm: new Date().toISOString() },
      { id: "n3", titulo: "Meta atualizada", mensagem: "Você contribuiu R$ 1.500 para Entrada do apê 🎉", tipo: "success", lida: false, criadoEm: new Date().toISOString() },
      { id: "n4", titulo: "Orçamento perto do limite", mensagem: "Alimentação atingiu 78% do orçamento mensal", tipo: "info", lida: true, criadoEm: new Date().toISOString() },
    ],
  };
}
