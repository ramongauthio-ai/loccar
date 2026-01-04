"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Devolucao, Contrato } from "@/types";

interface DevolucaoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (devolucao: Partial<Devolucao>) => void;
  contrato: Contrato | null;
}

export function DevolucaoModal({ isOpen, onClose, onSave, contrato }: DevolucaoModalProps) {
  const [formData, setFormData] = useState<Partial<Devolucao>>({
    dataDevolucao: new Date().toISOString().split('T')[0],
    combustivelNivel: 'Cheio',
    kmDevolucao: 0
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    if (contrato) {
        onSave({
            ...formData,
            contratoId: contrato.id
        });
        onClose();
    }
  };

  if (!contrato) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Registrar Devolução - Contrato #${contrato.id}`}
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
            className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700"
          >
            Confirmar Devolução
          </button>
        </>
      }
    >
      <div className="space-y-4">
        <p className="text-sm text-gray-600">
            Preencha os dados abaixo para finalizar o contrato e registrar a devolução do veículo.
        </p>

        <div>
          <label className="block text-sm font-medium text-gray-700">Data da Devolução</label>
          <input
            type="date"
            name="dataDevolucao"
            value={formData.dataDevolucao}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Quilometragem (KM)</label>
          <input
            type="number"
            name="kmDevolucao"
            value={formData.kmDevolucao}
            onChange={handleChange}
            placeholder="Ex: 50000"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Nível de Combustível</label>
          <select
            name="combustivelNivel"
            value={formData.combustivelNivel}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
          >
            <option value="Cheio">Cheio</option>
            <option value="3/4">3/4</option>
            <option value="1/2">1/2</option>
            <option value="1/4">1/4</option>
            <option value="Reserva">Reserva</option>
            <option value="Vazio">Vazio</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Observações</label>
          <textarea
            name="observacoes"
            value={formData.observacoes || ''}
            onChange={handleChange}
            rows={3}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
          />
        </div>
      </div>
    </Modal>
  );
}