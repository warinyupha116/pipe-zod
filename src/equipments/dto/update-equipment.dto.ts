import { EquipmentStatus, EquipmentType } from './create-equipment.dto.js';

export class UpdateEquipmentDto {
  name?: string;
  type?: EquipmentType;
  status?: EquipmentStatus;
  pricePerDay?: number;
  year?: number;
}