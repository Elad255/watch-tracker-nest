import { Injectable } from '@nestjs/common';

export interface Item {
  id: number;
  title: string;
  status: string;
}

@Injectable()
export class ItemsService {
  private items: Item[] = [
    { id: 1, title: 'Breaking Bad', status: 'finished' },
    { id: 2, title: 'Dark', status: 'watching' },
  ];

  findAll(): Item[] {
    return this.items;
  }
}