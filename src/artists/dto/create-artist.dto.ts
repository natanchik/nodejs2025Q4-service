import { IsString, IsBoolean, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateArtistDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsBoolean()
  @IsOptional()
  grammy?: boolean;
}
