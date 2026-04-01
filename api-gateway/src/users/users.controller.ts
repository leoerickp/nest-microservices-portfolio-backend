import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Query } from '@nestjs/common';
import { UpdateUserDto } from './dto/update-user.dto';
import { ClientProxyPortfolio } from 'src/common/proxy/client-proxy';
import { UserMSG } from 'src/common/constants/rabbitMQ.enum';
import { JwtAuthGuard } from '../auth/guards/jwt-auth/jwt-auth.guard';
import { CurrentUser } from 'src/auth/decorators/current-user/current-user.decorator';
import { User } from './entities/user.entity';
import { ValidRoles } from './enums/valid-roles.enums';
import { ValidRolesArgs } from './dto/roles.arg';
import { PaginationArgs } from 'src/common/dto/args/pagination.args';
import { ParseMongoIdPipe } from 'src/common/pipes/parse-mongo-id/parse-mongo-id.pipe';

@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
  constructor(
    private readonly clientProxy: ClientProxyPortfolio,
  ) { }
  private _clientProxyUser = this.clientProxy.clientProxyUsers();

  @Get()
  findAll(
    @Body() validRoles: ValidRolesArgs,
    @Query() pagination: PaginationArgs
  ) {
    return this._clientProxyUser.send(UserMSG.FIND_ALL, { validRoles, pagination });
  }

  @Get(':id')
  findOne(@Param('id', ParseMongoIdPipe) id: string) {
    return this._clientProxyUser.send(UserMSG.FIND_ONE, id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseMongoIdPipe) id: string,
    @Body() updateUserDto: UpdateUserDto,
    @CurrentUser() user: User
  ) {
    return this._clientProxyUser.send(UserMSG.UPDATE, { id, ...updateUserDto, lastUpdateBy: user });
  }

  @Delete(':id')
  remove(
    @Param('id', ParseMongoIdPipe) id: string,
    @CurrentUser([ValidRoles.admin]) user: User
  ) {
    return this._clientProxyUser.send(UserMSG.UPDATE, { id, isActive: false, lastUpdateBy: user });
  }
}
