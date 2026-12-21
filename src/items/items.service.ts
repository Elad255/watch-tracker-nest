import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Item } from './schemas/item.schema';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';

@Injectable()
export class ItemsService {
  constructor(@InjectModel(Item.name) private itemModel: Model<Item>) {}

  async findAll(): Promise<Item[]> {
    return this.itemModel.find().exec();
  }

  async findOne(id: string): Promise<Item> {
    const item = await this.itemModel.findById(id).exec();
    if (!item) {
      throw new NotFoundException(`Item ${id} not found`);
    }
    return item;
  }

  async create(dto: CreateItemDto): Promise<Item> {
    return this.itemModel.create(dto);
  }

  async update(id: string, dto: UpdateItemDto): Promise<Item> {
    const item = await this.itemModel
      .findByIdAndUpdate(id, dto, { new: true })
      .exec();
    if (!item) {
      throw new NotFoundException(`Item ${id} not found`);
    }
    return item;
  }

  async remove(id: string): Promise<void> {
    const item = await this.itemModel.findByIdAndDelete(id).exec();
    if (!item) {
      throw new NotFoundException(`Item ${id} not found`);
    }
  }
}
