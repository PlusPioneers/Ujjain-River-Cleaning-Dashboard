import React from 'react';
import { X, MapPin, Thermometer, Droplets, Wrench, Battery, Trash2 } from 'lucide-react';
import { CollectionPoint } from '../types';

interface DetailModalProps {
  point: CollectionPoint | null;
  onClose: () => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({ point, onClose }) => {
  if (!point) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'text-green-600 bg-green-100';
      case 'warning': return 'text-amber-600 bg-amber-100';
      case 'error': return 'text-red-600 bg-red-100';
      case 'offline': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">{point.name}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-500">Status:</span>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(point.status)}`}>
              {point.status.charAt(0).toUpperCase() + point.status.slice(1)}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Trash2 className="w-5 h-5 text-gray-600" />
                  <span className="font-semibold text-gray-900">Bin Status</span>
                </div>
                <div className="text-2xl font-mono font-bold text-gray-900 mb-1">
                  {point.binLevel}%
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full ${
                      point.binLevel >= 80 ? 'bg-red-500' : 
                      point.binLevel >= 60 ? 'bg-amber-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${point.binLevel}%` }}
                  ></div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Battery className="w-5 h-5 text-gray-600" />
                  <span className="font-semibold text-gray-900">Battery Level</span>
                </div>
                <div className={`text-2xl font-mono font-bold mb-1 ${
                  point.batteryLevel <= 20 ? 'text-red-600' : 
                  point.batteryLevel <= 40 ? 'text-amber-600' : 'text-green-600'
                }`}>
                  {point.batteryLevel}%
                </div>
                <div className="text-sm text-gray-600">Mode: {point.mode}</div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="w-5 h-5 text-gray-600" />
                  <span className="font-semibold text-gray-900">Location</span>
                </div>
                <p className="text-gray-700">{point.location}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Thermometer className="w-4 h-4 text-gray-600" />
                    <span className="text-sm font-medium text-gray-600">Temp</span>
                  </div>
                  <div className="text-xl font-mono font-bold text-gray-900">
                    {point.temperature}°C
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Droplets className="w-4 h-4 text-gray-600" />
                    <span className="text-sm font-medium text-gray-600">Humidity</span>
                  </div>
                  <div className="text-xl font-mono font-bold text-gray-900">
                    {point.humidity}%
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-gray-500">Last Alert:</span>
                <span className="font-mono font-semibold text-gray-900">{point.lastAlert}</span>
              </div>
              <div className="flex items-center gap-2">
                <Wrench className="w-4 h-4 text-gray-500" />
                <span className="text-gray-500">Last Maintenance:</span>
                <span className="font-mono font-semibold text-gray-900">{point.lastMaintenance}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};