'use client';

import { useState } from 'react';
import { Client } from '@/lib/types';
import { useLocalStorage } from '@/lib/hooks/useLocalStorage';
import { STORAGE_KEYS } from '@/lib/utils/storage';
import { ClientTable } from '@/components/clientes/ClientTable';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { UserPlus, Search, Users } from 'lucide-react';
import { ClientModal } from '@/components/clientes/ClientModal';

export default function ClientsPage() {
    const [clients, setClients] = useLocalStorage<Client[]>(STORAGE_KEYS.CLIENTES, []);
    const [searchTerm, setSearchTerm] = useState('');

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [clientToEdit, setClientToEdit] = useState<Client | undefined>(undefined);

    const filteredClients = clients.filter(client =>
        client.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.cpf_cnpj.includes(searchTerm) ||
        client.email?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleNewClient = () => {
        setClientToEdit(undefined);
        setIsModalOpen(true);
    };

    const handleEdit = (client: Client) => {
        setClientToEdit(client);
        setIsModalOpen(true);
    };

    const handleSave = (client: Client) => {
        if (clientToEdit) {
            setClients(prev => prev.map(c => c.id === client.id ? client : c));
        } else {
            setClients(prev => [...prev, client]);
        }
    };

    const handleDelete = (id: number) => {
        if (confirm('Tem certeza que deseja excluir este cliente?')) {
            setClients(prev => prev.filter(c => c.id !== id));
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                    <Users className="w-8 h-8 text-indigo-600" />
                    Gerenciar Clientes
                </h1>
                <Button onClick={handleNewClient}>
                    <UserPlus className="w-4 h-4 mr-2" />
                    Novo Cliente
                </Button>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                <div className="relative">
                    <Search className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
                    <Input
                        placeholder="Buscar por nome, CPF/CNPJ ou email..."
                        className="pl-10"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <ClientTable
                clients={filteredClients}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            <ClientModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSave}
                clientToEdit={clientToEdit}
            />
        </div>
    );
}

