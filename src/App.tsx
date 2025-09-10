import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { AlertBanner } from './components/AlertBanner';
import { CollectionPointCard } from './components/CollectionPointCard';
import { ConveyorTable } from './components/ConveyorTable';
import { DetailModal } from './components/DetailModal';
import { mockCollectionPoints, mockConveyorSystems, mockAlerts } from './data/mockData';
import { CollectionPoint, ConveyorSystem, Alert } from './types';

function App() {
  const [collectionPoints, setCollectionPoints] = useState<CollectionPoint[]>(mockCollectionPoints);
  const [conveyorSystems, setConveyorSystems] = useState<ConveyorSystem[]>(mockConveyorSystems);
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);
  const [selectedPoint, setSelectedPoint] = useState<CollectionPoint | null>(null);

  // Auto-refresh every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate real-time data updates
      setCollectionPoints(prev => prev.map(point => ({
        ...point,
        binLevel: Math.max(0, Math.min(100, point.binLevel + (Math.random() - 0.5) * 2)),
        batteryLevel: Math.max(0, Math.min(100, point.batteryLevel + (Math.random() - 0.5) * 1))
      })));
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleDismissAlert = (alertId: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId));
  };

  const handleConveyorToggle = (conveyorId: string) => {
    setConveyorSystems(prev => prev.map(conveyor => {
      if (conveyor.id === conveyorId) {
        return { ...conveyor, isLoading: true };
      }
      return conveyor;
    }));

    // Simulate API call delay
    setTimeout(() => {
      setConveyorSystems(prev => prev.map(conveyor => {
        if (conveyor.id === conveyorId) {
          const newStatus = conveyor.status === 'running' ? 'stopped' : 'running';
          return {
            ...conveyor,
            status: newStatus,
            rpm: newStatus === 'running' ? Math.random() * 20 + 5 : 0,
            power: newStatus === 'running' ? Math.floor(Math.random() * 200 + 50) : 0,
            isLoading: false
          };
        }
        return conveyor;
      }));
    }, 1500);
  };

  const onlineCount = collectionPoints.filter(point => point.status === 'online' || point.status === 'warning').length;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onlineCount={onlineCount} alertCount={alerts.length} />
      
      <AlertBanner alerts={alerts} onDismiss={handleDismissAlert} />

      <main className="max-w-7xl mx-auto py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-6 mb-8">
          {collectionPoints.map((point) => (
            <CollectionPointCard
              key={point.id}
              point={point}
              onClick={setSelectedPoint}
            />
          ))}
        </div>

        <ConveyorTable 
          conveyors={conveyorSystems} 
          onToggle={handleConveyorToggle}
        />
      </main>

      <DetailModal 
        point={selectedPoint} 
        onClose={() => setSelectedPoint(null)} 
      />
    </div>
  );
}

export default App;