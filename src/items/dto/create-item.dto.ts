import { IsIn, IsNotEmpty, IsString } from 'class-validator';

export class CreateItemDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsIn(['movie', 'series'])
  type: string;

  @IsIn(['watching', 'finished', 'planned'])
  status: string;
}
