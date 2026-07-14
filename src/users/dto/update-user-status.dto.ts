import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsBoolean } from 'class-validator';

export class UpdateUserStatusDto {
  @ApiProperty({
    description: 'Define se o usuário está ativo ou desativado no sistema',
    example: false,
  })
  @Type(() => Boolean)
  @IsBoolean()
  isActive!: boolean;
}
