import React from 'react';
import { X, AlertTriangle, AlertCircle } from 'lucide-react';
import { Alert } from '../types';

interface AlertBannerProps {
  alerts: Alert[];
  onDismiss: (alertId: string) => void;
}

export const AlertBanner: React.FC<AlertBannerProps> = ({ alerts, onDismiss }) => {
  if (alerts.length === 0) return null;

  return (
    <div className="bg-white shadow-sm border-l-4 border-red-500 mx-6 mt-4 p-4">
      <div className="flex items-center gap-2 mb-3">
        <AlertTriangle className="w-5 h-5 text-red-500" />
        <h3 className="text-lg font-semibold text-gray-900">Active Alerts</h3>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={`inline-flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium ${
              alert.type === 'error' 
                ? 'bg-red-100 text-red-800' 
                : 'bg-amber-100 text-amber-800'
            }`}
          >
            {alert.type === 'error' ? (
              <AlertCircle className="w-4 h-4" />
            ) : (
              <AlertTriangle className="w-4 h-4" />
            )}
            <span>{alert.pointName}: {alert.message}</span>
            <span className="text-xs opacity-75">({alert.timestamp})</span>
            <button
              onClick={() => onDismiss(alert.id)}
              className="ml-1 hover:bg-black hover:bg-opacity-10 rounded-full p-1"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};