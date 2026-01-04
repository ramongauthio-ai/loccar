"use client";

import { useState, useEffect } from "react";
import { apiCall } from "@/lib/api";
import { Multa, Contrato, Cliente } from "@/types";
import { Modal } from "@/components/ui/Modal";

export default function MultasPage() {
  const [multas, setMultas] = useState<Multa[]>([]);
  const [contratos, setContratos] = useState<Contrato[]>([]);
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMulta, setEditingMulta] = useState<Multa | null>(null);
  const [formData, setFormData] = useState<Partial<Multa>>({});

  const fetchData = async () => {
    setLoading(true);
    const [resMultas, resContratos, resClientes] = await Promise.all([
      apiCall<Multa[]>("listar_multas"),
      apiCall<Contrato[]>("listar_contratos"),
      apiCall<Cliente[]>("listar_clientes")
    ]);

    if (resMultas.sucesso && resMultas.dados) setMultas(resMultas.dados);
    if (resContratos.sucesso && resContratos.dados) setContratos(resContratos.dados);
    if (resClientes.sucesso && resClientes.dados) setClientes(resClientes.dados);
    
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const getClienteNome = (contratoId: number) => {
    const contrato = contratos.find(c => c.id === contratoId);
    if (!contrato) return "Contrato não encontrado";
    const cliente = clientes.find(c => c.id === contrato.clienteId);
    return cliente ? cliente.nome : "Cliente não encontrado";
  };

  const handleEdit = (multa: Multa) => {
    setEditingMulta(multa);
    setFormData(multa);
    setIsModalOpen(true);
  };

  const handleNew = () => {
    setEditingMulta(null);
    setFormData({
        status: 'pendente',
        dataMulta: new Date().toISOString().split('T')[0]
    });
    setIsModalOpen(true);
  };

  const handleSave = async () => {
    const action = editingMulta ? "editar_multa" : "criar_multa";
    const payload = editingMulta ? { ...formData, id: editingMulta.id } : formData;

    const res = await apiCall(action, "POST", payload);
    if (res.sucesso) {
        fetchData();
        setIsModalOpen(false);
    } else {
        alert("Erro ao salvar multa: " + res.mensagem);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Controle de Multas</h1>
        <button 
          onClick={handleNew}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
        >
          <i className="fas fa-plus"></i> Nova Multa
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contrato</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cliente</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Descrição</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Valor</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {loading ? (
              <tr><td colSpan={7} className="px-6 py-4 text-center">Carregando...</td></tr>
            ) : multas.length === 0 ? (
              <tr><td colSpan={7} className="px-6 py-4 text-center text-gray-500">Nenhuma multa registrada.</td></tr>
            ) : (
              multas.map((multa) => (
                <tr key={multa.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{multa.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">#{multa.contratoId}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{getClienteNome(multa.contratoId)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{multa.descricao}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">R$ {Number(multa.valor).toFixed(2)}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        multa.status === 'pago' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                        {multa.status === 'pago' ? 'Pago' : 'Pendente'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button onClick={() => handleEdit(multa)} className="text-blue-600 hover:text-blue-900 mr-4">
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
        title={editingMulta ? "Editar Multa" : "Nova Multa"}
        footer={
            <>
                <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">Cancelar</button>
                <button onClick={handleSave} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">Salvar</button>
            </>
        }
      >
        <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700">Contrato ID</label>
                <input 
                    type="number" 
                    name="contratoId" 
                    value={formData.contratoId || ''} 
                    onChange={handleChange} 
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Tipo de Multa</label>
                <select name="tipoMulta" value={formData.tipoMulta || ''} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2">
                    <option value="">Selecione...</option>
                    <option value="Transito">Trânsito</option>
                    <option value="Atraso">Atraso</option>
                    <option value="Danos">Danos</option>
                    <option value="Limpeza">Limpeza</option>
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
                <label className="block text-sm font-medium text-gray-700">Valor</label>
                <input 
                    type="number" 
                    name="valor" 
                    value={formData.valor || ''} 
                    onChange={handleChange} 
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Data da Multa</label>
                <input 
                    type="date" 
                    name="dataMulta" 
                    value={formData.dataMulta || ''} 
                    onChange={handleChange} 
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <select name="status" value={formData.status || 'pendente'} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2">
                    <option value="pendente">Pendente</option>
                    <option value="pago">Pago</option>
                </select>
            </div>
        </div>
      </Modal>
    </div>
  );
}