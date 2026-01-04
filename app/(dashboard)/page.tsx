'use client';

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import {
    Users,
    Car,
    FileText,
    Wallet,
    UserPlus,
    FileSignature,
    BarChart
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { apiCall } from '@/lib/api';
import { Veiculo, Contrato, Cliente } from '@/types';

export default function DashboardPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalClientes: 0,
        totalVeiculos: 0,
        veiculosDisponiveis: 0,
        contratosAtivos: 0,
        faturamentoMes: 0,
    });

    useEffect(() => {
        async function loadData() {
            setLoading(true);
            const [veiculosRes, contratosRes, clientesRes] = await Promise.all([
                apiCall<Veiculo[]>("listar_veiculos"),
                apiCall<Contrato[]>("listar_contratos"),
                apiCall<Cliente[]>("listar_clientes")
            ]);

            let totalVeiculos = 0;
            let veiculosDisponiveis = 0;
            let contratosAtivos = 0;
            let totalClientes = 0;
            let faturamento = 0;

            if (veiculosRes.sucesso && veiculosRes.dados) {
                const veiculos = veiculosRes.dados;
                totalVeiculos = veiculos.length;
                const alugados = veiculos.filter(v => v.status === 'alugado').length;
                const manutencao = veiculos.filter(v => v.status === 'manutencao').length;
                veiculosDisponiveis = totalVeiculos - alugados - manutencao;
            }

            if (clientesRes.sucesso && clientesRes.dados) {
                totalClientes = clientesRes.dados.length;
            }

            if (contratosRes.sucesso && contratosRes.dados) {
                const contratos = contratosRes.dados;
                contratosAtivos = contratos.filter(c => c.status === 'ativo').length;
                
                const hoje = new Date();
                const mesAtual = hoje.getMonth();
                const anoAtual = hoje.getFullYear();
                
                faturamento = contratos.reduce((acc, c) => {
                    if (!c.dataInicio || c.status === 'cancelado') return acc;
                    const data = new Date(c.dataInicio);
                    if (data.getMonth() === mesAtual && data.getFullYear() === anoAtual) {
                        return acc + (Number(c.valorTotal) || 0);
                    }
                    return acc;
                }, 0);
            }

            setStats({
                totalClientes,
                totalVeiculos,
                veiculosDisponiveis,
                contratosAtivos,
                faturamentoMes: faturamento
            });
            setLoading(false);
        }

        loadData();
    }, []);

    const statCards = [
        {
            label: 'Clientes',
            value: loading ? '...' : stats.totalClientes.toString(),
            subtext: 'Cadastrados no sistema',
            icon: Users,
            color: 'border-l-4 border-blue-500',
            iconColor: 'text-blue-500',
            href: '/clientes'
        },
        {
            label: 'Veículos',
            value: loading ? '...' : stats.totalVeiculos.toString(),
            subtext: `${stats.veiculosDisponiveis} disponíveis`,
            icon: Car,
            color: 'border-l-4 border-green-500',
            iconColor: 'text-green-500',
            href: '/veiculos'
        },
        {
            label: 'Locações',
            value: loading ? '...' : stats.contratosAtivos.toString(),
            subtext: 'Contratos ativos',
            icon: FileText,
            color: 'border-l-4 border-orange-500',
            iconColor: 'text-orange-500',
            href: '/contratos'
        },
        {
            label: 'Receita',
            value: loading ? '...' : `R$ ${stats.faturamentoMes.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`,
            subtext: 'Este mês',
            icon: Wallet,
            color: 'border-l-4 border-purple-500',
            iconColor: 'text-purple-500',
            href: '/financeiro'
        },
    ];

    const quickActions = [
        { label: 'Novo Cliente', icon: UserPlus, color: 'bg-blue-600 hover:bg-blue-700', action: () => router.push('/clientes?new=true') },
        { label: 'Novo Veículo', icon: Car, color: 'bg-green-600 hover:bg-green-700', action: () => router.push('/veiculos?new=true') },
        { label: 'Nova Locação', icon: FileSignature, color: 'bg-orange-500 hover:bg-orange-600', action: () => router.push('/contratos?new=true') },
        { label: 'Relatórios', icon: BarChart, color: 'bg-cyan-600 hover:bg-cyan-700', action: () => router.push('/relatorios') },
    ];

    return (
        <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <Card
                            key={index}
                            className={`${stat.color} transition-transform hover:-translate-y-1`}
                            hover
                            onClick={() => router.push(stat.href)}
                        >
                            <div className="p-6">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h5 className="text-gray-500 font-medium mb-1 flex items-center gap-2">
                                            <Icon className={`w-5 h-5 ${stat.iconColor}`} />
                                            {stat.label}
                                        </h5>
                                        <h2 className="text-3xl font-bold text-gray-800 my-2">{stat.value}</h2>
                                        <p className="text-sm text-gray-400">{stat.subtext}</p>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    );
                })}
            </div>

            {/* Quick Actions */}
            <Card>
                <div className="p-4 border-b border-gray-200">
                    <h5 className="font-semibold text-gray-800">Ações Rápidas</h5>
                </div>
                <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {quickActions.map((action, index) => {
                            const Icon = action.icon;
                            return (
                                <button
                                    key={index}
                                    onClick={action.action}
                                    className={`${action.color} text-white p-4 rounded-lg shadow-sm transition-all flex flex-col items-center justify-center gap-2 h-24 w-full`}
                                >
                                    <Icon size={24} />
                                    <span className="font-medium">{action.label}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </Card>

            {/* Recent Activity & Alerts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                        <h5 className="font-semibold text-gray-800">Locações Recentes</h5>
                        <Link href="/contratos" className="text-sm text-indigo-600 hover:text-indigo-800">Ver todas</Link>
                    </div>
                    <div className="divide-y divide-gray-100">
                        {/* Mock Data */}
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="p-4 hover:bg-gray-50 transition-colors">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className="font-medium text-gray-800">João Silva</p>
                                        <p className="text-sm text-gray-500">Fiat Mobi (ABC-1234)</p>
                                    </div>
                                    <div className="text-right">
                                        <span className="inline-block px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                                            Ativo
                                        </span>
                                        <p className="text-xs text-gray-400 mt-1">Devolução: 05/01</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card>
                    <div className="p-4 border-b border-gray-200 bg-red-50">
                        <h5 className="font-semibold text-red-800 flex items-center gap-2">
                            <AlertTriangle className="w-5 h-5" />
                            Veículos Próximos da Devolução
                        </h5>
                    </div>
                    <div className="divide-y divide-gray-100">
                        {/* Mock Data */}
                        {[1, 2].map((i) => (
                            <div key={i} className="p-4 hover:bg-gray-50 transition-colors">
                                <div className="flex justify-between items-center">
                                    <div className="flex items-center gap-3">
                                        <div className="bg-red-100 p-2 rounded text-red-600">
                                            <Car size={20} />
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-800">Chevrolet Onix</p>
                                            <p className="text-sm text-red-500 font-medium">Atrasado há 1 dia</p>
                                        </div>
                                    </div>
                                    <button className="text-indigo-600 text-sm hover:underline">Ver Detalhes</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
}
