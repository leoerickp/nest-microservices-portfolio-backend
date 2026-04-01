import { Module } from '@nestjs/common';
import { ExperiencesService } from './experiences.service';
import { ExperiencesController } from './experiences.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Experience, ExperienceSchema } from './entities/experience.entity';
import { User, UserSchema } from './entities/user.entity';

@Module({
  imports: [
    MongooseModule.forFeatureAsync([
      {
        name: Experience.name,
        useFactory: () => ExperienceSchema.plugin(
          require('mongoose-autopopulate')
        ),
      },
      {
        name: User.name,
        useFactory: () => UserSchema,
      }
    ])
  ],
  controllers: [ExperiencesController],
  providers: [ExperiencesService]
})
export class ExperiencesModule { }
