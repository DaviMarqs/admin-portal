import { JwtService } from '@nestjs/jwt';
import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from '../../auth/auth.service';
import { UsersService } from '../../users/app/users.service';

jest.mock('bcrypt', () => ({
  compare: jest.fn().mockResolvedValue(true),
  hash: jest.fn().mockResolvedValue('hashed-password'),
}));

describe('AuthService', () => {
  let service: AuthService;
  let usersService: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: UsersService,
          useValue: {
            findByEmail: jest.fn().mockResolvedValue({
              id: 1,
              email: 'test@test.com',
              passwordHash: 'hashed-password',
              name: 'Test',
            }),
          },
        },
        {
          provide: JwtService,
          useValue: {
            signAsync: jest.fn().mockResolvedValue('signed-jwt'),
          },
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    usersService = module.get<UsersService>(UsersService);
  });

  it('should login with valid credentials', async () => {
    const token = await service.login('test@test.com', 'password');
    expect(token).toEqual({ token: 'signed-jwt' });
  });

  it('should throw if credentials are invalid', async () => {
    jest.spyOn(usersService, 'findByEmail').mockResolvedValue(null);
    await expect(service.login('wrong@test.com', 'wrong')).rejects.toThrow(
      'Credenciais inválidas',
    );
  });
});
