import { PartialType } from '@nestjs/mapped-types';
import { CreateItemDto } from './create-item.dto';
import { Item } from '../items.service';

export class UpdateItemDto extends PartialType(CreateItemDto) {}
