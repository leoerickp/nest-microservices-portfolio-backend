import { Module } from '@nestjs/common';
import { RolesService } from './roles.service';
import { RolesController } from './roles.controller';
import { ProxyModule } from '../common/proxy/proxy.module';

@Module({
  imports: [
    ProxyModule
  ],
  controllers: [RolesController],
  providers: [RolesService]
})
export class RolesModule { }
