import 'reflect-metadata';
import { DataSource } from 'typeorm';
import ormConfig from './orm.config';

export const AppDataSource = new DataSource({
  ...ormConfig(),
  migrations: [__dirname + '/../migrations/*{.ts,.js}'],
});
