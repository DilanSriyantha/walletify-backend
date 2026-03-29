import { Injectable, InternalServerErrorException, UnauthorizedException } from "@nestjs/common";
import { JwtService, JwtSignOptions } from "@nestjs/jwt";
import { UsersService } from "src/users/users.service";

@Injectable()
export class TokenService {
    constructor(
        private readonly jwtService: JwtService,
        private readonly usersService: UsersService,
    ) { }

    async isExpired(token: string) {
        const dec_token = await this.jwtService.decode(token);
        if (!dec_token)
            throw new InternalServerErrorException("Something went wrong while decoding token.");

        const exp = new Date(dec_token.exp);
        const today = new Date(Date.now());

        return today > exp;
    }

    async issueTokens(payload: { sub: string, username: string }): Promise<{ access_token: string, refresh_token: string }> {
        const access_token_options: JwtSignOptions = { expiresIn: "7d" };
        const refresh_token_options: JwtSignOptions = { expiresIn: "28d" };

        const access_token = await this.jwtService.signAsync(payload, access_token_options);
        const refresh_token = await this.jwtService.signAsync(payload, refresh_token_options);

        if (!access_token || !refresh_token)
            throw new InternalServerErrorException("Error occurred while generating tokens.");

        return { access_token: access_token, refresh_token: refresh_token };
    }

    async refreshSession(refreshToken: string): Promise<{ access_token: string, refresh_token: string }> {
        const access_token_options: JwtSignOptions = { expiresIn: "7d" };

        try {
            const payload = await this.jwtService.verifyAsync(refreshToken);
            if (!payload)
                throw new UnauthorizedException();

            const user = await this.usersService.getOneByEmail(payload.username);
            if (!user)
                throw new UnauthorizedException();

            const access_token = await this.jwtService.signAsync({ sub: user.id, username: user.email }, access_token_options);
            if (!access_token)
                throw new InternalServerErrorException("Error occurred while generating tokens.");

            return { access_token: access_token, refresh_token: refreshToken };
        } catch {
            throw new UnauthorizedException("Invalid refresh token.");
        }
    }
}