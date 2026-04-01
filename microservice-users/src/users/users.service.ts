import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { USERS } from 'src/data/seed.data';
import { ValidRolesArgs } from './dto/roles.arg';
import { PaginationArgs } from 'src/common/dto/args/pagination.args';
import { DataResponse } from 'src/common/types/data-response';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private readonly usersModel: Model<User>,
  ) { }

  async create(createUserDto: CreateUserDto) {
    return await this.usersModel.create({
      ...createUserDto,
      password: bcrypt.hashSync(createUserDto.password, 10)
    });
  }

  async findAll(validRoles: ValidRolesArgs, pagination: PaginationArgs): Promise<DataResponse<User>> {
    const { limit = 10, offset = 0 } = pagination;
    if (!validRoles.roles || validRoles.roles.length === 0) {
      const count: number = await this.usersModel.find().count();
      const users = await this.usersModel.find()
        .select('-password')
        .populate('lastUpdateBy', '-password')
        .limit(limit)
        .skip(offset);
      return { count, data: users }
    }
    const count: number = await this.usersModel.find({ roles: validRoles.roles }).count();
    const users = await this.usersModel.find({ roles: validRoles.roles })
      .select('-password')
      .populate('lastUpdateBy', '-password')
      .limit(limit)
      .skip(offset);
    return { count, data: users }
  }

  async findOne(id: string): Promise<User> {
    const user = await this.usersModel.findById(id)
      .select('-password')
      .populate('lastUpdateBy', '-password');
    if (!user) {
      throw new NotFoundException(`${id} not found`);
    }
    return user

  }

  async findOneByEmail(email: string): Promise<User> {
    const user = await this.usersModel.findOne({ email })
      .populate('lastUpdateBy', '-password');
    if (!user) {
      throw new NotFoundException(`${email} not found`);
    }
    return user;
  }
  async checkPassword(password: string, passwordDB: string): Promise<boolean> {
    return await bcrypt.compare(password, passwordDB);
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.usersModel.findByIdAndUpdate(id, updateUserDto, { new: true })
      .select('-password')
      .populate('lastUpdateBy', '-password');
    if (!user) {
      throw new NotFoundException(`${id} not found`);
    }
    return user;
  }

  async remove(id: string): Promise<any> {
    const user = await this.usersModel.findByIdAndDelete(id)
      .select('-password')
      .populate('lastUpdateBy', '-password');
    if (!user) {
      throw new NotFoundException(`${id} not found`);
    }
    return user;
  }
  async seed(): Promise<User> {
    await this.usersModel.deleteMany({});
    const userPromises = [];
    for (const user of USERS) {
      const { name, email, password, roles, isActive } = user;
      userPromises.push(this.create({
        name,
        email,
        password,
        roles,
        isActive,
      }));
    }
    const users = await Promise.all(userPromises);
    return users[0];
  }
}
