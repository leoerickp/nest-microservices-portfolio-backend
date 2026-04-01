import { Module } from "@nestjs/common";
import { ClientProxyPortfolio } from './client-proxy';

@Module({
    providers: [ClientProxyPortfolio],
    exports: [ClientProxyPortfolio]
})
export class ProxyModule { }