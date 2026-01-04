export interface Cliente {
  id: number;
  nome: string;
  cpf: string;
  email?: string;
  telefone?: string;
  cep?: string;
  endereco?: string;
  numero?: string;
  bairro?: string;
  cidade?: string;
  estado?: string;
  dataNascimento?: string;
  cnh?: string;
  foto?: string; // Base64
}

export interface Veiculo {
  id: number;
  marca: string;
  modelo: string;
  placa: string;
  ano: number;
  cor: string;
  renavam?: string;
  valor_diaria: number;
  valor_franquia?: number;
  km: number;
  status: 'disponivel' | 'alugado' | 'manutencao';
  foto?: string; // Base64
}

export interface Contrato {
  id: number;
  clienteId: number;
  veiculoId: number;
  dataContrato: string;
  dataInicio: string;
  dataFim: string;
  valorTotal: number;
  valorPago?: number;
  status: 'ativo' | 'finalizado' | 'reservado' | 'cancelado';
  conteudo?: string; // HTML do contrato
  observacoes?: string;
}

export interface Transacao {
  id: number;
  tipo: 'receita' | 'despesa';
  descricao: string;
  valor: number;
  data: string;
  categoria: string;
  status: 'pago' | 'pendente' | 'atrasado';
  contratoId?: number;
}

export interface Devolucao {
  id: number;
  contratoId: number;
  dataDevolucao: string;
  kmDevolucao: number;
  combustivelNivel: string;
  observacoes?: string;
}

export interface Multa {
  id: number;
  contratoId: number;
  tipoMulta: string;
  descricao: string;
  valor: number;
  dataMulta: string;
  status: 'pendente' | 'pago';
}

export interface Manutencao {
  id: number;
  veiculoId: number;
  dataInicio: string;
  dataFimPrevisao?: string;
  dataFimReal?: string;
  descricao: string;
  custo: number;
  status: 'agendada' | 'em_andamento' | 'concluida';
  oficina?: string;
}

export interface ApiResponse<T = any> {
  sucesso: boolean;
  mensagem?: string;
  dados?: T;
}
