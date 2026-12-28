import {
  Body,
  Controller,
  Get,
  Post,
  Param,
  Patch,
  Delete,
  HttpCode,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ItemsService, Page } from './items.service';
import { Item } from './schemas/item.schema';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { ParseObjectIdPipe } from '../common/pipes/parse-object-id.pipe';
import { QueryItemsDto } from './dto/query-items.dto';
import { AuthGuard } from '../auth/auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import type { JwtUser } from '../auth/current-user.decorator';

@Controller('items')
@UseGuards(AuthGuard)
export class ItemsController {
  constructor(private readonly itemsService: ItemsService) { }

  @Get()
  findAll(@Query() query: QueryItemsDto, @CurrentUser() user: JwtUser): Promise<Page<Item>> {
    return this.itemsService.findAll(query, user.sub);
  }

  @Post()
  create(@Body() dto: CreateItemDto, @CurrentUser() user: JwtUser): Promise<Item> {
    return this.itemsService.create(dto, user.sub);
  }

  @Get(':id')
  findOne(@Param('id', ParseObjectIdPipe) id: string, @CurrentUser() user: JwtUser,): Promise<Item> {
    return this.itemsService.findOne(id, user.sub);
  }

  @Patch(':id')
  update(
    @Param('id', ParseObjectIdPipe) id: string,
    @Body() dto: UpdateItemDto, @CurrentUser() user: JwtUser
  ): Promise<Item> {
    return this.itemsService.update(id, dto, user.sub);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseObjectIdPipe) id: string, @CurrentUser() user: JwtUser,): Promise<void> {
    return this.itemsService.remove(id, user.sub);
  }
}
