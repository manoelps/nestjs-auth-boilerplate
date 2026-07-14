import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsEmail,
  IsOptional,
  IsString,
  IsUrl,
} from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ example: 'Manoel', description: 'Primeiro nome' })
  @IsString()
  firstName!: string;

  @ApiProperty({ example: 'Silva', description: 'Sobrenome' })
  @IsString()
  lastName!: string;

  @ApiProperty({
    example: 'example@gmail.com',
    description: 'E-mail único do usuário',
  })
  @IsString()
  @IsEmail()
  email!: string;

  @IsString()
  @IsUrl()
  @IsOptional()
  avatarUrl?: string;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
