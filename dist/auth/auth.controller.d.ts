import { AuthService } from './auth.service';
export declare class AuthController {
    private auth;
    constructor(auth: AuthService);
    register(body: any): Promise<{
        id: string;
        cpf: string;
        name: string;
        password: string;
        balance: number;
        createdAt: Date;
    }>;
    login(body: any): Promise<{
        access_token: string;
    }>;
    me(req: any): Promise<{
        id: string;
        cpf: string;
        name: string;
        balance: number;
        createdAt: Date;
    } | null>;
}
