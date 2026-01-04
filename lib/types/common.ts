export interface User {
    id: number;
    nome: string;
    username: string;
    email: string;
    perfil: 'admin' | 'operador' | 'visualizador';
    ativo: boolean;
}

export interface SystemConfig {
    empresaNome: string;
    empresaCNPJ: string;
    empresaEndereco: string;
    empresaTelefone: string;
    empresaEmail: string;
    taxaAtraso: number;
    taxaCombustivel: number;
    limiteKM: number;
    prazoMultas: number;
    cidadeForo: string;
}

export interface ThemeColors {
    primary: string;
    secondary: string;
    bodyBg: string;
    cardBg: string;
    inputBg: string;
    inputText: string;
    sidebarBg: string;
    sidebarText: string;
    loginBg: string;
    loginCardBg: string;
    loginText: string;
}

export interface SystemIdentity {
    nomeSistema?: string;
    logoSidebar?: string; // base64
    logoLogin?: string; // base64
    favicon?: string; // base64
}

export interface Reserva {
    id: number;
    clienteId: number;
    clienteNome?: string;
    veiculoId: number;
    veiculoInfo?: string;
    dataInicio: string;
    dataFim: string;
    status: 'confirmada' | 'cancelada' | 'convertida';
    observacoes?: string;
}
