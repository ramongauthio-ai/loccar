export interface Contract {
    id: number;
    clienteId: number;
    clienteNome?: string;
    veiculoId: number;
    veiculoInfo?: string; // marca/modelo/placa
    dataInicio: string;
    dataFim: string;
    valorTotal: number;
    valorPago: number;
    formaPagamento?: string;
    statusPagamento: 'pendente' | 'parcial' | 'pago';
    status: 'ativo' | 'concluido' | 'cancelado';
    observacoes?: string;
    kmInicial?: number;
    kmFinal?: number;
    nivelCombustivelInicial?: string;
    nivelCombustivelFinal?: string;
}

export type ContractFormData = Omit<Contract, 'id' | 'clienteNome' | 'veiculoInfo' | 'valorPago'>;

export interface Devolucao {
    id: number;
    contratoId: number;
    clienteNome?: string;
    veiculoInfo?: string;
    dataDevolucao: string;
    kmFinal: number;
    nivelCombustivel: string;
    estadoVeiculo?: string;
    multasAplicadas?: number;
    observacoes?: string;
}

export interface Multa {
    id: number;
    contratoId: number;
    clienteNome?: string;
    tipo: 'transito' | 'atraso' | 'dano' | 'combustivel' | 'km_excedente' | 'outro';
    descricao: string;
    valor: number;
    status: 'pendente' | 'pago';
    data: string;
    dataPagamento?: string;
}
