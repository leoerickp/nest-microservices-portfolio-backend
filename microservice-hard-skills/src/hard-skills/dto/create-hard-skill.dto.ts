import { LanguagesDto } from "src/common/dto/inputs/languages.dto";
import { ValidSkillTypes } from "src/hard-skills/enums/valid-skilltypes.enum";
import { User } from "../entities/user.entity";

export class CreateHardSkillDto {

    readonly technology: string;

    readonly selfRate?: number;

    readonly amountPrjs?: number;

    readonly imgUrl?: string;

    readonly knowledges?: LanguagesDto[];

    readonly isVisible?: boolean;

    readonly skillType?: ValidSkillTypes;

    readonly lastUpdateBy: User;
}