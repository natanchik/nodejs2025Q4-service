import { IsString, IsNumber, IsOptional, IsUUID, Min } from 'class-validator';

export class UpdateTrackDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsUUID()
  @IsOptional()
  artistId?: string | null;

  @IsUUID()
  @IsOptional()
  albumId?: string | null;

  @IsNumber()
  @Min(0)
  @IsOptional()
  duration?: number;
}
