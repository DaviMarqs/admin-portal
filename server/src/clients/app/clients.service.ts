import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { AddressesRepository } from '../ports/addresses.repository';
import { ADDRESSES_REPOSITORY } from '../ports/addresses.repository';
import type { ClientsRepository } from '../ports/clients.repository';
import { CLIENTS_REPOSITORY } from '../ports/clients.repository';

@Injectable()
export class ClientsService {
  constructor(
    @Inject(CLIENTS_REPOSITORY) private clients: ClientsRepository,
    @Inject(ADDRESSES_REPOSITORY) private addresses: AddressesRepository,
  ) {}

  paginate(page: number, limit: number, q?: string) {
    return this.clients.paginate(page, limit, q);
  }

  async findById(id: number) {
    const c = await this.clients.findById(id);
    if (!c) throw new NotFoundException('Client not found');
    return c;
  }

  create(dto: any) {
    return this.clients.create(dto);
  }
  update(id: number, dto: any) {
    return this.clients.update(id, dto);
  }
  remove(id: number) {
    return this.clients.remove(id);
  }

  listAddresses(clientId: number) {
    return this.addresses.listByClient(clientId);
  }
  addAddress(clientId: number, addr: any) {
    return this.addresses.add(clientId, addr);
  }
  updateAddress(clientId: number, addressId: number, addr: any) {
    return this.addresses.update(clientId, addressId, addr);
  }
  removeAddress(clientId: number, addressId: number) {
    return this.addresses.remove(clientId, addressId);
  }
}
