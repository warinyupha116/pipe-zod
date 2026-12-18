import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMenuDto } from './dto/create-menu.dto.js';
import { QueryMenuDto } from './dto/query-menu.dto.js';
import { UpdateMenuDto } from './dto/update-menu.dto.js';
import { INITIAL_MENUS, Menu } from './menus.data.js';

@Injectable()
export class MenusService {
  private menus: Menu[] = [...INITIAL_MENUS];
  private nextId =
    this.menus.reduce((max, item) => Math.max(max, item.id), 0) + 1;

  findAll(query: QueryMenuDto): Menu[] {
    const shopFilter = query.shop?.trim().toLowerCase(); 

    
    return this.menus.filter((item) => {
      const matchShop = shopFilter
        ? item.shop.toLowerCase().includes(shopFilter)
        : true;
      const matchMaxPrice =
        query.maxPrice !== undefined ? item.price <= query.maxPrice : true;
      return matchShop && matchMaxPrice;
    });
  }

  search(q?: string): Menu[] {
    const keyword = (q ?? '').trim().toLowerCase();
    if (!keyword) {
      return this.menus;
    }
    return this.menus.filter(
      (item) =>
        item.name.toLowerCase().includes(keyword) ||
        item.shop.toLowerCase().includes(keyword),
    );
  }

  findOne(id: number): Menu {
    const found = this.menus.find((item) => item.id === id);
    if (!found) {
      throw new NotFoundException(`Menu with id "${id}" not found`);
    }
    return found;
  }

  create(dto: CreateMenuDto): Menu {
    const created: Menu = {
      id: this.nextId++,
      ...dto,
    };
    this.menus.push(created);
    return created;
  }

  update(id: number, dto: UpdateMenuDto): Menu {
    const index = this.menus.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Menu with id "${id}" not found`);
    }
    const updated: Menu = {
      ...this.menus[index],
      ...dto,
    };
    this.menus[index] = updated;
    return updated;
  }

  remove(id: number): void {
    const index = this.menus.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Menu with id "${id}" not found`);
    }
    this.menus.splice(index, 1);
  }
}