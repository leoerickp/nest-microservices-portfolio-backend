import { User } from "../entities/user.entity";

export class CreateUserDto {

    name: string;

    email: string;

    password: string;

    roles: string[];

    isActive: boolean;

    lastUpdateBy?: User;
}
