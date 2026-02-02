import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
export declare class AuthService {
    private prisma;
    private jwt;
    constructor(prisma: PrismaService, jwt: JwtService);
    register(data: any): Promise<{
        id: string;
        cpf: string;
        name: string;
        password: string;
        balance: number;
        createdAt: Date;
    }>;
    login(data: any): Promise<{
        access_token: string;
    }>;
    me(userId: string): Promise<{
        id: string;
        cpf: string;
        name: string;
        balance: number;
        createdAt: Date;
    } | null>;
}
