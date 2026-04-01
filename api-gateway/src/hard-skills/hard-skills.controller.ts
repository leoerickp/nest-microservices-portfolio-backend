import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Query } from '@nestjs/common';
import { HardSkillsService } from './hard-skills.service';
import { CreateHardSkillDto } from './dto/create-hard-skill.dto';
import { UpdateHardSkillDto } from './dto/update-hard-skill.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth/jwt-auth.guard';
import { ClientProxyPortfolio } from 'src/common/proxy/client-proxy';
import { User } from 'src/users/entities/user.entity';
import { CurrentUser } from 'src/auth/decorators/current-user/current-user.decorator';
import { HardSkillMSG } from 'src/common/constants/rabbitMQ.enum';
import { PaginationArgs } from 'src/common/dto/args/pagination.args';

@UseGuards(JwtAuthGuard)
@Controller('hard-skills')
export class HardSkillsController {
  constructor(private readonly clientProxy: ClientProxyPortfolio) { }

  private _clientProxyHardSkills = this.clientProxy.clientProxyRoles();

  @Post()
  create(
    @Body() createHardSkillDto: CreateHardSkillDto,
    @CurrentUser() user: User
  ) {
    return this._clientProxyHardSkills.send(HardSkillMSG.CREATE, { ...createHardSkillDto, lastUpdateBy: user });
  }

  @Get()
  findAll(
    @Query() pagination: PaginationArgs
  ) {
    return this._clientProxyHardSkills.send(HardSkillMSG.FIND_ALL, { pagination });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this._clientProxyHardSkills.send(HardSkillMSG.FIND_ONE, id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string, @Body() updateHardSkillDto: UpdateHardSkillDto,
    @CurrentUser() user: User
  ) {
    return this._clientProxyHardSkills.send(HardSkillMSG.UPDATE, { id, ...updateHardSkillDto, lastUpdateBy: user });
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this._clientProxyHardSkills.send(HardSkillMSG.DELETE, id);
  }
}
