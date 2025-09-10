import React from 'react';
import { Activity } from 'lucide-react';

interface HeaderProps {
  onlineCount: number;
  alertCount: number;
}

export const Header: React.FC<HeaderProps> = ({ onlineCount, alertCount }) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Activity className="w-8 h-8 text-blue-600" />
          <h1 className="text-2xl font-bold text-gray-900">RiverClean Monitor</h1>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="text-sm">
            <span className="text-gray-500">Sites Online:</span>
            <span className="ml-2 font-mono font-semibold text-green-600">{onlineCount}</span>
          </div>
          <div className="text-sm">
            <span className="text-gray-500">Active Alerts:</span>
            <span className="ml-2 font-mono font-semibold text-red-600">{alertCount}</span>
          </div>
        </div>
      </div>
    </header>
  );
};