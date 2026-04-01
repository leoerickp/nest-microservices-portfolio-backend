import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { RolesService } from './roles.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { ParseMongoIdPipe } from 'src/common/pipes/parse-mongo-id/parse-mongo-id.pipe';
import { ClientProxyPortfolio } from 'src/common/proxy/client-proxy';
import { CurrentUser } from 'src/auth/decorators/current-user/current-user.decorator';
import { User } from 'src/users/entities/user.entity';
import { JwtAuthGuard } from '../auth/guards/jwt-auth/jwt-auth.guard';
import { RoleMSG } from 'src/common/constants/rabbitMQ.enum';

@UseGuards(JwtAuthGuard)
@Controller('roles')
export class RolesController {
  constructor(private readonly clientProxy: ClientProxyPortfolio) { }

  private _clientProxyRole = this.clientProxy.clientProxyRoles();

  @Post()
  create(
    @Body() createRoleDto: CreateRoleDto,
    @CurrentUser() user: User
  ) {
    return this._clientProxyRole.send(RoleMSG.CREATE, { ...createRoleDto, lastUpdateBy: user });
  }

  @Get()
  findAll() {
    return this._clientProxyRole.send(RoleMSG.FIND_ALL, '');
  }

  @Get(':id')
  findOne(@Param('id', ParseMongoIdPipe) id: string) {
    return this._clientProxyRole.send(RoleMSG.FIND_ONE, id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseMongoIdPipe) id: string,
    @Body() updateRoleDto: UpdateRoleDto,
    @CurrentUser() user: User
  ) {
    return this._clientProxyRole.send(RoleMSG.UPDATE, { id, ...updateRoleDto, lastUpdateBy: user });
  }

  @Delete(':id')
  remove(@Param('id', ParseMongoIdPipe) id: string) {
    return this._clientProxyRole.send(RoleMSG.DELETE, id);
  }
}
