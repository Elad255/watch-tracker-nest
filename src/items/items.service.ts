import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Item } from './schemas/item.schema';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { QueryItemsDto } from './dto/query-items.dto';

export interface Page<T> {
  items: T[];
  total: number;
  page: number;
  pages: number;
}
@Injectable()
export class ItemsService {
  constructor(@InjectModel(Item.name) private itemModel: Model<Item>) {}

  async findAll(query: QueryItemsDto, ownerId: string): Promise<Page<Item>> {
    const { status, type, page = 1, size = 10 } = query;

    const filter: Record<string, string> = { ownerId };
    if (status) filter.status = status;
    if (type) filter.type = type;

    const [items, total] = await Promise.all([
      this.itemModel
        .find(filter)
        .skip((page - 1) * size)
        .limit(size)
        .exec(),
      this.itemModel.countDocuments(filter).exec(),
    ]);
    return { items, total, page, pages: Math.ceil(total / size) };
  }

  async findOne(id: string, ownerId: string): Promise<Item> {
    const item = await this.itemModel.findOne({ _id: id, ownerId }).exec();
    if (!item) {
      throw new NotFoundException(`Item ${id} not found`);
    }
    return item;
  }

  async create(dto: CreateItemDto, ownerId: string): Promise<Item> {
    return this.itemModel.create({ ...dto, ownerId });
  }

  async update(id: string, dto: UpdateItemDto, ownerId: string): Promise<Item> {
    const item = await this.itemModel
      .findOneAndUpdate({ _id: id, ownerId }, dto, { new: true })
      .exec();
    if (!item) {
      throw new NotFoundException(`Item ${id} not found`);
    }
    return item;
  }

  async remove(id: string, ownerId: string): Promise<void> {
    const item = await this.itemModel.findOneAndDelete({ _id: id, ownerId }).exec();
    if (!item) {
      throw new NotFoundException(`Item ${id} not found`);
    }
  }
}
