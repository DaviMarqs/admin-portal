import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientsService } from './app/clients.service';
import { Address } from './domain/address.entity';
import { Client } from './domain/client.entity';
import { ClientsController } from './http/clients.controller';
import { AddressesTypeormRepository } from './infra/addresses.typeorm.repository';
import { ClientsTypeormRepository } from './infra/clients.typeorm.repository';
import { ADDRESSES_REPOSITORY } from './ports/addresses.repository';
import { CLIENTS_REPOSITORY } from './ports/clients.repository';

@Module({
  imports: [TypeOrmModule.forFeature([Client, Address])],
  controllers: [ClientsController],
  providers: [
    ClientsService,
    { provide: CLIENTS_REPOSITORY, useClass: ClientsTypeormRepository },
    { provide: ADDRESSES_REPOSITORY, useClass: AddressesTypeormRepository },
  ],
})
export class ClientsModule {}
