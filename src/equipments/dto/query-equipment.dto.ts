import { EquipmentStatus, EquipmentType } from './create-equipment.dto.js';

export class QueryEquipmentDto {
  type?: EquipmentType; 
  status?: EquipmentStatus; 
  page?: number; 
  limit?: number; 
}