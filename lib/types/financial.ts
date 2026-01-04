export interface Transaction {
    id: number;
    tipo: 'receita' | 'despesa';
    categoria: string;
    descricao: string;
    valor: number;
    desconto?: number;
    data: string;
    status: 'pago' | 'pendente' | 'atrasado';
    formaPagamento?: 'dinheiro' | 'pix' | 'cartao_credito' | 'cartao_debito' | 'boleto' | 'transferencia';
    contratoId?: number; // vinculado a uma locação
    observacoes?: string;
    comprovante?: string; // base64 ou URL
}

export type TransactionFormData = Omit<Transaction, 'id'>;

export interface FinancialSummary {
    receitaMes: number;
    despesaMes: number;
    saldoMes: number;
    aVencer: number;
    receitaComparacao: number; // percentual vs mês anterior
    despesaComparacao: number;
}

export interface DespesaFixa {
    id: number;
    descricao: string;
    categoria: string;
    valor: number;
    vencimento: number; // dia do mês
    ativa: boolean;
}
