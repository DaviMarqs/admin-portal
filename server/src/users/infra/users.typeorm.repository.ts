import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../domain/users.entity';
import { UsersRepository } from '../ports/user.repository';

@Injectable()
export class UsersTypeormRepository implements UsersRepository {
  constructor(@InjectRepository(User) private repo: Repository<User>) {}
  findByEmail(email: string) {
    return this.repo.findOne({ where: { email } });
  }
  create(user: Partial<User>) {
    return this.repo.save(this.repo.create(user));
  }
}
