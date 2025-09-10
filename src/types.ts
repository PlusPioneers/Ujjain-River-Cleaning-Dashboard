export interface CollectionPoint {
  id: string;
  name: string;
  status: 'online' | 'warning' | 'error' | 'offline';
  binLevel: number;
  batteryLevel: number;
  mode: string;
  lastAlert: string;
  location: string;
  temperature: number;
  humidity: number;
  lastMaintenance: string;
}

export interface ConveyorSystem {
  id: string;
  name: string;
  status: 'running' | 'warning' | 'error' | 'stopped';
  rpm: number;
  power: number;
  runtime: string;
  isLoading?: boolean;
}

export interface Alert {
  id: string;
  type: 'error' | 'warning';
  message: string;
  pointName: string;
  timestamp: string;
}