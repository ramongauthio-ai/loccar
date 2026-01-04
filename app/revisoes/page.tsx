"use client";

import { useState, useEffect } from "react";
import { apiCall } from "@/lib/api";
import { Manutencao, Veiculo } from "@/types";
import { Modal } from "@/components/ui/Modal";

export default function RevisoesPage() {
  const [manutencoes, setManutencoes] = useState<Manutencao[]>([]);
  const [veiculos, setVeiculos] = useState<Veiculo[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingManutencao, setEditingManutencao] = useState<Manutencao | null>(null);
  const [formData, setFormData] = useState<Partial<Manutencao>>({});

  const fetchData = async () => {
    setLoading(true);
    const [resManutencoes, resVeiculos] = await Promise.all([
      apiCall<Manutencao[]>("listar_manutencoes"),
      apiCall<Veiculo[]>("listar_veiculos")
    ]);

    if (resManutencoes.sucesso && resManutencoes.dados) setManutencoes(resManutencoes.dados);
    if (resVeiculos.sucesso && resVeiculos.dados) setVeiculos(resVeiculos.dados);
    
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const getVeiculoInfo = (id: number) => {
    const veiculo = veiculos.find(v => v.id === id);
    return veiculo ? `${veiculo.modelo} (${veiculo.placa})` : "Veículo não encontrado";
  };

  const handleEdit = (manutencao: Manutencao) => {
    setEditingManutencao(manutencao);
    setFormData(manutencao);
    setIsModalOpen(true);
  };

  const handleNew = () => {
    setEditingManutencao(null);
    setFormData({
        status: 'agendada',
        dataInicio: new Date().toISOString().split('T')[0]
    });
    setIsModalOpen(true);
  };

  const handleSave = async () => {
    const action = editingManutencao ? "editar_manutencao" : "criar_manutencao";
    const payload = editingManutencao ? { ...formData, id: editingManutencao.id } : formData;

    const res = await apiCall(action, "POST", payload);
    if (res.sucesso) {
        fetchData();
        setIsModalOpen(false);
    } else {
        alert("Erro ao salvar manutenção: " + res.mensagem);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
        case 'agendada': return <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">Agendada</span>;
        case 'em_andamento': return <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">Em Andamento</span>;
        case 'concluida': return <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">Concluída</span>;
        default: return <span>{status}</span>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Controle de Revisões e Manutenções</h1>
        <button 
          onClick={handleNew}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
        >
          <i className="fas fa-plus"></i> Nova Manutenção
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Veículo</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Descrição</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data Início</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Custo</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {loading ? (
              <tr><td colSpan={7} className="px-6 py-4 text-center">Carregando...</td></tr>
            ) : manutencoes.length === 0 ? (
              <tr><td colSpan={7} className="px-6 py-4 text-center text-gray-500">Nenhuma manutenção registrada.</td></tr>
            ) : (
              manutencoes.map((manutencao) => (
                <tr key={manutencao.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{manutencao.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{getVeiculoInfo(manutencao.veiculoId)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{manutencao.descricao}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(manutencao.dataInicio).toLocaleDateString('pt-BR')}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">R$ {Number(manutencao.custo).toFixed(2)}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(manutencao.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button onClick={() => handleEdit(manutencao)} className="text-blue-600 hover:text-blue-900 mr-4">
                        <i className="fas fa-edit"></i>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingManutencao ? "Editar Manutenção" : "Nova Manutenção"}
        footer={
            <>
                <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">Cancelar</button>
                <button onClick={handleSave} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">Salvar</button>
            </>
        }
      >
        <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700">Veículo</label>
                <select name="veiculoId" value={formData.veiculoId || ''} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2">
                    <option value="">Selecione...</option>
                    {veiculos.map(v => (
                        <option key={v.id} value={v.id}>{v.modelo} - {v.placa}</option>
                    ))}
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Descrição</label>
                <input 
                    type="text" 
                    name="descricao" 
                    value={formData.descricao || ''} 
                    onChange={handleChange} 
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Oficina</label>
                <input 
                    type="text" 
                    name="oficina" 
                    value={formData.oficina || ''} 
                    onChange={handleChange} 
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Data Início</label>
                <input 
                    type="date" 
                    name="dataInicio" 
                    value={formData.dataInicio || ''} 
                    onChange={handleChange} 
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Previsão Fim</label>
                <input 
                    type="date" 
                    name="dataFimPrevisao" 
                    value={formData.dataFimPrevisao || ''} 
                    onChange={handleChange} 
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Custo Estimado/Real</label>
                <input 
                    type="number" 
                    name="custo" 
                    value={formData.custo || ''} 
                    onChange={handleChange} 
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <select name="status" value={formData.status || 'agendada'} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2">
                    <option value="agendada">Agendada</option>
                    <option value="em_andamento">Em Andamento</option>
                    <option value="concluida">Concluída</option>
                </select>
            </div>
        </div>
      </Modal>
    </div>
  );
}