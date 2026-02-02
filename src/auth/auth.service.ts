import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
  ) {}

  async register(data: any) {
    const hash = await bcrypt.hash(data.password, 10);

    const user = await this.prisma.user.create({
      data: {
        cpf: data.cpf,
        name: data.name,
        password: hash,
      },
    });

    return user;
  }

  async login(data: any) {
    const user = await this.prisma.user.findUnique({
      where: { cpf: data.cpf },
    });

    if (!user) throw new Error('Usuário não encontrado');

    const payload = { sub: user.id, cpf: user.cpf };

    return {
      access_token: this.jwt.sign(payload),
    };
  }
async me(userId: string) {
    return this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        cpf: true,
        name: true,
        balance: true,
        createdAt: true,
      },
    });
  }
}
