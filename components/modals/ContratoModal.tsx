"use client";

import { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Contrato, Cliente, Veiculo } from "@/types";
import { apiCall } from "@/lib/api";

interface ContratoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (contrato: Partial<Contrato>) => void;
  contrato?: Contrato | null;
}

export function ContratoModal({ isOpen, onClose, onSave, contrato }: ContratoModalProps) {
  const [formData, setFormData] = useState<Partial<Contrato>>({
    status: 'ativo'
  });
  
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [veiculos, setVeiculos] = useState<Veiculo[]>([]);
  const [loadingDados, setLoadingDados] = useState(false);

  useEffect(() => {
    if (isOpen) {
      carregarDados();
    }
  }, [isOpen]);

  useEffect(() => {
    if (contrato) {
      setFormData(contrato);
    } else {
      setFormData({ status: 'ativo' });
    }
  }, [contrato, isOpen]);

  // Recalcular total quando datas ou veículo mudam
  useEffect(() => {
    calcularTotal();
  }, [formData.dataInicio, formData.dataFim, formData.veiculoId]);

  const carregarDados = async () => {
    setLoadingDados(true);
    try {
      const [resClientes, resVeiculos] = await Promise.all([
        apiCall<Cliente[]>("listar_clientes"),
        apiCall<Veiculo[]>("listar_veiculos")
      ]);
      
      if (resClientes.sucesso && resClientes.dados) setClientes(resClientes.dados);
      if (resVeiculos.sucesso && resVeiculos.dados) setVeiculos(resVeiculos.dados);
    } catch (error) {
      console.error("Erro ao carregar dados", error);
    }
    setLoadingDados(false);
  };

  const calcularTotal = () => {
    if (!formData.dataInicio || !formData.dataFim || !formData.veiculoId) return;
    
    const inicio = new Date(formData.dataInicio);
    const fim = new Date(formData.dataFim);
    const diffTime = Math.abs(fim.getTime() - inicio.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
    // Mínimo 1 dia
    const dias = diffDays > 0 ? diffDays : 1;
    
    const veiculo = veiculos.find(v => v.id == formData.veiculoId);
    if (veiculo && veiculo.valor_diaria) {
      const total = dias * Number(veiculo.valor_diaria);
      setFormData(prev => ({ ...prev, valorTotal: total }));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    onSave(formData);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={contrato ? "Editar Contrato" : "Novo Contrato"}
      footer={
        <>
          <button 
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
          >
            Cancelar
          </button>
          <button 
            onClick={handleSave}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
          >
            Salvar
          </button>
        </>
      }
    >
      {loadingDados ? (
        <div className="text-center py-4">Carregando dados...</div>
      ) : (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Cliente</label>
            <select
              name="clienteId"
              value={formData.clienteId || ""}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
            >
              <option value="">Selecione um cliente</option>
              {clientes.map(c => (
                <option key={c.id} value={c.id}>{c.nome} - {c.cpf}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Veículo</label>
            <select
              name="veiculoId"
              value={formData.veiculoId || ""}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
            >
              <option value="">Selecione um veículo</option>
              {veiculos.map(v => (
                <option key={v.id} value={v.id}>
                  {v.marca} {v.modelo} ({v.placa}) - R$ {v.valor_diaria}/dia
                </option>
              ))}
            </select>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Data Início</label>
              <input
                type="date"
                name="dataInicio"
                value={formData.dataInicio || ""}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Data Fim</label>
              <input
                type="date"
                name="dataFim"
                value={formData.dataFim || ""}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Valor Total (R$)</label>
              <input
                type="number"
                name="valorTotal"
                value={formData.valorTotal || ""}
                readOnly
                className="mt-1 block w-full rounded-md border-gray-300 bg-gray-100 shadow-sm sm:text-sm p-2 border"
              />
            </div>
            <div>
               <label className="block text-sm font-medium text-gray-700">Status</label>
               <select
                 name="status"
                 value={formData.status || "ativo"}
                 onChange={handleChange}
                 className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
               >
                 <option value="ativo">Ativo</option>
                 <option value="concluido">Concluído</option>
                 <option value="cancelado">Cancelado</option>
               </select>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700">Observações</label>
            <textarea
              name="observacoes"
              value={formData.observacoes || ""}
              onChange={handleChange}
              rows={3}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
            />
          </div>
        </div>
      )}
    </Modal>
  );
}