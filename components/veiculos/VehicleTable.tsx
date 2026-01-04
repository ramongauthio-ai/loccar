'use client';

import { Vehicle } from '@/lib/types';
import { Button } from '@/components/ui/Button';
import { Edit, Trash2, Fuel, Gauge, Calendar } from 'lucide-react';
import { formatCurrency } from '@/lib/utils/formatting';

interface VehicleTableProps {
    vehicles: Vehicle[];
    onEdit: (vehicle: Vehicle) => void;
    onDelete: (id: number) => void;
}

export function VehicleTable({ vehicles, onEdit, onDelete }: VehicleTableProps) {
    if (vehicles.length === 0) {
        return (
            <div className="text-center py-12 bg-white rounded-lg shadow">
                <p className="text-gray-500">Nenhum veículo cadastrado.</p>
            </div>
        );
    }

    const getStatusColor = (status: Vehicle['status']) => {
        switch (status) {
            case 'disponivel': return 'bg-green-100 text-green-800';
            case 'alugado': return 'bg-blue-100 text-blue-800';
            case 'manutencao': return 'bg-yellow-100 text-yellow-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getStatusLabel = (status: Vehicle['status']) => {
        switch (status) {
            case 'disponivel': return 'Disponível';
            case 'alugado': return 'Alugado';
            case 'manutencao': return 'Manutenção';
            default: return status;
        }
    };

    return (
        <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Veículo
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Características
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Status / Diária
                            </th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Ações
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {vehicles.map((vehicle) => (
                            <tr key={vehicle.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center">
                                        <div className="flex-shrink-0 h-12 w-16 bg-gray-200 rounded overflow-hidden">
                                            {/* Placeholder for vehicle image or default icon */}
                                            {vehicle.fotos && vehicle.fotos.length > 0 ? (
                                                <img src={vehicle.fotos[0]} alt={vehicle.modelo} className="h-full w-full object-cover" />
                                            ) : (
                                                <div className="flex items-center justify-center h-full text-gray-400">
                                                    <span className="text-xs">Sem foto</span>
                                                </div>
                                            )}
                                        </div>
                                        <div className="ml-4">
                                            <div className="text-sm font-medium text-gray-900">{vehicle.marca} {vehicle.modelo}</div>
                                            <div className="text-xs text-gray-500">{vehicle.placa} • {vehicle.ano}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex flex-col gap-1 text-xs text-gray-500">
                                        <div className="flex items-center">
                                            <Fuel className="w-3 h-3 mr-1" />
                                            {vehicle.combustivel || 'N/A'}
                                        </div>
                                        <div className="flex items-center">
                                            <Gauge className="w-3 h-3 mr-1" />
                                            {vehicle.km ? `${vehicle.km} km` : 'N/A'}
                                        </div>
                                        <div className="flex items-center">
                                            <div className="w-3 h-3 rounded-full border border-gray-300 mr-1" style={{ backgroundColor: vehicle.cor }}></div>
                                            {vehicle.cor || 'Cor N/A'}
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex flex-col gap-1">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full w-fit ${getStatusColor(vehicle.status)}`}>
                                            {getStatusLabel(vehicle.status)}
                                        </span>
                                        <span className="text-sm font-medium text-gray-900">
                                            {formatCurrency(vehicle.valorDiaria)}/dia
                                        </span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <div className="flex justify-end gap-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => onEdit(vehicle)}
                                            title="Editar"
                                        >
                                            <Edit className="w-4 h-4" />
                                        </Button>
                                        <Button
                                            variant="danger"
                                            size="sm"
                                            onClick={() => onDelete(vehicle.id)}
                                            title="Excluir"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
