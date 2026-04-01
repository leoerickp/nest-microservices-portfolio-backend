import { PartialType } from '@nestjs/mapped-types';
import { ArrayMinSize, IsArray, IsOptional } from 'class-validator';
import { ValidRoles } from '../enums/valid-roles.enums';
import { CreateUserDto } from './create-user.dto';

export class UpdateUserDto extends PartialType(CreateUserDto) {
    @IsArray()
    @ArrayMinSize(1)
    @IsOptional()
    roles?: ValidRoles[];

    @IsOptional()
    isActive?: boolean;
}
