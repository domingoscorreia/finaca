# Finora — Sistema de Gestão Financeira Pessoal

Sistema moderno e completo de gestão financeira pessoal com React, TypeScript e Tailwind CSS.

## 🚀 Funcionalidades

### Autenticação
- Login/Logout
- Persistência de sessão
- Perfil do usuário

### Dashboard
- Visão geral do patrimônio
- Gráficos de receitas, despesas e economia
- Insights inteligentes
- Próximas contas a vencer
- Últimas transações

### Receitas
- CRUD completo
- Categorias personalizadas
- Receitas recorrentes
- Filtros e busca
- Duplicar transações

### Despesas
- CRUD completo
- Controle de parcelamento
- Status (pago, pendente, vencido)
- Categorias personalizáveis
- Filtros avançados

### Contas Bancárias
- Múltiplas contas
- Saldo em tempo real
- Tipos: corrente, poupança, investimento, dinheiro

### Cartões de Crédito
- Controle de limite e fatura
- Múltiplos cartões
- Visualização de uso

### Orçamentos
- Limite por categoria
- Acompanhamento mensal
- Alertas de gastos

### Metas Financeiras
- Tipos: casa, carro, emergência, viagem, educação, personalizada
- Aportes e progresso
- Prazos e acompanhamento

### Investimentos
- Tipos: ações, ETF, fundos, tesouro, cripto, CDB, poupança
- Aportes e resgates
- Rentabilidade e gráficos
- Alocação por tipo

### Relatórios
- Fluxo de caixa (12 meses)
- Top categorias de gastos
- Exportação CSV
- Tabelas detalhadas

### Configurações
- Tema claro/escuro
- Backup de dados (JSON)
- Restauração de dados

## 🎨 Design

- **Paleta**: Sky (#0EA5E9), Emerald (#22C55E), neutros
- **Inspiração**: Revolut, Copilot Money, Nubank
- **Modo escuro**: Totalmente suportado
- **Responsivo**: Mobile-first
- **Animações**: Suaves e modernas

## 🛠️ Tecnologias

- **React 18** com TypeScript
- **React Router v6** para navegação
- **Context API** para estado global
- **Tailwind CSS** para estilização
- **Recharts** para gráficos
- **Lucide React** para ícones
- **LocalStorage** para persistência

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview
```

## 🎯 Uso

1. Acesse a aplicação
2. Faça login com qualquer credencial (demo mode)
3. Explore o dashboard com dados pré-carregados
4. Navegue pelas páginas usando a sidebar
5. Adicione suas receitas, despesas, metas e investimentos

## 📊 Estrutura de Dados

### LocalStorage Keys
- `finora:v1` — Dados financeiros completos
- `finora:authed` — Estado de autenticação
- `finora:theme` — Tema (light/dark)

### Tipos Principais
- `Receita` — Entradas financeiras
- `Despesa` — Saídas e contas
- `Conta` — Contas bancárias
- `Cartao` — Cartões de crédito
- `Orcamento` — Limites por categoria
- `Meta` — Objetivos financeiros
- `Investimento` — Ativos e aplicações

## 🔒 Segurança (Demo)

Este é um frontend demo. Para produção, implemente:
- Backend PHP 8+ com REST API
- MySQL 8+ para persistência
- JWT para autenticação
- Validação server-side
- Sanitização de inputs
- Proteção CSRF/XSS
- Rate limiting
- Logs de auditoria

## 📱 Funcionalidades Mobile

- Menu hamburger
- Sidebar colapsável
- Modais responsivos
- Touch-friendly

## 🎨 Personalização

### Cores
Edite `src/index.css` para alterar a paleta:
```css
--color-primary-500: #0ea5e9;
--color-success-500: #22c55e;
```

### Categorias
Adicione novas categorias em `src/lib/seed.ts`:
```typescript
{ id: "c14", nome: "Nova Categoria", tipo: "despesa", cor: "#hex", icone: "IconName" }
```

## 🔄 Reset de Dados

Para restaurar dados de demonstração:
1. Vá em Configurações
2. Clique em "Restaurar demo"
3. Confirme a ação

## 📈 Próximos Passos (Roadmap)

- [ ] Backend PHP + MySQL
- [ ] API REST completa
- [ ] Upload de comprovantes
- [ ] Notificações push
- [ ] Integração bancária (Open Finance)
- [ ] Exportação PDF/Excel
- [ ] Multi-usuário
- [ ] Relatórios avançados
- [ ] Previsões com IA
- [ ] App mobile nativo

## 👥 Créditos

Desenvolvido como demonstração de sistema financeiro completo.

## 📄 Licença

MIT License — Livre para uso pessoal e comercial.

---

**Nota**: Esta é uma versão frontend-only com persistência local. Para produção, implemente o backend conforme especificado no projeto original.
