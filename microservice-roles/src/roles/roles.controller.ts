import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { RolesService } from './roles.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { RoleMSG } from '../common/constants/rabbitMQ.enum';

@Controller()
export class RolesController {
  constructor(private readonly rolesService: RolesService) { }

  @MessagePattern(RoleMSG.CREATE)
  create(@Payload() createRoleDto: CreateRoleDto) {
    return this.rolesService.create(createRoleDto);
  }

  @MessagePattern(RoleMSG.FIND_ALL)
  findAll() {
    return this.rolesService.findAll();
  }

  @MessagePattern(RoleMSG.FIND_ONE)
  findOne(@Payload() id: string) {
    return this.rolesService.findOne(id);
  }

  @MessagePattern(RoleMSG.UPDATE)
  update(@Payload() updateRoleDto: UpdateRoleDto) {
    return this.rolesService.update(updateRoleDto.id, updateRoleDto);
  }

  @MessagePattern(RoleMSG.DELETE)
  remove(@Payload() id: string) {
    return this.rolesService.remove(id);
  }

  @MessagePattern(RoleMSG.SEED)
  seed(@Payload() user: any) {
    return this.rolesService.seed(user);
  }
}
