export interface Vehicle {
    id: number;
    marca: string;
    modelo: string;
    ano: number;
    placa: string;
    chassis: string;
    renavam?: string;
    cor?: string;
    valorDiaria: number;
    status: 'disponivel' | 'alugado' | 'manutencao';
    combustivel?: 'gasolina' | 'etanol' | 'flex' | 'diesel';
    km?: number;
    franquia?: number;
    seguro?: number;
    vencimentoSeguro?: string;
    observacoes?: string;
    fotos?: string[]; // array de base64 ou URLs
}

export type VehicleFormData = Omit<Vehicle, 'id'>;

export interface Maintenance {
    id: number;
    veiculoId: number;
    veiculo?: string; // marca/modelo
    tipo: 'preventiva' | 'corretiva' | 'preditiva' | 'estetica';
    oficina?: string;
    dataEntrada: string;
    previsaoSaida?: string;
    dataSaida?: string;
    valor: number;
    status: 'agendada' | 'em_andamento' | 'concluida';
    descricao?: string;
    observacoes?: string;
}
