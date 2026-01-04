"use client";

import { useState } from "react";
import { Download, Upload } from "lucide-react";

export default function ConfiguracoesPage() {
  const [companyName, setCompanyName] = useState("Locadora Exemplo");
  const [email, setEmail] = useState("contato@locadora.com");

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Configurações</h1>
      
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-4 text-gray-700">Dados da Empresa</h2>
        <div className="space-y-4 max-w-md">
          <div>
            <label className="block text-sm font-medium text-gray-700">Nome da Empresa</label>
            <input 
              type="text" 
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email de Contato</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
            />
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            Salvar Alterações
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-4 text-gray-700">Backup e Restauração</h2>
        <div className="space-y-4">
          <p className="text-sm text-gray-600">Faça o download dos dados do sistema ou restaure a partir de um arquivo.</p>
          <div className="flex gap-4">
            <button className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 flex items-center gap-2">
              <Download className="w-4 h-4" /> Fazer Backup
            </button>
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center gap-2">
              <Upload className="w-4 h-4" /> Restaurar Dados
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}