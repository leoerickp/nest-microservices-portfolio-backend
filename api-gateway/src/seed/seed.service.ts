import { Injectable, UnauthorizedException } from '@nestjs/common';
import { lastValueFrom } from 'rxjs';
import { ClientProxyPortfolio } from 'src/common/proxy/client-proxy';
import { HttpStatus } from '@nestjs/common/enums';
import { UserMSG } from 'src/common/constants/rabbitMQ.enum';
import { RoleMSG } from '../common/constants/rabbitMQ.enum';

@Injectable()
export class SeedService {
    constructor(private readonly clientProxy: ClientProxyPortfolio) { }
    private _clientProxyUser = this.clientProxy.clientProxyUsers();
    private _clientProxyRole = this.clientProxy.clientProxyRoles();
    async executeSeed() {
        if (process.env.STAGE !== 'dev') {
            throw new UnauthorizedException('This action is not authorized!')
        }

        const userPromise = this._clientProxyUser.send(UserMSG.SEED, '');
        const user = await lastValueFrom(userPromise);
        const rolePromise = this._clientProxyRole.send(RoleMSG.SEED, user);
        const role = await lastValueFrom(rolePromise);
        return { status: HttpStatus.OK, message: 'Seed was executed successfully!' }
    }
}
