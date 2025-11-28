import { IsString, IsOptional, IsBoolean, IsUrl } from 'class-validator';

export class CreateProviderDto {
  @IsString() name: string;
  @IsOptional() @IsString() slug?: string;
  @IsOptional() @IsUrl() logoUrl?: string;
  @IsOptional() @IsBoolean() enabled?: boolean;
  @IsOptional() @IsString() apiHealth?: string;
}
