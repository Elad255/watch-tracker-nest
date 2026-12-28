import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ItemDocument = HydratedDocument<Item>;

@Schema({ timestamps: true })
export class Item {
  @Prop({ required: true })
  title: string;
  @Prop({ required: true, enum: ['movie', 'series'] })
  type: string;
  @Prop({ required: true, enum: ['watching', 'finished', 'planned'] })
  status: string;
  @Prop({ required: true })
  ownerId: string;
}

export const ItemSchema = SchemaFactory.createForClass(Item);
