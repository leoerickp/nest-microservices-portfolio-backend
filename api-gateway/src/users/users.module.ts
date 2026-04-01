import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { ProxyModule } from '../common/proxy/proxy.module';

@Module({
  imports: [
    ProxyModule
  ],
  controllers: [UsersController],
  providers: []
})
export class UsersModule { }
