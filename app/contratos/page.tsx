"use client";

import { useState, useEffect } from "react";
import { apiCall } from "@/lib/api";
import { Contrato, Cliente, Veiculo, Devolucao } from "@/types";
import { ContratoModal } from "@/components/modals/ContratoModal";
import { DevolucaoModal } from "@/components/modals/DevolucaoModal";

export default function ContratosPage() {
  const [contratos, setContratos] = useState<Contrato[]>([]);
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [veiculos, setVeiculos] = useState<Veiculo[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingContrato, setEditingContrato] = useState<Contrato | null>(null);
  const [isDevolucaoModalOpen, setIsDevolucaoModalOpen] = useState(false);
  const [selectedContratoForDevolucao, setSelectedContratoForDevolucao] = useState<Contrato | null>(null);

  const fetchData = async () => {
    setLoading(true);
    const [resContratos, resClientes, resVeiculos] = await Promise.all([
      apiCall<Contrato[]>("listar_contratos"),
      apiCall<Cliente[]>("listar_clientes"),
      apiCall<Veiculo[]>("listar_veiculos")
    ]);

    if (resContratos.sucesso && resContratos.dados) setContratos(resContratos.dados);
    if (resClientes.sucesso && resClientes.dados) setClientes(resClientes.dados);
    if (resVeiculos.sucesso && resVeiculos.dados) setVeiculos(resVeiculos.dados);
    
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleEdit = (contrato: Contrato) => {
    setEditingContrato(contrato);
    setIsModalOpen(true);
  };

  const handleNew = () => {
    setEditingContrato(null);
    setIsModalOpen(true);
  };

  const handleSave = async (contrato: Partial<Contrato>) => {
    const action = editingContrato ? "editar_contrato" : "criar_contrato";
    const payload = editingContrato ? { ...contrato, id: editingContrato.id } : contrato;
    
    const res = await apiCall(action, "POST", payload);
    
    if (res.sucesso) {
      fetchData();
      setIsModalOpen(false);
    } else {
      alert("Erro ao salvar contrato: " + res.mensagem);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Tem certeza que deseja excluir este contrato?")) return;
    
    const res = await apiCall("excluir_contrato", "POST", { id });
    if (res.sucesso) {
      fetchData();
    } else {
      alert("Erro ao excluir: " + res.mensagem);
    }
  };

  const handleOpenDevolucao = (contrato: Contrato) => {
    setSelectedContratoForDevolucao(contrato);
    setIsDevolucaoModalOpen(true);
  };

  const handleSaveDevolucao = async (devolucao: Partial<Devolucao>) => {
    const res = await apiCall("criar_devolucao", "POST", devolucao);
    if (res.sucesso) {
      fetchData();
      setIsDevolucaoModalOpen(false);
    } else {
      alert("Erro ao registrar devolução: " + res.mensagem);
    }
  };

  const handlePrint = (contrato: Contrato) => {
    const cliente = clientes.find(c => c.id === contrato.clienteId);
    const veiculo = veiculos.find(v => v.id === contrato.veiculoId);
    
    const content = `
        <html>
            <head>
                <title>Contrato #${contrato.id}</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 20px; }
                    h1 { text-align: center; }
                    .info { margin-bottom: 20px; }
                    .info p { margin: 5px 0; }
                    hr { border: 1px solid #ccc; }
                </style>
            </head>
            <body onload="window.print()">
                <h1>Contrato de Locação #${contrato.id}</h1>
                <div class="info">
                    <p><strong>Cliente:</strong> ${cliente?.nome || 'N/A'}</p>
                    <p><strong>CPF:</strong> ${cliente?.cpf || 'N/A'}</p>
                    <p><strong>Veículo:</strong> ${veiculo ? `${veiculo.marca} ${veiculo.modelo} (${veiculo.placa})` : 'N/A'}</p>
                    <p><strong>Data Início:</strong> ${formatDate(contrato.dataInicio)}</p>
                    <p><strong>Data Fim:</strong> ${formatDate(contrato.dataFim)}</p>
                    <p><strong>Valor Total:</strong> R$ ${Number(contrato.valorTotal || 0).toFixed(2)}</p>
                </div>
                <hr/>
                <p style="text-align: center; font-size: 0.8em; margin-top: 50px;">
                    Contrato gerado eletronicamente em ${new Date().toLocaleString()}
                </p>
            </body>
        </html>
    `;
    const win = window.open('', '_blank');
    if (win) {
        win.document.write(content);
        win.document.close();
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ativo':
        return <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">Ativo</span>;
      case 'finalizado':
        return <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">Finalizado</span>;
      case 'reservado':
        return <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">Reservado</span>;
      case 'cancelado':
        return <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">Cancelado</span>;
      default:
        return <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">{status}</span>;
    }
  };

  const getClienteNome = (id: number) => {
    const cliente = clientes.find(c => c.id == id);
    return cliente ? cliente.nome : `Cliente #${id}`;
  };

  const getVeiculoInfo = (id: number) => {
    const veiculo = veiculos.find(v => v.id == id);
    return veiculo ? `${veiculo.modelo} (${veiculo.placa})` : `Veículo #${id}`;
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Locações</h1>
        <button 
          onClick={handleNew}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
        >
          <i className="fas fa-plus"></i> Nova Locação
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contrato</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cliente</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Veículo</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Período</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Valor</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {loading ? (
              <tr>
                <td colSpan={7} className="px-6 py-4 text-center">Carregando...</td>
              </tr>
            ) : contratos.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-4 text-center text-gray-500">Nenhuma locação encontrada.</td>
              </tr>
            ) : (
              contratos.map((contrato) => (
                <tr key={contrato.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    #{contrato.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {getClienteNome(contrato.clienteId)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {getVeiculoInfo(contrato.veiculoId)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatDate(contrato.dataInicio)} - {formatDate(contrato.dataFim)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    R$ {Number(contrato.valorTotal || 0).toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(contrato.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    {contrato.status === 'ativo' && (
                        <button 
                            onClick={() => handleOpenDevolucao(contrato)}
                            className="text-green-600 hover:text-green-900 mr-4"
                            title="Registrar Devolução"
                        >
                            <i className="fas fa-check-circle"></i>
                        </button>
                    )}
                    <button 
                        onClick={() => handlePrint(contrato)}
                        className="text-gray-600 hover:text-gray-900 mr-4"
                        title="Imprimir Contrato"
                    >
                        <i className="fas fa-print"></i>
                    </button>
                    <button 
                      onClick={() => handleEdit(contrato)}
                      className="text-blue-600 hover:text-blue-900 mr-4"
                      title="Editar"
                    >
                      <i className="fas fa-edit"></i>
                    </button>
                    <button 
                      onClick={() => handleDelete(contrato.id)}
                      className="text-red-600 hover:text-red-900"
                      title="Excluir"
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

      <ContratoModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        contrato={editingContrato}
      />
      
      <DevolucaoModal
        isOpen={isDevolucaoModalOpen}
        onClose={() => setIsDevolucaoModalOpen(false)}
        onSave={handleSaveDevolucao}
        contrato={selectedContratoForDevolucao}
      />
    </div>
  );
}