import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { ClientsModule } from './clients/clients.module';
import ormConfig from './config/orm.config';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        ...ormConfig(),
        autoLoadEntities: true,
      }),
    }),
    AuthModule,
    UsersModule,
    ClientsModule,
  ],
})
export class AppModule {}
