import {
  Column,
  Entity,
  Index,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Client } from './client.entity';

@Entity('addresses')
export class Address {
  @PrimaryGeneratedColumn() id: number;

  @Index()
  @ManyToOne(() => Client, (c) => c.addresses, { onDelete: 'CASCADE' })
  client: Client;

  @Column({ length: 160 }) street: string;
  @Column({ length: 20 }) number: string;
  @Column({ length: 120, nullable: true }) complement?: string;
  @Column({ length: 120 }) district: string;
  @Column({ length: 120 }) city: string;
  @Column({ type: 'char', length: 2 }) state: string;
  @Column({ type: 'char', length: 8, name: 'zip_code' }) zipCode: string;
}
