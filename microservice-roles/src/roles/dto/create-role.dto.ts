import { User } from "../entities/user.entity";

export class CreateRoleDto {
    readonly roleName: string;

    readonly lastUpdateBy: User;
}
