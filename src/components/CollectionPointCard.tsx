import React from 'react';
import { Battery, Trash2, Clock } from 'lucide-react';
import { CollectionPoint } from '../types';

interface CollectionPointCardProps {
  point: CollectionPoint;
  onClick: (point: CollectionPoint) => void;
}

export const CollectionPointCard: React.FC<CollectionPointCardProps> = ({ point, onClick }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'status-online';
      case 'warning': return 'status-warning';
      case 'error': return 'status-error';
      case 'offline': return 'status-offline';
      default: return 'status-offline';
    }
  };

  const getBinLevelColor = (level: number) => {
    if (level >= 80) return 'bg-red-500';
    if (level >= 60) return 'bg-amber-500';
    return 'bg-green-500';
  };

  const getBatteryColor = (level: number) => {
    if (level <= 20) return 'text-red-500';
    if (level <= 40) return 'text-amber-500';
    return 'text-green-500';
  };

  return (
    <div 
      className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
      onClick={() => onClick(point)}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{point.name}</h3>
        <div className={`status-dot ${getStatusColor(point.status)}`}></div>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
            <span className="flex items-center gap-1">
              <Trash2 className="w-4 h-4" />
              Bin
            </span>
            <span className="font-mono font-semibold">{point.binLevel}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full ${getBinLevelColor(point.binLevel)}`}
              style={{ width: `${point.binLevel}%` }}
            ></div>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1">
            <Battery className={`w-4 h-4 ${getBatteryColor(point.batteryLevel)}`} />
            <span className={`font-mono font-semibold ${getBatteryColor(point.batteryLevel)}`}>
              {point.batteryLevel}%
            </span>
          </div>
          <div className="text-gray-600">
            Mode: <span className="font-mono">{point.mode}</span>
          </div>
        </div>

        <div className="flex items-center gap-1 text-xs text-gray-500">
          <Clock className="w-3 h-3" />
          Last Alert: {point.lastAlert}
        </div>
      </div>
    </div>
  );
};