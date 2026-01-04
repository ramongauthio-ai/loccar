"use client";

import { useState, useEffect } from "react";
import { apiCall } from "@/lib/api";
import { Devolucao, Contrato, Cliente, Veiculo } from "@/types";

export default function DevolucoesPage() {
  const [devolucoes, setDevolucoes] = useState<Devolucao[]>([]);
  const [contratos, setContratos] = useState<Contrato[]>([]);
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [veiculos, setVeiculos] = useState<Veiculo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [resDevolucoes, resContratos, resClientes, resVeiculos] = await Promise.all([
          apiCall<Devolucao[]>("listar_devolucoes"),
          apiCall<Contrato[]>("listar_contratos"),
          apiCall<Cliente[]>("listar_clientes"),
          apiCall<Veiculo[]>("listar_veiculos")
        ]);

        if (resDevolucoes.sucesso && resDevolucoes.dados) setDevolucoes(resDevolucoes.dados);
        if (resContratos.sucesso && resContratos.dados) setContratos(resContratos.dados);
        if (resClientes.sucesso && resClientes.dados) setClientes(resClientes.dados);
        if (resVeiculos.sucesso && resVeiculos.dados) setVeiculos(resVeiculos.dados);
      } catch (error) {
        console.error("Erro ao carregar dados", error);
      }
      setLoading(false);
    };
    fetchData();
  }, []);

  const getInfo = (contratoId: number) => {
    const contrato = contratos.find(c => c.id === contratoId);
    if (!contrato) return { cliente: "N/A", veiculo: "N/A" };
    
    const cliente = clientes.find(c => c.id === contrato.clienteId);
    const veiculo = veiculos.find(v => v.id === contrato.veiculoId);
    
    return {
        cliente: cliente ? cliente.nome : "Cliente Removido",
        veiculo: veiculo ? `${veiculo.modelo} (${veiculo.placa})` : "Veículo Removido"
    };
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Controle de Devoluções</h1>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contrato</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cliente</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Veículo</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data Devolução</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">KM Devolução</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Combustível</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {loading ? (
              <tr>
                <td colSpan={7} className="px-6 py-4 text-center">Carregando...</td>
              </tr>
            ) : devolucoes.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-4 text-center text-gray-500">Nenhuma devolução registrada.</td>
              </tr>
            ) : (
              devolucoes.map((devolucao) => {
                const info = getInfo(devolucao.contratoId);
                return (
                  <tr key={devolucao.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {devolucao.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      #{devolucao.contratoId}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {info.cliente}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {info.veiculo}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(devolucao.dataDevolucao)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {devolucao.kmDevolucao} km
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {devolucao.combustivelNivel}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}