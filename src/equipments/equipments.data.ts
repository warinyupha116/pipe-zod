export type EquipmentCategory =
  | 'camera'
  | 'audio'
  | 'lighting'
  | 'laptop'
  | 'other';

export type EquipmentStatus = 'available' | 'borrowed' | 'repair';

export interface Equipment {
  id: number;
  name: string;
  category: EquipmentCategory;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
}

export const INITIAL_EQUIPMENTS: Equipment[] = [
  {
    id: 1,
    name: 'Canon EOS R6 Camera',
    category: 'camera',
    status: 'available',
    pricePerDay: 450,
    year: 2567,
  },
  {
    id: 2,
    name: 'MacBook Pro 14 M3',
    category: 'laptop',
    status: 'borrowed',
    pricePerDay: 600,
    year: 2568,
  },
  {
    id: 3,
    name: 'LiDAR Depth Sensor Kit',
    category: 'other',
    status: 'available',
    pricePerDay: 250,
    year: 2566,
  },
  {
    id: 4,
    name: 'Epson 4K Lab Projector',
    category: 'lighting',
    status: 'repair',
    pricePerDay: 0,
    year: 2565,
  },
];