import { CreateItemDto } from './dto/create-item.dto';
import { Injectable, NotFoundException } from '@nestjs/common';
import { UpdateItemDto } from './dto/update-item.dto';

export interface Item {
  id: number;
  title: string;
  type: string;
  status: string;
}

@Injectable()
export class ItemsService {
  private items: Item[] = [
    { id: 1, title: 'Breaking Bad', type: 'series', status: 'finished' },
    { id: 2, title: 'Dark', type: 'series', status: 'watching' },
  ];
  private nextId = 3;

  findAll(): Item[] {
    return this.items;
  }

  findOne(id: number): Item {
    const item = this.items.find((i) => i.id === id);
    if (!item) {
      throw new NotFoundException(`Item ${id} not found`);
    }
    return item;
  }

  create(dto: CreateItemDto): Item {
    const newItem: Item = {
      id: this.nextId++,
      type: dto.type,
      title: dto.title,
      status: dto.status,
    };
    this.items.push(newItem);
    return newItem;
  }

  update(id: number, dto: UpdateItemDto): Item {
    const item = this.findOne(id);
    Object.assign(item, dto);
    return item;
  }

  remove(id: number): void {
    this.findOne(id);
    this.items = this.items.filter((i) => i.id !== id);
  }
}
