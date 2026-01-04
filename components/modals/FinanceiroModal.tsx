"use client";

import { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Transacao } from "@/types";

interface FinanceiroModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (transacao: Partial<Transacao>) => void;
  transacao?: Transacao | null;
}

export function FinanceiroModal({ isOpen, onClose, onSave, transacao }: FinanceiroModalProps) {
  const [formData, setFormData] = useState<Partial<Transacao>>({
    tipo: 'receita',
    status: 'pendente',
    data: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    if (transacao) {
      setFormData(transacao);
    } else {
      setFormData({
        tipo: 'receita',
        status: 'pendente',
        data: new Date().toISOString().split('T')[0]
      });
    }
  }, [transacao, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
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
      title={transacao ? "Editar Transação" : "Nova Transação"}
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
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
             <label className="block text-sm font-medium text-gray-700">Tipo</label>
             <select
               name="tipo"
               value={formData.tipo || "receita"}
               onChange={handleChange}
               className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
             >
               <option value="receita">Receita</option>
               <option value="despesa">Despesa</option>
             </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Valor (R$)</label>
            <input
              type="number"
              name="valor"
              value={formData.valor || ""}
              onChange={handleChange}
              step="0.01"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Descrição</label>
          <input
            type="text"
            name="descricao"
            value={formData.descricao || ""}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
          />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Categoria</label>
            <input
              type="text"
              name="categoria"
              value={formData.categoria || ""}
              onChange={handleChange}
              list="categorias-list"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
            />
            <datalist id="categorias-list">
              <option value="Locação" />
              <option value="Manutenção" />
              <option value="Combustível" />
              <option value="Limpeza" />
              <option value="Administrativo" />
            </datalist>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Data</label>
            <input
              type="date"
              name="data"
              value={formData.data || ""}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
            />
          </div>
        </div>

        <div>
           <label className="block text-sm font-medium text-gray-700">Status</label>
           <select
             name="status"
             value={formData.status || "pendente"}
             onChange={handleChange}
             className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
           >
             <option value="pago">Pago</option>
             <option value="pendente">Pendente</option>
             <option value="atrasado">Atrasado</option>
           </select>
        </div>
      </div>
    </Modal>
  );
}