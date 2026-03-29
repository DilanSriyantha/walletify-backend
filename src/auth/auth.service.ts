import { Injectable, InternalServerErrorException, NotAcceptableException, NotFoundException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { AuthResponse, SignInRequest, SignUpRequest } from './types';
import { TokenService } from './token.service';
import { PasswordService } from './password.service';

@Injectable()
export class AuthService {
    constructor(
        private readonly usersService: UsersService,
        private readonly passwordService: PasswordService,
        private readonly tokenService: TokenService,
    ) { }

    async signUp(req: SignUpRequest): Promise<AuthResponse> {
        req["password"] = await this.passwordService.hashAsync(req.password);
        const user = await this.usersService.create(req);
        if (!user)
            throw new InternalServerErrorException("Error occurred while creating a user.");

        const payload = { sub: user.id, username: user.email };
        const tokens = await this.tokenService.issueTokens(payload);

        return {
            name: user.name,
            email: user.email,
            access_token: tokens.access_token,
        };
    }

    async signIn(req: SignInRequest): Promise<AuthResponse> {
        const user = await this.usersService.getOneByEmail(req.email);
        if (!user)
            throw new NotFoundException("User not found.");

        const passwordMatches = await this.passwordService.matchesAsync(req.password, user.password);
        if (!passwordMatches)
            throw new NotAcceptableException("Password or email is not valid.");

        const payload = { sub: user.id, username: user.email };
        const tokens = await this.tokenService.issueTokens(payload);

        return {
            name: user.name,
            email: user.email,
            access_token: tokens.access_token,
        };
    }
}
