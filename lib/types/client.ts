export interface Client {
    id: number;
    nome: string;
    cpf_cnpj: string;
    tipo: 'pf' | 'pj'; // pessoa física ou jurídica
    email?: string;
    telefone: string;
    nascimento?: string; // data de nascimento ou fundação
    endereco?: string;
    numero?: string;
    bairro?: string;
    cidade?: string;
    estado?: string;
    cep?: string;
    cnh?: string;
    foto?: string; // base64 ou URL
    dataCadastro: string;
}

export type ClientFormData = Omit<Client, 'id' | 'dataCadastro'>;
