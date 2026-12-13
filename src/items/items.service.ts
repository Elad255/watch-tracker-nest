import { Injectable } from '@nestjs/common';
import { CreateItemDto } from './dto/create-item.dto';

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


  findAll(): Item[] {
    return this.items;
  }


  create(dto: CreateItemDto): Item {
    const newItem: Item = {
      id: this.items.length + 1,
      type: dto.type,
      title: dto.title,
      status: dto.status,
    };
    this.items.push(newItem);
    return newItem;
  }

}