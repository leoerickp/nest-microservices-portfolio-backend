import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { HardSkillsModule } from './hard-skills/hard-skills.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: ['.env.development'],
      isGlobal: true,
    }),
    MongooseModule.forRoot(process.env.MONGODB),
    HardSkillsModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
