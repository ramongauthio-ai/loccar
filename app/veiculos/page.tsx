"use client";

import { useState, useEffect } from "react";
import { apiCall } from "@/lib/api";
import { Veiculo } from "@/types";
import { VeiculoModal } from "@/components/modals/VeiculoModal";

export default function VeiculosPage() {
  const [veiculos, setVeiculos] = useState<Veiculo[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVeiculo, setEditingVeiculo] = useState<Veiculo | null>(null);

  const fetchVeiculos = async () => {
    setLoading(true);
    const response = await apiCall<Veiculo[]>("listar_veiculos");
    if (response.sucesso && response.dados) {
      setVeiculos(response.dados);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchVeiculos();
  }, []);

  const handleEdit = (veiculo: Veiculo) => {
    setEditingVeiculo(veiculo);
    setIsModalOpen(true);
  };

  const handleNew = () => {
    setEditingVeiculo(null);
    setIsModalOpen(true);
  };

  const handleSave = async (veiculo: Partial<Veiculo>) => {
    const action = editingVeiculo ? "editar_veiculo" : "criar_veiculo";
    const payload = editingVeiculo ? { ...veiculo, id: editingVeiculo.id } : veiculo;
    
    const res = await apiCall(action, "POST", payload);
    
    if (res.sucesso) {
      fetchVeiculos();
      setIsModalOpen(false);
    } else {
      alert("Erro ao salvar veículo: " + res.mensagem);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Tem certeza que deseja excluir este veículo?")) return;
    
    const res = await apiCall("excluir_veiculo", "POST", { id });
    if (res.sucesso) {
      fetchVeiculos();
    } else {
      alert("Erro ao excluir: " + res.mensagem);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'disponivel':
        return <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">Disponível</span>;
      case 'locado':
        return <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">Locado</span>;
      case 'manutencao':
        return <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">Manutenção</span>;
      default:
        return <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">{status}</span>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Veículos</h1>
        <button 
          onClick={handleNew}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
        >
          <i className="fas fa-plus"></i> Novo Veículo
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Veículo</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Placa</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Diária</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {loading ? (
              <tr>
                <td colSpan={5} className="px-6 py-4 text-center">Carregando...</td>
              </tr>
            ) : veiculos.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-4 text-center text-gray-500">Nenhum veículo encontrado.</td>
              </tr>
            ) : (
              veiculos.map((veiculo) => (
                <tr key={veiculo.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-500">
                        <i className="fas fa-car"></i>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{veiculo.marca} {veiculo.modelo}</div>
                        <div className="text-sm text-gray-500">{veiculo.ano} • {veiculo.cor}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono">{veiculo.placa}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(veiculo.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    R$ {Number(veiculo.valor_diaria || 0).toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button 
                      onClick={() => handleEdit(veiculo)}
                      className="text-blue-600 hover:text-blue-900 mr-4"
                    >
                      <i className="fas fa-edit"></i>
                    </button>
                    <button 
                      onClick={() => handleDelete(veiculo.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      <i className="fas fa-trash"></i>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <VeiculoModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        veiculo={editingVeiculo}
      />
    </div>
  );
}