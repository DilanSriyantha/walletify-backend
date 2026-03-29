import { Injectable } from "@nestjs/common";
import * as bcrypt from 'bcrypt';

@Injectable()
export class PasswordService {
    private readonly SALT_ROUNDS = 12;

    async hashAsync(rawPassword: string): Promise<string> {
        return bcrypt.hash(rawPassword, this.SALT_ROUNDS);
    }

    async matchesAsync(rawPassword: string, hashedPassword: string): Promise<boolean> {
        return bcrypt.compare(rawPassword, hashedPassword);
    }
}