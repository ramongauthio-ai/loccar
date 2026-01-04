"use client";

import { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Veiculo } from "@/types";

interface VeiculoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (veiculo: Partial<Veiculo>) => void;
  veiculo?: Veiculo | null;
}

export function VeiculoModal({ isOpen, onClose, onSave, veiculo }: VeiculoModalProps) {
  const [formData, setFormData] = useState<Partial<Veiculo>>({
    status: 'disponivel'
  });

  useEffect(() => {
    if (veiculo) {
      setFormData(veiculo);
    } else {
      setFormData({ status: 'disponivel' });
    }
  }, [veiculo, isOpen]);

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
      title={veiculo ? "Editar Veículo" : "Novo Veículo"}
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
            <label className="block text-sm font-medium text-gray-700">Marca</label>
            <input
              type="text"
              name="marca"
              value={formData.marca || ""}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Modelo</label>
            <input
              type="text"
              name="modelo"
              value={formData.modelo || ""}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Placa</label>
            <input
              type="text"
              name="placa"
              value={formData.placa || ""}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Ano</label>
            <input
              type="number"
              name="ano"
              value={formData.ano || ""}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
            />
          </div>
           <div>
            <label className="block text-sm font-medium text-gray-700">Cor</label>
            <input
              type="text"
              name="cor"
              value={formData.cor || ""}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Renavam</label>
            <input
              type="text"
              name="renavam"
              value={formData.renavam || ""}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Valor Diária (R$)</label>
            <input
              type="number"
              name="valor_diaria"
              value={formData.valor_diaria || ""}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
            />
          </div>
        </div>

        <div>
           <label className="block text-sm font-medium text-gray-700">Status</label>
           <select
             name="status"
             value={formData.status || "disponivel"}
             onChange={handleChange}
             className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
           >
             <option value="disponivel">Disponível</option>
             <option value="locado">Locado</option>
             <option value="manutencao">Em Manutenção</option>
           </select>
        </div>
      </div>
    </Modal>
  );
}