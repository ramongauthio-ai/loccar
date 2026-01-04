"use client";

import { useState, useEffect } from "react";
import { apiCall } from "@/lib/api";
import { Contrato, Veiculo, Cliente } from "@/types";

export default function RelatoriosPage() {
  const [loading, setLoading] = useState(true);
  const [contratos, setContratos] = useState<Contrato[]>([]);
  const [veiculos, setVeiculos] = useState<Veiculo[]>([]);
  const [clientes, setClientes] = useState<Cliente[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const [resContratos, resVeiculos, resClientes] = await Promise.all([
        apiCall<Contrato[]>("listar_contratos"),
        apiCall<Veiculo[]>("listar_veiculos"),
        apiCall<Cliente[]>("listar_clientes")
      ]);

      if (resContratos.sucesso && resContratos.dados) setContratos(resContratos.dados);
      if (resVeiculos.sucesso && resVeiculos.dados) setVeiculos(resVeiculos.dados);
      if (resClientes.sucesso && resClientes.dados) setClientes(resClientes.dados);
      
      setLoading(false);
    };
    fetchData();
  }, []);

  const getMonthlyStats = () => {
    const dadosMeses = new Map();
    const hoje = new Date();

    for (let i = 5; i >= 0; i--) {
        const d = new Date(hoje.getFullYear(), hoje.getMonth() - i, 1);
        const chave = `${d.getMonth() + 1}/${d.getFullYear()}`;
        const nomeMes = d.toLocaleDateString('pt-BR', { month: 'long' });
        const nomeMesCap = nomeMes.charAt(0).toUpperCase() + nomeMes.slice(1);

        dadosMeses.set(chave, {
            label: `${nomeMesCap}/${d.getFullYear()}`,
            locacoes: 0,
            receita: 0
        });
    }

    contratos.forEach(c => {
        if (!c.dataInicio || c.status === 'cancelado') return;

        const data = new Date(c.dataInicio);
        const chave = `${data.getMonth() + 1}/${data.getFullYear()}`;

        if (dadosMeses.has(chave)) {
            const dados = dadosMeses.get(chave);
            dados.locacoes++;
            dados.receita += (Number(c.valorTotal) || 0);
            dadosMeses.set(chave, dados);
        }
    });

    return Array.from(dadosMeses.values());
  };

  const getTopVeiculos = () => {
    const contagem: Record<number, number> = {};
    contratos.forEach(c => {
      if (!c.veiculoId || c.status === 'cancelado') return;
      contagem[c.veiculoId] = (contagem[c.veiculoId] || 0) + 1;
    });

    return Object.entries(contagem)
      .map(([id, qtd]) => {
        const veiculo = veiculos.find(v => v.id == Number(id));
        return { veiculo, qtd };
      })
      .filter(item => item.veiculo)
      .sort((a, b) => b.qtd - a.qtd)
      .slice(0, 5);
  };

  const getTopClientes = () => {
    const contagem: Record<number, number> = {};
    contratos.forEach(c => {
      if (!c.clienteId || c.status === 'cancelado') return;
      contagem[c.clienteId] = (contagem[c.clienteId] || 0) + 1;
    });

    return Object.entries(contagem)
      .map(([id, qtd]) => {
        const cliente = clientes.find(c => c.id == Number(id));
        return { cliente, qtd };
      })
      .filter(item => item.cliente)
      .sort((a, b) => b.qtd - a.qtd)
      .slice(0, 5);
  };

  if (loading) {
    return <div className="text-center p-8">Carregando relatórios...</div>;
  }

  const monthlyStats = getMonthlyStats();
  const topVeiculos = getTopVeiculos();
  const topClientes = getTopClientes();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Relatórios</h1>

      {/* Receita Mensal */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-4 text-gray-700">Receita Mensal (Últimos 6 Meses)</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mês/Ano</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Locações</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Receita</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ticket Médio</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {monthlyStats.map((stat, idx) => (
                <tr key={idx}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{stat.label}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{stat.locacoes}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">R$ {stat.receita.toFixed(2)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    R$ {(stat.locacoes > 0 ? stat.receita / stat.locacoes : 0).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Top Veículos */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-700">Top 5 Veículos Mais Locados</h2>
          {topVeiculos.length === 0 ? (
            <p className="text-gray-500 text-center py-4">Nenhum dado disponível.</p>
          ) : (
            <div className="space-y-4">
              {topVeiculos.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-900">{item.veiculo?.modelo}</div>
                    <div className="text-xs text-gray-500">{item.veiculo?.placa}</div>
                  </div>
                  <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                    {item.qtd} locações
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Top Clientes */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-700">Top 5 Clientes</h2>
          {topClientes.length === 0 ? (
            <p className="text-gray-500 text-center py-4">Nenhum dado disponível.</p>
          ) : (
            <div className="space-y-4">
              {topClientes.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-900">{item.cliente?.nome}</div>
                    <div className="text-xs text-gray-500">{item.cliente?.email || item.cliente?.telefone || 'Sem contato'}</div>
                  </div>
                  <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                    {item.qtd} locações
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}