import { Module } from '@nestjs/common';
import { HardSkillsService } from './hard-skills.service';
import { HardSkillsController } from './hard-skills.controller';
import { ProxyModule } from 'src/common/proxy/proxy.module';

@Module({
  imports: [
    ProxyModule
  ],
  controllers: [HardSkillsController],
  providers: [HardSkillsService]
})
export class HardSkillsModule { }
