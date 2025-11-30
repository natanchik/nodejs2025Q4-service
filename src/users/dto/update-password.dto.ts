import { IsString, MinLength, IsNotEmpty } from 'class-validator';

export class UpdatePasswordDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(1)
  oldPassword: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(1)
  newPassword: string;
}
