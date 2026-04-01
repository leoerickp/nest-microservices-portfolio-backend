import { Injectable } from '@nestjs/common';
import { ClientProxyPortfolio } from '../common/proxy/client-proxy';
import { LoginDto } from './dto/login.dto';
import { SignUpDto } from './dto/signup.dto';
import { AuthResponse } from './types/AuthResponse.type';
import { User } from '../users/entities/user.entity';
import { UserMSG } from 'src/common/constants/rabbitMQ.enum';
import { JwtService } from '@nestjs/jwt';
import { lastValueFrom } from 'rxjs';

@Injectable()
export class AuthService {
    constructor(
        private readonly clientProxy: ClientProxyPortfolio,
        private readonly jwtService: JwtService
    ) { }
    private _clientProxyUser = this.clientProxy.clientProxyUsers();

    async validateUser(id: string) {
        const userPromise = this._clientProxyUser
            .send(UserMSG.FIND_ONE, id);
        if (userPromise) {
            const { password, ...user } = await lastValueFrom(userPromise);
            return user;
        }
        return null;
    }


    getJwtToken(userId: string) {
        return this.jwtService.sign({ id: userId });
    }
    async signUp(signUpDto: SignUpDto): Promise<AuthResponse> {

        const userPromise = this._clientProxyUser
            .send(UserMSG.CREATE, signUpDto);


        const { password, ...user } = await lastValueFrom(userPromise);

        const token = this.getJwtToken(user._id);
        return { token, user };
    }

    async login(loginDto: LoginDto): Promise<AuthResponse> {
        const { email, password } = loginDto;
        const userPromise = this._clientProxyUser
            .send(UserMSG.VALID_USER, {
                email,
                password
            });

        if (userPromise) {
            const { password, ...user } = await lastValueFrom(userPromise);

            const token = this.getJwtToken(user._id);
            return { token, user };
        }
        return null;

    }
}
