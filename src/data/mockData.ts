import { CollectionPoint, ConveyorSystem, Alert } from '../types';

export const mockCollectionPoints: CollectionPoint[] = [
  {
    id: '1',
    name: 'Ganga Ghat A',
    status: 'online',
    binLevel: 23,
    batteryLevel: 92,
    mode: 'Day-Normal',
    lastAlert: '6h ago',
    location: 'North Bank, Sector 12',
    temperature: 28,
    humidity: 65,
    lastMaintenance: '2024-01-15'
  },
  {
    id: '2',
    name: 'Yamuna Bridge',
    status: 'warning',
    binLevel: 87,
    batteryLevel: 45,
    mode: 'Day-Slow',
    lastAlert: '2h ago',
    location: 'Bridge Approach, East',
    temperature: 32,
    humidity: 72,
    lastMaintenance: '2024-01-10'
  },
  {
    id: '3',
    name: 'Festival Point',
    status: 'error',
    binLevel: 34,
    batteryLevel: 78,
    mode: 'Stopped',
    lastAlert: '15m ago',
    location: 'Ghaat Complex, Central',
    temperature: 29,
    humidity: 68,
    lastMaintenance: '2024-01-18'
  },
  {
    id: '4',
    name: 'Main Intake',
    status: 'offline',
    binLevel: 56,
    batteryLevel: 12,
    mode: 'Offline',
    lastAlert: '4h ago',
    location: 'Intake Station, West',
    temperature: 0,
    humidity: 0,
    lastMaintenance: '2024-01-08'
  }
];

export const mockConveyorSystems: ConveyorSystem[] = [
  {
    id: '1',
    name: 'Main Conveyor A',
    status: 'running',
    rpm: 12.5,
    power: 145,
    runtime: '18h 23m'
  },
  {
    id: '2',
    name: 'Secondary Belt B',
    status: 'warning',
    rpm: 8.2,
    power: 89,
    runtime: '22h 10m'
  },
  {
    id: '3',
    name: 'Sorting Line C',
    status: 'running',
    rpm: 15.0,
    power: 198,
    runtime: '12h 45m'
  },
  {
    id: '4',
    name: 'Transfer Belt D',
    status: 'stopped',
    rpm: 0,
    power: 0,
    runtime: '0h 0m'
  }
];

export const mockAlerts: Alert[] = [
  {
    id: '1',
    type: 'error',
    message: 'Conveyor jam detected',
    pointName: 'Festival Point',
    timestamp: '15m ago'
  },
  {
    id: '2',
    type: 'warning',
    message: 'Bin capacity at 87%',
    pointName: 'Yamuna Bridge',
    timestamp: '2h ago'
  }
];