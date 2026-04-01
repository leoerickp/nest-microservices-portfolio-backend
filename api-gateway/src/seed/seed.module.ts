import { Module } from '@nestjs/common';
import { SeedService } from './seed.service';
import { SeedController } from './seed.controller';
import { ProxyModule } from 'src/common/proxy/proxy.module';

@Module({
  imports: [
    ProxyModule
  ],
  controllers: [SeedController],
  providers: [SeedService]
})
export class SeedModule { }
