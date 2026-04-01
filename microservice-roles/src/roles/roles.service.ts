import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ROLES } from 'src/data/seed.data';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { Role } from './entities/role.entity';
import { User } from './entities/user.entity';

@Injectable()
export class RolesService {
  constructor(
    @InjectModel(Role.name)
    private readonly rolesModel: Model<Role>
  ) { }
  async create(createRoleDto: CreateRoleDto): Promise<Role> {
    return await this.rolesModel.create(createRoleDto);
  }

  async findAll(): Promise<Role[]> {
    return await this.rolesModel.find()
      .populate('lastUpdateBy', '-password');
  }

  async findOne(id: string): Promise<Role> {
    const role = await this.rolesModel.findById(id)
      .populate('lastUpdateBy', '-password');
    if (!role) throw new NotFoundException(`${id} not found`);
    return role;
  }

  async update(id: string, updateRoleDto: UpdateRoleDto): Promise<Role> {
    const role = await this.rolesModel.findByIdAndUpdate(id, updateRoleDto)
      .populate('lastUpdateBy', '-password');
    if (!role) throw new NotFoundException(`${id} not found`);
    return role;
  }

  async remove(id: string): Promise<any> {
    const role = await this.rolesModel.findByIdAndDelete(id)
      .populate('lastUpdateBy', '-password');
    if (!role) throw new NotFoundException(`${id} not found`);
    return role;
  }

  async seed(user: User): Promise<Role> {
    await this.rolesModel.deleteMany({});
    const rolePromises = [];
    for (const role of ROLES) {
      const { roleName } = role;
      rolePromises.push(this.create({
        roleName, lastUpdateBy: user
      }));
    }
    const roles = await Promise.all(rolePromises);
    return roles[0];
  }
}
