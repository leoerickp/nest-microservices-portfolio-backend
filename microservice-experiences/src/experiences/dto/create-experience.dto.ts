import { LanguagesDto } from 'src/common/dto/inputs/languages.dto';
import { User } from '../entities/user.entity';

export class CreateExperienceDto {

    readonly company: string;

    readonly companyName: LanguagesDto;

    readonly isVisible?: boolean;

    readonly lastUpdateBy: User;
}
