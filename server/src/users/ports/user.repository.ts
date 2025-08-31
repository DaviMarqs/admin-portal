import { User } from '../domain/users.entity';
export interface UsersRepository {
  findByEmail(email: string): Promise<User | null>;
  create(user: Partial<User>): Promise<User>;
}
export const USERS_REPOSITORY = 'USERS_REPOSITORY';
