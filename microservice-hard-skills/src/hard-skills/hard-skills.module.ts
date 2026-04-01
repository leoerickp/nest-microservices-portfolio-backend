import { Module } from '@nestjs/common';
import { HardSkillsService } from './hard-skills.service';
import { HardSkillsController } from './hard-skills.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { HardSkill, HardSkillSchema } from './entities/hard-skill.entity';
import { User, UserSchema } from './entities/user.entity';

@Module({
  imports: [
    MongooseModule.forFeatureAsync([
      {
        name: HardSkill.name,
        useFactory: () => HardSkillSchema.plugin(
          require('mongoose-autopopulate')
        ),
      },
      {
        name: User.name,
        useFactory: () => UserSchema,
      }
    ])
  ],
  controllers: [HardSkillsController],
  providers: [HardSkillsService]
})
export class HardSkillsModule { }
