import React from 'react';
import { Play, Square, Loader2 } from 'lucide-react';
import { ConveyorSystem } from '../types';

interface ConveyorTableProps {
  conveyors: ConveyorSystem[];
  onToggle: (conveyorId: string) => void;
}

export const ConveyorTable: React.FC<ConveyorTableProps> = ({ conveyors, onToggle }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running': return 'status-online';
      case 'warning': return 'status-warning';
      case 'error': return 'status-error';
      case 'stopped': return 'status-offline';
      default: return 'status-offline';
    }
  };

  const getStatusText = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 mx-6 mb-6">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">Conveyor Systems</h3>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">RPM</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Power (W)</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Runtime</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {conveyors.map((conveyor) => (
              <tr key={conveyor.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {conveyor.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <div className="flex items-center gap-2">
                    <div className={`status-dot ${getStatusColor(conveyor.status)}`}></div>
                    {getStatusText(conveyor.status)}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-mono">
                  {conveyor.rpm.toFixed(1)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-mono">
                  {conveyor.power}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-mono">
                  {conveyor.runtime}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <button
                    onClick={() => onToggle(conveyor.id)}
                    disabled={conveyor.isLoading}
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded text-xs font-medium ${
                      conveyor.status === 'running'
                        ? 'bg-red-100 text-red-700 hover:bg-red-200'
                        : 'bg-green-100 text-green-700 hover:bg-green-200'
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    {conveyor.isLoading ? (
                      <Loader2 className="w-3 h-3 animate-spin" />
                    ) : conveyor.status === 'running' ? (
                      <Square className="w-3 h-3" />
                    ) : (
                      <Play className="w-3 h-3" />
                    )}
                    {conveyor.status === 'running' ? 'Stop' : 'Start'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};