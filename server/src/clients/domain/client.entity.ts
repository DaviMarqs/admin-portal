import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Address } from './address.entity';

@Entity('clients')
export class Client {
  @PrimaryGeneratedColumn() id: number;
  @Column({ length: 160 }) name: string;
  @Column({ type: 'date', name: 'birth_date' }) birthDate: string;
  @Column({ type: 'char', length: 11, unique: true }) cpf: string;
  @Column({ length: 20 }) rg: string;
  @Column({ length: 20 }) phone: string;
  @OneToMany(() => Address, (a) => a.client, { cascade: true })
  addresses: Address[];
  @CreateDateColumn({ name: 'created_at' }) createdAt: Date;
  @UpdateDateColumn({ name: 'updated_at' }) updatedAt: Date;
}
