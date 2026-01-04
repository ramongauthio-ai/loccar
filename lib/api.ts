import { ApiResponse, Cliente, Veiculo, Contrato, Devolucao, Multa, Manutencao, Transacao } from '@/types';

// Configuração
const USE_MOCK = true; // Força o uso do Mock por padrão nesta migração
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost/api.php';
const STORAGE_KEY = 'locadora_nextjs_data';

// --- MOCK DATA LOGIC ---

interface MockDB {
  clientes: Cliente[];
  veiculos: Veiculo[];
  contratos: Contrato[];
  devolucoes: Devolucao[];
  multas: Multa[];
  manutencoes: Manutencao[];
  financeiro: Transacao[];
  usuarios: any[];
}

const defaultData: MockDB = {
  clientes: [
    { id: 1, nome: "João Silva", cpf: "123.456.789-00", email: "joao@email.com", telefone: "(11) 99999-9999", cidade: "São Paulo", estado: "SP", status: "ativo" } as any
  ],
  veiculos: [
    { id: 1, marca: "Toyota", modelo: "Corolla", placa: "ABC-1234", ano: 2023, cor: "Prata", valor_diaria: 150, km: 10000, status: "disponivel" },
    { id: 2, marca: "Honda", modelo: "Civic", placa: "XYZ-9876", ano: 2022, cor: "Preto", valor_diaria: 180, km: 15000, status: "alugado" }
  ],
  contratos: [],
  devolucoes: [],
  multas: [],
  manutencoes: [],
  financeiro: [],
  usuarios: [
    { id: 1, username: "admin", password: "admin", nome: "Administrador" }
  ]
};

function loadFromStorage(): MockDB {
  if (typeof window === 'undefined') return defaultData;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return { ...defaultData, ...JSON.parse(stored) };
    }
  } catch (e) {
    console.warn("Erro ao carregar dados locais", e);
  }
  return defaultData;
}

function saveToStorage(data: MockDB) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error("Erro ao salvar dados locais", e);
  }
}

// Simula delay de rede
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

async function mockHandler(acao: string, method: string, body: any): Promise<ApiResponse<any>> {
  await delay(300); // 300ms delay
  const db = loadFromStorage();

  console.log(`[MOCK API] ${method} ${acao}`, body);

  switch (acao) {
    // --- AUTH ---
    case 'login':
      const { username, password } = body || {};
      const user = db.usuarios.find(u => u.username === username && (u.password === password || password === 'admin')); // Senha admin mestre
      if (user) return { sucesso: true, dados: { token: "mock-token", ...user } };
      return { sucesso: false, mensagem: "Usuário ou senha inválidos" };

    // --- CLIENTES ---
    case 'listar_clientes':
      return { sucesso: true, dados: db.clientes };
    case 'criar_cliente':
    case 'editar_cliente':
      const novoCliente = { ...body, id: body.id || Date.now() };
      if (body.id) {
        db.clientes = db.clientes.map(c => c.id === body.id ? novoCliente : c);
      } else {
        db.clientes.push(novoCliente);
      }
      saveToStorage(db);
      return { sucesso: true, dados: novoCliente };
    case 'excluir_cliente':
      db.clientes = db.clientes.filter(c => c.id !== body.id);
      saveToStorage(db);
      return { sucesso: true };

    // --- VEICULOS ---
    case 'listar_veiculos':
      return { sucesso: true, dados: db.veiculos };
    case 'criar_veiculo':
    case 'editar_veiculo':
      const novoVeiculo = { ...body, id: body.id || Date.now() };
      if (body.id) {
        db.veiculos = db.veiculos.map(v => v.id === body.id ? novoVeiculo : v);
      } else {
        db.veiculos.push(novoVeiculo);
      }
      saveToStorage(db);
      return { sucesso: true, dados: novoVeiculo };
    case 'excluir_veiculo':
      db.veiculos = db.veiculos.filter(v => v.id !== body.id);
      saveToStorage(db);
      return { sucesso: true };

    // --- CONTRATOS ---
    case 'listar_contratos':
      return { sucesso: true, dados: db.contratos };
    case 'criar_contrato':
    case 'editar_contrato':
      const novoContrato = { ...body, id: body.id || Date.now() };
      if (!body.id) {
        // Atualiza status do veículo para alugado
        const vIndex = db.veiculos.findIndex(v => v.id === Number(novoContrato.veiculoId));
        if (vIndex >= 0) {
          db.veiculos[vIndex].status = 'alugado';
        }
        db.contratos.push(novoContrato);
      } else {
        db.contratos = db.contratos.map(c => c.id === body.id ? novoContrato : c);
      }
      saveToStorage(db);
      return { sucesso: true, dados: novoContrato };
    case 'excluir_contrato':
      const contrato = db.contratos.find(c => c.id === body.id);
      if (contrato) {
        // Libera o veículo se o contrato for excluído
        const vIndex = db.veiculos.findIndex(v => v.id === Number(contrato.veiculoId));
        if (vIndex >= 0) db.veiculos[vIndex].status = 'disponivel';
      }
      db.contratos = db.contratos.filter(c => c.id !== body.id);
      saveToStorage(db);
      return { sucesso: true };

    // --- DEVOLUCOES ---
    case 'listar_devolucoes':
      return { sucesso: true, dados: db.devolucoes };
    case 'criar_devolucao':
      const devolucao = { ...body, id: Date.now() };
      db.devolucoes.push(devolucao);
      
      // Atualiza contrato para finalizado
      const cIndex = db.contratos.findIndex(c => c.id === Number(devolucao.contratoId));
      if (cIndex >= 0) {
        db.contratos[cIndex].status = 'finalizado';
        // Libera veículo
        const vId = db.contratos[cIndex].veiculoId;
        const vIndex2 = db.veiculos.findIndex(v => v.id === Number(vId));
        if (vIndex2 >= 0) {
            db.veiculos[vIndex2].status = 'disponivel';
            db.veiculos[vIndex2].km = Number(devolucao.kmDevolucao); // Atualiza KM
        }
      }
      saveToStorage(db);
      return { sucesso: true, dados: devolucao };

    // --- MULTAS ---
    case 'listar_multas':
      return { sucesso: true, dados: db.multas };
    case 'criar_multa':
    case 'editar_multa':
      const novaMulta = { ...body, id: body.id || Date.now() };
      if (body.id) {
        db.multas = db.multas.map(m => m.id === body.id ? novaMulta : m);
      } else {
        db.multas.push(novaMulta);
      }
      saveToStorage(db);
      return { sucesso: true, dados: novaMulta };

    // --- MANUTENCOES (REVISOES) ---
    case 'listar_manutencoes':
      return { sucesso: true, dados: db.manutencoes };
    case 'criar_manutencao':
    case 'editar_manutencao':
      const novaManutencao = { ...body, id: body.id || Date.now() };
      if (body.id) {
        db.manutencoes = db.manutencoes.map(m => m.id === body.id ? novaManutencao : m);
      } else {
        db.manutencoes.push(novaManutencao);
        // Atualiza status veículo
        const vMIndex = db.veiculos.findIndex(v => v.id === Number(novaManutencao.veiculoId));
        if (vMIndex >= 0) db.veiculos[vMIndex].status = 'manutencao';
      }
      saveToStorage(db);
      return { sucesso: true, dados: novaManutencao };

    // --- FINANCEIRO ---
    case 'listar_financeiro':
    case 'listar_transacoes':
      return { sucesso: true, dados: db.financeiro };
    case 'criar_transacao':
    case 'editar_transacao':
      const novaTransacao = { ...body, id: body.id || Date.now() };
      if (body.id) {
        db.financeiro = db.financeiro.map(t => t.id === body.id ? novaTransacao : t);
      } else {
        db.financeiro.push(novaTransacao);
      }
      saveToStorage(db);
      return { sucesso: true, dados: novaTransacao };
    case 'excluir_transacao':
      db.financeiro = db.financeiro.filter(t => t.id !== body.id);
      saveToStorage(db);
      return { sucesso: true };

    default:
      return { sucesso: false, mensagem: `Ação Mock não implementada: ${acao}` };
  }
}

// --- MAIN EXPORT ---

export async function apiCall<T>(
  acao: string, 
  method: 'GET' | 'POST' = 'GET', 
  body: any = null
): Promise<ApiResponse<T>> {
  
  if (USE_MOCK) {
    return mockHandler(acao, method, body);
  }

  try {
    let url = `${API_BASE_URL}?acao=${acao}`;
    
    const options: RequestInit = {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    if (method === 'GET' && body) {
      const params = new URLSearchParams(body).toString();
      url += `&${params}`;
    } else if (method === 'POST' && body) {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(url, options);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Erro na API (${acao}):`, error);
    return { sucesso: false, mensagem: 'Erro de conexão com o servidor.' };
  }
}