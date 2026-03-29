import { Body, Controller, Post, Res } from '@nestjs/common';
import type { Response as ExpressResponse } from 'express';
import { AuthService } from './auth.service';
import type { AuthResponse, SignInRequest, SignUpRequest } from './types';

const isProduction = process.env.NODE_ENV === "production";

@Controller('api/v1/auth')
export class AuthController {
    constructor(private authService: AuthService) { }

    @Post("sign-up")
    async signUp(
        @Body() req: SignUpRequest,
        @Res({ passthrough: true }) response: ExpressResponse
    ): Promise<AuthResponse> {
        const authRes = await this.authService.signUp(req);

        response
            .cookie("access_token", authRes.access_token, {
                httpOnly: !isProduction,
                secure: isProduction,
                sameSite: "lax",
                path: "/",
                maxAge: 7 * 24 * 60 * 60 * 1000,
            });

        return authRes;
    }

    @Post("sign-in")
    async signIn(
        @Body() req: SignInRequest,
        @Res({ passthrough: true }) response: ExpressResponse
    ): Promise<AuthResponse> {
        const authRes = await this.authService.signIn(req);

        response
            .cookie("access_token", authRes.access_token, {
                httpOnly: !isProduction,
                secure: isProduction,
                sameSite: "lax",
                path: "/",
                maxAge: 7 * 24 * 60 * 60 * 1000,
            });

        return authRes;
    }

    @Post("logout")
    logout(@Res({ passthrough: true }) res: ExpressResponse): { success: boolean } {
        res.clearCookie("refresh_token", { path: "/api/v1/auth/refresh" });
        return { success: true };
    }
}
