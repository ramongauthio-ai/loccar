'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Menu, Search, User } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter, usePathname } from 'next/navigation';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { user, isLoading } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    // Basic route protection
    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
            </div>
        );
    }

    if (!user) {
        router.push('/login');
        return null;
    }

    const getPageTitle = () => {
        const path = pathname.split('/')[1] || '';
        switch (path) {
            case '': return 'Dashboard';
            case 'clientes': return 'Gerenciar Clientes';
            case 'veiculos': return 'Gerenciar Veículos';
            case 'revisoes': return 'Controle de Manutenção';
            case 'contratos': return 'Locações';
            case 'documentos': return 'Contratos e Documentos';
            case 'devolucoes': return 'Registro de Devoluções';
            case 'multas': return 'Gerenciar Multas';
            case 'financeiro': return 'Gestão Financeira';
            case 'relatorios': return 'Relatórios';
            case 'configuracoes': return 'Configurações';
            case 'reservas': return 'Agenda de Reservas';
            default: return 'Sistema de Locação';
        }
    };

    return (
        <div className="flex h-screen bg-gray-100 overflow-hidden">
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <div className="flex-1 flex flex-col overflow-hidden w-full relative">
                {/* Navbar */}
                <header className="bg-white shadow-sm h-16 flex items-center justify-between px-6 z-10">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                        >
                            <Menu size={24} />
                        </button>
                        <h2 className="text-xl font-semibold text-gray-800">{getPageTitle()}</h2>
                    </div>

                    <div className="hidden md:flex items-center gap-4">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Pesquisar..."
                                className="pl-10 pr-4 py-2 border rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                            />
                            <Search className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
                        </div>

                        <div className="flex items-center gap-2 border-l pl-4 ml-2">
                            <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
                                <User size={16} />
                            </div>
                            <div className="hidden lg:block text-sm">
                                <p className="font-medium text-gray-700 leading-none">{user.nome}</p>
                                <p className="text-xs text-gray-500">{user.perfil === 'admin' ? 'Administrador' : 'Operador'}</p>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Main Content */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
