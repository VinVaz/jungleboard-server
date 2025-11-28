import { IsString, IsOptional } from 'class-validator';

export class CreateGameDto {
  @IsString() name: string;
  @IsOptional() @IsString() externalId?: string;
  @IsOptional() @IsString() category?: string;
  @IsOptional() @IsString() thumbnail?: string;
  @IsOptional() enabled?: boolean;
  @IsOptional() metadata?: any;
  @IsString() providerId: string;
}
