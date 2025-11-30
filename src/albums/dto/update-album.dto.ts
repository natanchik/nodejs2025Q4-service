import { IsString, IsNumber, IsOptional, IsUUID, Min } from 'class-validator';

export class UpdateAlbumDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsNumber()
  @Min(0)
  @IsOptional()
  year?: number;

  @IsUUID()
  @IsOptional()
  artistId?: string | null;
}
