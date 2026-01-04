'use client';

import { useState, useEffect } from 'react';
import { Client, ClientFormData } from '@/lib/types';
import { Modal, ModalFooter } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { generateId, formatCPF, formatCNPJ, formatCEP, formatPhone } from '@/lib/utils/formatting';

interface ClientModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (client: Client) => void;
    clientToEdit?: Client;
}

const initialFormData: ClientFormData = {
    nome: '',
    cpf_cnpj: '',
    tipo: 'pf',
    email: '',
    telefone: '',
    endereco: '',
    numero: '',
    bairro: '',
    cidade: '',
    estado: '',
    cep: '',
};

export function ClientModal({ isOpen, onClose, onSave, clientToEdit }: ClientModalProps) {
    const [formData, setFormData] = useState<ClientFormData>(initialFormData);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (clientToEdit) {
            setFormData(clientToEdit);
        } else {
            setFormData(initialFormData);
        }
    }, [clientToEdit, isOpen]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            const client: Client = {
                id: clientToEdit?.id || generateId(),
                dataCadastro: clientToEdit?.dataCadastro || new Date().toISOString(),
                ...formData,
            };

            onSave(client);
            setIsLoading(false);
            onClose();
        }, 500);
    };

    // Simple masks (could be improved)
    const handleDocumentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let value = e.target.value;
        value = formData.tipo === 'pf' ? formatCPF(value) : formatCNPJ(value);
        setFormData(prev => ({ ...prev, cpf_cnpj: value }));
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={clientToEdit ? 'Editar Cliente' : 'Novo Cliente'}
            size="lg"
        >
            <form id="clientForm" onSubmit={handleSubmit} className="space-y-4">
                <div className="flex gap-4 mb-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input
                            type="radio"
                            name="tipo"
                            value="pf"
                            checked={formData.tipo === 'pf'}
                            onChange={handleChange}
                            className="w-4 h-4 text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="text-gray-900">Pessoa Física</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input
                            type="radio"
                            name="tipo"
                            value="pj"
                            checked={formData.tipo === 'pj'}
                            onChange={handleChange}
                            className="w-4 h-4 text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="text-gray-900">Pessoa Jurídica</span>
                    </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        name="nome"
                        label="Nome Completo"
                        value={formData.nome}
                        onChange={handleChange}
                        required
                        className="md:col-span-2"
                    />

                    <Input
                        name="cpf_cnpj"
                        label={formData.tipo === 'pf' ? 'CPF' : 'CNPJ'}
                        value={formData.cpf_cnpj}
                        onChange={handleDocumentChange}
                        required
                    />

                    <Input
                        name="nascimento"
                        label={formData.tipo === 'pf' ? 'Data Nascimento' : 'Data Fundação'}
                        type="date"
                        value={formData.nascimento || ''}
                        onChange={handleChange}
                    />

                    <Input
                        name="email"
                        label="Email"
                        type="email"
                        value={formData.email || ''}
                        onChange={handleChange}
                    />

                    <Input
                        name="telefone"
                        label="Telefone"
                        value={formData.telefone}
                        onChange={(e) => setFormData(prev => ({ ...prev, telefone: formatPhone(e.target.value) }))}
                        required
                    />
                </div>

                <div className="border-t pt-4 mt-4">
                    <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase tracking-wider">Endereço</h4>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <Input
                            name="cep"
                            label="CEP"
                            value={formData.cep || ''}
                            onChange={(e) => setFormData(prev => ({ ...prev, cep: formatCEP(e.target.value) }))}
                            maxLength={9}
                        />

                        <Input
                            name="endereco"
                            label="Logradouro"
                            value={formData.endereco || ''}
                            onChange={handleChange}
                            className="md:col-span-3"
                        />

                        <Input
                            name="numero"
                            label="Número"
                            value={formData.numero || ''}
                            onChange={handleChange}
                        />

                        <Input
                            name="bairro"
                            label="Bairro"
                            value={formData.bairro || ''}
                            onChange={handleChange}
                        />

                        <Input
                            name="cidade"
                            label="Cidade"
                            value={formData.cidade || ''}
                            onChange={handleChange}
                        />

                        <Input
                            name="estado"
                            label="UF"
                            value={formData.estado || ''}
                            onChange={handleChange}
                            maxLength={2}
                        />
                    </div>
                </div>
            </form>

            <ModalFooter>
                <Button variant="outline" onClick={onClose} type="button">
                    Cancelar
                </Button>
                <Button
                    type="submit"
                    form="clientForm"
                    isLoading={isLoading}
                >
                    Salvar Cliente
                </Button>
            </ModalFooter>
        </Modal>
    );
}
