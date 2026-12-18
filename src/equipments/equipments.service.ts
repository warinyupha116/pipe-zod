import { Injectable, NotFoundException } from '@nestjs/common';
import { Equipment, INITIAL_EQUIPMENTS } from './equipments.data.js';
import { validateWithZod } from '../common/pipes/zod-validation.pipe.js';
import {
  equipmentSchema,
  type CreateEquipmentDto,
  type UpdateEquipmentDto,
  type QueryEquipmentDto,
} from './schemas/equipment.schema.js';

@Injectable() 
export class EquipmentsService { 
  private equipments: Equipment[] = [...INITIAL_EQUIPMENTS]; 
  private nextId =
    this.equipments.reduce((max, item) => Math.max(max, item.id), 0) + 1;

  findAll(query: QueryEquipmentDto): Equipment[] { 
    const filtered = query.category
      ? this.equipments.filter((item) => item.category === query.category)
      : this.equipments;
    const start = (query.page - 1) * query.limit;
    return filtered.slice(start, start + query.limit);
  }

  search(q: string): Equipment[] {
    const keyword = q.toLowerCase();
    return this.equipments.filter((item) =>
      item.name.toLowerCase().includes(keyword),
    );
  }

  findOne(id: number): Equipment { 
    const found = this.equipments.find((item) => item.id === id);
    if (!found) {
      throw new NotFoundException(`Equipment with id "${id}" not found`);
    }
    return found;
  }

  create(dto: CreateEquipmentDto): Equipment {
    const created: Equipment = {
      ...dto,
      id: this.nextId++,
    };
    this.equipments.push(created);
    return created;
  }

  update(id: number, dto: UpdateEquipmentDto): Equipment {
    const index = this.equipments.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Equipment with id "${id}" not found`); 
    }
    const updated: Equipment = { 
      ...this.equipments[index],
      ...dto,
    };
    validateWithZod(updated, equipmentSchema);
    this.equipments[index] = updated;
    return updated;
  }

  remove(id: number): void {
    const index = this.equipments.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Equipment with id "${id}" not found`);
    }
    this.equipments.splice(index, 1);
  }
}