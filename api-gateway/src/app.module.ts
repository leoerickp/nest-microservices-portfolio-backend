import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { RolesModule } from './roles/roles.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { SeedModule } from './seed/seed.module';
import { HardSkillsModule } from './hard-skills/hard-skills.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: ['.env.development'],
      isGlobal: true
    }),
    RolesModule,
    UsersModule,
    AuthModule,
    SeedModule,
    HardSkillsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
