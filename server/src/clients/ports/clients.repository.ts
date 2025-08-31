import { Client } from '../domain/client.entity';

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}

export interface ClientsRepository {
  paginate(page: number, limit: number, q?: string): Promise<Paginated<Client>>;
  findById(id: number): Promise<Client | null>;
  create(data: Partial<Client>): Promise<Client>;
  update(id: number, data: Partial<Client>): Promise<Client>;
  remove(id: number): Promise<void>;
}
export const CLIENTS_REPOSITORY = 'CLIENTS_REPOSITORY';
