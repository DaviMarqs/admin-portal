import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from '../../users/app/users.service';
import { USERS_REPOSITORY } from '../../users/ports/user.repository';

jest.mock('bcrypt', () => ({
  hash: jest.fn().mockResolvedValue('hashed-password'),
}));

describe('UsersService', () => {
  let service: UsersService;
  const mockRepo = {
    findByEmail: jest.fn(),
    create: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: USERS_REPOSITORY,
          useValue: mockRepo,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should create a user when email not exists', async () => {
    mockRepo.findByEmail.mockResolvedValue(null);
    mockRepo.create.mockResolvedValue({
      id: 1,
      email: 'test@test.com',
      name: 'Test',
    });

    const dto = { email: 'test@test.com', password: '123', name: 'Test' };
    const result = await service.createUser(dto);

    expect(mockRepo.findByEmail).toHaveBeenCalledWith('test@test.com');
    expect(result).toMatchObject({ id: 1, email: 'test@test.com' });
  });

  it('should throw if email already exists', async () => {
    mockRepo.findByEmail.mockResolvedValue({ id: 99, email: 'test@test.com' });

    await expect(
      service.createUser({
        email: 'test@test.com',
        password: '123',
        name: 'Test',
      }),
    ).rejects.toThrow('Email já cadastrado');
  });
});
