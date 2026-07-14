import {
  Controller,
  Get,
  Body,
  Patch,
  Param,
  UseGuards,
  Query,
  ParseUUIDPipe,
  Delete,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { UsersService } from './users.service';
import { UpdateUserStatusDto } from './dto/update-user-status.dto';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '../auth/enums/role.enum';
import { JwtAuthGuard } from '../auth/guards/jwt-auth/jwt-auth.guard.ts.guard';
import { RolesGuard } from '../auth/guards/roles/roles.guard';

@ApiTags('Admin / Usuários')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN)
@Controller('admin/users')
export class AdminUsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todos os usuários cadastrados' })
  @ApiResponse({ status: 200, description: 'Lista retornada com sucesso.' })
  findAll(
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '10',
  ) {
    return this.usersService.findAllForAdmin(+page, +limit);
  }

  @Patch(':id/status')
  @ApiOperation({
    summary: 'Ativar ou desativar um usuário logado (Efeito imediato)',
  })
  @ApiResponse({ status: 200, description: 'Status atualizado.' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado.' })
  updateStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateUserStatusDto: UpdateUserStatusDto,
  ) {
    return this.usersService.updateStatusFromAdmin(
      id,
      updateUserStatusDto.isActive,
    );
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Remove um usuário',
  })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.usersService.remove(id);
  }
}
