import { Controller, UnauthorizedException } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserMSG } from '../common/constants/rabbitMQ.enum';

@Controller()
export class UsersController {
  constructor(private readonly usersService: UsersService) { }

  @MessagePattern(UserMSG.CREATE)
  create(@Payload() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @MessagePattern(UserMSG.FIND_ALL)
  findAll(@Payload() args: any) {
    return this.usersService.findAll(args.validRoles, args.pagination);
  }

  @MessagePattern(UserMSG.FIND_ONE)
  findOne(@Payload() id: string) {
    return this.usersService.findOne(id);
  }

  @MessagePattern(UserMSG.UPDATE)
  update(@Payload() updateUserDto: UpdateUserDto) {
    return this.usersService.update(updateUserDto.id, updateUserDto);
  }

  @MessagePattern(UserMSG.DELETE)
  remove(@Payload() id: string) {
    return this.usersService.remove(id);
  }

  @MessagePattern(UserMSG.VALID_USER)
  async validateUser(@Payload() payload: any) {
    const user = await this.usersService.findOneByEmail(payload.email);
    if (!user || !user.isActive)
      throw new UnauthorizedException(`User is inactive, talk with an admin`);

    const isValidPassword = await this.usersService.checkPassword(payload.password, user.password);
    if (!isValidPassword)
      throw new UnauthorizedException(`email or password not match, talk with an admin`);

    return user;
  }
  @MessagePattern(UserMSG.SEED)
  seed() {
    if (process.env.STAGE !== 'dev') throw new UnauthorizedException('This action is not authorized!');
    return this.usersService.seed();
  }
}
