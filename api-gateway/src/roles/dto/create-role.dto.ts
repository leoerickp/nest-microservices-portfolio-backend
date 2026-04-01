import { IsNotEmpty, IsObject, IsString, MinLength } from "class-validator";
import { User } from "src/users/entities/user.entity";

export class CreateRoleDto {
    @IsString()
    @MinLength(2)
    roleName: string;

    @IsObject()
    @IsNotEmpty()
    lastUpdateBy: User;
}
