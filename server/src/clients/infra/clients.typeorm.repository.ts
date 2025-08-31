import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';
import { Client } from '../domain/client.entity';
import { ClientsRepository, Paginated } from '../ports/clients.repository';

@Injectable()
export class ClientsTypeormRepository implements ClientsRepository {
  constructor(@InjectRepository(Client) private repo: Repository<Client>) {}

  async paginate(
    page: number,
    limit: number,
    q?: string,
  ): Promise<Paginated<Client>> {
    const where = q ? [{ name: Like(`%${q}%`) }, { cpf: Like(`%${q}%`) }] : {};
    const [items, total] = await this.repo.findAndCount({
      where,
      skip: (page - 1) * limit,
      take: limit,
      order: { id: 'DESC' },
      relations: ['addresses'],
    });
    return { items, total, page, limit };
  }
  findById(id: number) {
    return this.repo.findOne({ where: { id }, relations: ['addresses'] });
  }
  create(data: Partial<Client>) {
    return this.repo.save(this.repo.create(data));
  }
  async update(id: number, data: Partial<Client>): Promise<Client> {
    const entity = await this.repo.preload({
      id,
      ...data,
    });

    if (!entity) {
      throw new NotFoundException('Client not found');
    }

    return this.repo.save(entity);
  }

  async remove(id: number) {
    await this.repo.delete(id);
  }
}
