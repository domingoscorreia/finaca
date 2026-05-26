export type Usuario = {
  id: string;
  nome: string;
  email: string;
  avatar?: string;
  criadoEm: string;
};

export type CategoriaTipo = "receita" | "despesa";

export type Categoria = {
  id: string;
  nome: string;
  tipo: CategoriaTipo;
  cor: string;
  icone: string;
};

export type Receita = {
  id: string;
  categoriaId: string;
  descricao: string;
  valor: number;
  data: string; // ISO
  status: "recebido" | "pendente";
  recorrente: boolean;
  observacao?: string;
};

export type Despesa = {
  id: string;
  categoriaId: string;
  descricao: string;
  valor: number;
  vencimento: string; // ISO
  pagamento?: string; // ISO
  status: "pago" | "pendente" | "vencido";
  parcelas: number;
  parcelaAtual?: number;
  observacao?: string;
};

export type Conta = {
  id: string;
  nome: string;
  tipo: "corrente" | "poupanca" | "investimento" | "dinheiro";
  banco?: string;
  saldo: number;
  cor: string;
  icone: string;
};

export type Cartao = {
  id: string;
  nome: string;
  bandeira: string;
  limite: number;
  faturaAtual: number;
  fechamento: number; // dia do mês
  vencimento: number; // dia do mês
  cor: string;
};

export type Orcamento = {
  id: string;
  categoriaId: string;
  limite: number;
  mesReferencia: string; // YYYY-MM
};

export type Meta = {
  id: string;
  nome: string;
  tipo: "casa" | "carro" | "emergencia" | "viagem" | "educacao" | "personalizada";
  valorAlvo: number;
  valorAcumulado: number;
  prazo: string; // ISO
  criadoEm: string;
};

export type ContribuicaoMeta = {
  id: string;
  metaId: string;
  valor: number;
  data: string;
};

export type Investimento = {
  id: string;
  nome: string;
  tipo: "acoes" | "etf" | "fundo" | "tesouro" | "cripto" | "cdb" | "poupanca" | "outro";
  valorInvestido: number;
  valorAtual: number;
  dataInicio: string;
};

export type MovimentacaoInvestimento = {
  id: string;
  investimentoId: string;
  tipo: "aporte" | "resgate";
  valor: number;
  data: string;
};

export type Notificacao = {
  id: string;
  titulo: string;
  mensagem: string;
  tipo: "info" | "warning" | "danger" | "success";
  lida: boolean;
  criadoEm: string;
};

export type AppData = {
  usuario: Usuario;
  categorias: Categoria[];
  receitas: Receita[];
  despesas: Despesa[];
  contas: Conta[];
  cartoes: Cartao[];
  orcamentos: Orcamento[];
  metas: Meta[];
  contribuicoesMeta: ContribuicaoMeta[];
  investimentos: Investimento[];
  movimentacoesInvestimento: MovimentacaoInvestimento[];
  notificacoes: Notificacao[];
};
