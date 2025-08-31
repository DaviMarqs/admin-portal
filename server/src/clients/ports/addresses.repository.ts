import { Address } from '../domain/address.entity';
export interface AddressesRepository {
  listByClient(clientId: number): Promise<Address[]>;
  add(clientId: number, addr: Partial<Address>): Promise<Address>;
  update(
    clientId: number,
    addressId: number,
    addr: Partial<Address>,
  ): Promise<Address>;
  remove(clientId: number, addressId: number): Promise<void>;
}
export const ADDRESSES_REPOSITORY = 'ADDRESSES_REPOSITORY';
