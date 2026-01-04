'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils/cn';
import {
    LayoutDashboard,
    Users,
    Car,
    Wrench,
    FileText,
    Calendar,
    FileCheck,
    CornerUpLeft,
    AlertTriangle,
    Wallet,
    BarChart3,
    Settings,
    LogOut,
    Database
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
    const pathname = usePathname();
    const { user, logout } = useAuth();

    const menuItems = [
        { icon: LayoutDashboard, label: 'Dashboard', href: '/' },
        { icon: Users, label: 'Clientes', href: '/clientes' },
        { icon: Car, label: 'Veículos', href: '/veiculos' },
        { icon: Wrench, label: 'Revisões', href: '/revisoes' },
        { icon: FileText, label: 'Locações', href: '/contratos' },
        { icon: Calendar, label: 'Agenda', href: '/reservas' },
        { icon: FileCheck, label: 'Contratos', href: '/documentos' },
        { icon: CornerUpLeft, label: 'Devoluções', href: '/devolucoes' },
        { icon: AlertTriangle, label: 'Multas', href: '/multas' },
        { icon: Wallet, label: 'Financeiro', href: '/financeiro' },
        { icon: BarChart3, label: 'Relatórios', href: '/relatorios' },
        { icon: Settings, label: 'Configurações', href: '/configuracoes' },
    ];

    const handleBackup = () => {
        // Implementation for backup download
        alert('Backup iniciado...');
    };

    return (
        <>
            <div
                className={cn(
                    "fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity",
                    isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                )}
                onClick={onClose}
            />

            <aside
                className={cn(
                    "fixed top-0 left-0 bottom-0 w-64 bg-slate-800 text-white z-50 transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static",
                    isOpen ? "translate-x-0" : "-translate-x-full"
                )}
            >
                <div className="h-full flex flex-col">
                    {/* Logo */}
                    <div className="p-6 border-b border-slate-700">
                        <div className="flex items-center gap-3">
                            <div className="bg-indigo-500 p-2 rounded-lg">
                                <Car className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h1 className="font-bold text-lg leading-none">Locadora</h1>
                                <small className="text-slate-400 text-xs">Sistema de Gestão</small>
                            </div>
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
                        {menuItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => window.innerWidth < 1024 && onClose()}
                                    className={cn(
                                        "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm font-medium",
                                        isActive
                                            ? "bg-indigo-600 text-white shadow-sm"
                                            : "text-slate-300 hover:bg-slate-700 hover:text-white"
                                    )}
                                >
                                    <Icon className="w-5 h-5" />
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* User Info */}
                    <div className="p-4 border-t border-slate-700 bg-slate-900/50">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center">
                                <span className="font-bold text-lg">{user?.nome?.charAt(0) || 'A'}</span>
                            </div>
                            <div className="flex-1 overflow-hidden">
                                <p className="font-medium text-sm truncate">{user?.nome || 'Usuário'}</p>
                                <p className="text-xs text-slate-400 truncate">{user?.email || 'email@exemplo.com'}</p>
                            </div>
                        </div>

                        <div className="flex gap-2">
                            <button
                                onClick={handleBackup}
                                className="flex-1 flex items-center justify-center gap-2 p-2 rounded bg-slate-700 hover:bg-slate-600 transition-colors text-xs"
                                title="Fazer Backup"
                            >
                                <Database className="w-4 h-4" />
                                Backup
                            </button>
                            <button
                                onClick={logout}
                                className="flex items-center justify-center p-2 rounded bg-slate-700 hover:bg-red-600 transition-colors text-slate-300 hover:text-white"
                                title="Sair"
                            >
                                <LogOut className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
}
