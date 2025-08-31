import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Address } from '../domain/address.entity';
import { AddressesRepository } from '../ports/addresses.repository';

@Injectable()
export class AddressesTypeormRepository implements AddressesRepository {
  constructor(@InjectRepository(Address) private repo: Repository<Address>) {}
  listByClient(clientId: number) {
    return this.repo.find({ where: { client: { id: clientId } } });
  }
  async add(clientId: number, addr: Partial<Address>) {
    return this.repo.save(
      this.repo.create({ ...addr, client: { id: clientId } as any }),
    );
  }
  async update(
    clientId: number,
    addressId: number,
    addr: Partial<Address>,
  ): Promise<Address> {
    const entity = await this.repo.preload({
      id: addressId,
      ...addr,
      client: { id: clientId },
    });

    if (!entity) {
      throw new NotFoundException('Address not found');
    }

    return this.repo.save(entity);
  }

  async remove(clientId: number, addressId: number) {
    await this.repo.delete({ id: addressId } as any);
  }
}
