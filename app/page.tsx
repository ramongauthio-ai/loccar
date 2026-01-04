"use client";

import { useEffect, useState } from "react";
import { apiCall } from "@/lib/api";
import { Veiculo, Contrato, Cliente } from "@/types";
import { 
  Car, 
  FileText, 
  Wallet, 
  AlertTriangle, 
  Calendar,
  CheckCircle,
  Clock
} from "lucide-react";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalVeiculos: 0,
    veiculosAlugados: 0,
    veiculosDisponiveis: 0,
    faturamentoMes: 0,
    contratosAtivos: 0,
    clientesTotal: 0
  });
  
  const [proximasDevolucoes, setProximasDevolucoes] = useState<Contrato[]>([]);
  const [veiculosManutencao, setVeiculosManutencao] = useState<Veiculo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      const [veiculosRes, contratosRes, clientesRes] = await Promise.all([
        apiCall<Veiculo[]>("listar_veiculos"),
        apiCall<Contrato[]>("listar_contratos"),
        apiCall<Cliente[]>("listar_clientes")
      ]);

      if (veiculosRes.sucesso && veiculosRes.dados) {
        const veiculos = veiculosRes.dados;
        const total = veiculos.length;
        const alugados = veiculos.filter(v => v.status === 'alugado').length;
        const manutencao = veiculos.filter(v => v.status === 'manutencao');
        
        setStats(prev => ({
          ...prev,
          totalVeiculos: total,
          veiculosAlugados: alugados,
          veiculosDisponiveis: total - alugados - manutencao.length
        }));
        setVeiculosManutencao(manutencao);
      }

      if (clientesRes.sucesso && clientesRes.dados) {
        setStats(prev => ({ ...prev, clientesTotal: clientesRes.dados.length }));
      }

      if (contratosRes.sucesso && contratosRes.dados) {
        const contratos = contratosRes.dados;
        const hoje = new Date();
        const mesAtual = hoje.getMonth();
        const anoAtual = hoje.getFullYear();
        
        // Faturamento Mês
        const faturamento = contratos.reduce((acc, c) => {
            if (!c.dataInicio || c.status === 'cancelado') return acc;
            const data = new Date(c.dataInicio);
            if (data.getMonth() === mesAtual && data.getFullYear() === anoAtual) {
                return acc + (Number(c.valorTotal) || 0);
            }
            return acc;
        }, 0);

        const ativos = contratos.filter(c => c.status === 'ativo').length;

        setStats(prev => ({ 
            ...prev, 
            faturamentoMes: faturamento,
            contratosAtivos: ativos
        }));

        // Próximas Devoluções (próximos 7 dias)
        const proximas = contratos.filter(c => {
          if (c.status !== 'ativo') return false;
          const fim = new Date(c.dataFim);
          const diffTime = fim.getTime() - hoje.getTime();
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
          return diffDays >= 0 && diffDays <= 7;
        }).sort((a, b) => new Date(a.dataFim).getTime() - new Date(b.dataFim).getTime())
          .slice(0, 5);

        setProximasDevolucoes(proximas);
      }

      setLoading(false);
    }

    loadData();
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <div className="text-sm text-gray-500">
            {new Date().toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>

      {/* Cards de Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Veículos Disponíveis */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Veículos Disponíveis</p>
              <h3 className="text-2xl font-bold text-gray-800 mt-1">{loading ? "..." : stats.veiculosDisponiveis}</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center">
                <CheckCircle className="w-3 h-3 mr-1" />
                Prontos para locação
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
              <Car className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Contratos Ativos */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Locações Ativas</p>
              <h3 className="text-2xl font-bold text-gray-800 mt-1">{loading ? "..." : stats.contratosAtivos}</h3>
              <p className="text-xs text-blue-600 mt-1 flex items-center">
                <Clock className="w-3 h-3 mr-1" />
                Em andamento
              </p>
            </div>
            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Manutenção */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Em Manutenção</p>
              <h3 className="text-2xl font-bold text-gray-800 mt-1">{loading ? "..." : veiculosManutencao.length}</h3>
              <p className="text-xs text-orange-600 mt-1 flex items-center">
                <AlertTriangle className="w-3 h-3 mr-1" />
                Indisponíveis
              </p>
            </div>
            <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Faturamento */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Faturamento (Mês)</p>
              <h3 className="text-2xl font-bold text-gray-800 mt-1">{loading ? "..." : formatCurrency(stats.faturamentoMes)}</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center">
                <Calendar className="w-3 h-3 mr-1" />
                Mês atual
              </p>
            </div>
            <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
              <Wallet className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Próximas Devoluções */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-800">Próximas Devoluções</h2>
            <span className="text-xs font-medium bg-blue-100 text-blue-800 px-2 py-1 rounded-full">7 Dias</span>
          </div>
          <div className="p-0">
            {loading ? (
                <div className="p-6 text-center text-gray-500">Carregando...</div>
            ) : proximasDevolucoes.length === 0 ? (
                <div className="p-6 text-center text-gray-500">Nenhuma devolução prevista para os próximos dias.</div>
            ) : (
                <div className="divide-y divide-gray-100">
                    {proximasDevolucoes.map(contrato => (
                        <div key={contrato.id} className="p-4 hover:bg-gray-50 transition-colors flex items-center justify-between">
                            <div>
                                <p className="font-medium text-gray-800">Contrato #{contrato.id}</p>
                                <p className="text-sm text-gray-500">{formatDate(contrato.dataFim)}</p>
                            </div>
                            <div className="text-right">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                    {contrato.status}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
          </div>
        </div>

        {/* Veículos em Manutenção */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-800">Veículos em Manutenção</h2>
            <span className="text-xs font-medium bg-orange-100 text-orange-800 px-2 py-1 rounded-full">Atenção</span>
          </div>
          <div className="p-0">
            {loading ? (
                <div className="p-6 text-center text-gray-500">Carregando...</div>
            ) : veiculosManutencao.length === 0 ? (
                <div className="p-6 text-center text-gray-500">Nenhum veículo em manutenção.</div>
            ) : (
                <div className="divide-y divide-gray-100">
                    {veiculosManutencao.map(veiculo => (
                        <div key={veiculo.id} className="p-4 hover:bg-gray-50 transition-colors flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <div className="h-10 w-10 bg-gray-200 rounded-lg flex items-center justify-center">
                                    <Car className="h-5 w-5 text-gray-500" />
                                </div>
                                <div>
                                    <p className="font-medium text-gray-800">{veiculo.marca} {veiculo.modelo}</p>
                                    <p className="text-sm text-gray-500">{veiculo.placa}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                                    Ver Detalhes
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}