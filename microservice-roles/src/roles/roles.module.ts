import { Module } from '@nestjs/common';
import { RolesService } from './roles.service';
import { RolesController } from './roles.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Role, RoleSchema } from './entities/role.entity';
import { User, UserSchema } from './entities/user.entity';

@Module({
  imports: [
    MongooseModule.forFeatureAsync([
      {
        name: Role.name,
        useFactory: () => RoleSchema.plugin(
          require('mongoose-autopopulate')
        ),
      },
      {
        name: User.name,
        useFactory: () => UserSchema,
      }
    ])
  ],
  controllers: [RolesController],
  providers: [RolesService]
})
export class RolesModule { }
