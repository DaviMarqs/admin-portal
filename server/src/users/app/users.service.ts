import { Inject, Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import type { UsersRepository } from '../ports/user.repository';
import { USERS_REPOSITORY } from '../ports/user.repository';

@Injectable()
export class UsersService {
  constructor(
    @Inject(USERS_REPOSITORY) private readonly repo: UsersRepository,
  ) {}

  findByEmail(email: string) {
    return this.repo.findByEmail(email);
  }

  async seedAdmin() {
    const email = 'admin@admin.com';
    const exists = await this.repo.findByEmail(email);
    if (!exists) {
      await this.repo.create({
        name: 'Admin',
        email,
        passwordHash: await bcrypt.hash('admin123', 10),
      });
    }
  }

  async existsAdmin() {
    const email = 'admin@admin.com';
    const exists = await this.repo.findByEmail(email);
    return !!exists;
  }

  async createUser(dto: { name: string; email: string; password: string }) {
    const exists = await this.repo.findByEmail(dto.email);
    if (exists) throw new Error('Email já cadastrado');
    return this.repo.create({
      name: dto.name,
      email: dto.email,
      passwordHash: await bcrypt.hash(dto.password, 10),
    });
  }
}
