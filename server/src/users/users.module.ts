import { Module, OnModuleInit } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './app/users.service';
import { User } from './domain/users.entity';
import { UsersController } from './http/users.controller';
import { UsersTypeormRepository } from './infra/users.typeorm.repository';
import { USERS_REPOSITORY } from './ports/user.repository';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [UsersController],
  providers: [
    UsersService,
    { provide: USERS_REPOSITORY, useClass: UsersTypeormRepository },
  ],
  exports: [UsersService],
})
export class UsersModule implements OnModuleInit {
  constructor(private readonly users: UsersService) {}
  async onModuleInit() {
    if (!(await this.users.existsAdmin())) {
      await this.users.seedAdmin();
    }
  }
}
