import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { StatusService } from './status.service';
import { Status } from '../entities/status.entity';
import { User } from '../entities/user.entity';

describe('StatusService', () => {
  let service: StatusService;
  let statusRepository: Repository<Status>;
  let userRepository: Repository<User>;

  const mockUser = {
    id: 1,
    username: 'testuser',
    email: 'test@example.com',
    passwordHash: 'hashedpassword',
  };

  const mockStatus = {
    id: 1,
    status: 'Test status',
    created_at: new Date('2023-01-01T00:00:00Z'),
    user: mockUser,
  };

  const mockStatusRepository = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
  };

  const mockUserRepository = {
    findOne: jest.fn(),
    save: jest.fn(),
    create: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        StatusService,
        {
          provide: getRepositoryToken(Status),
          useValue: mockStatusRepository,
        },
        {
          provide: getRepositoryToken(User),
          useValue: mockUserRepository,
        },
      ],
    }).compile();

    service = module.get<StatusService>(StatusService);
    statusRepository = module.get<Repository<Status>>(getRepositoryToken(Status));
    userRepository = module.get<Repository<User>>(getRepositoryToken(User));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('createStatus', () => {
    it('should create status for existing user', async () => {
      const username = 'testuser';
      const email = 'test@example.com';
      const statusText = 'Test status';

      mockUserRepository.findOne.mockResolvedValue(mockUser);
      mockStatusRepository.create.mockReturnValue(mockStatus);
      mockStatusRepository.save.mockResolvedValue(mockStatus);

      const result = await service.createStatus(username, email, statusText);

      expect(mockUserRepository.findOne).toHaveBeenCalledWith({
        where: { email: email.toLowerCase() },
      });
      expect(mockStatusRepository.create).toHaveBeenCalledWith({
        status: statusText,
        user: mockUser,
      });
      expect(mockStatusRepository.save).toHaveBeenCalledWith(mockStatus);
      expect(result).toEqual({
        username: mockUser.username,
        email: mockUser.email,
        status: mockStatus.status,
        created_at: mockStatus.created_at.toISOString(),
      });
    });

    it('should create user and status if user does not exist', async () => {
      const username = 'newuser';
      const email = 'new@example.com';
      const statusText = 'Test status';

      mockUserRepository.findOne.mockResolvedValue(null);
      mockUserRepository.create.mockReturnValue(mockUser);
      mockUserRepository.save.mockResolvedValue(mockUser);
      mockStatusRepository.create.mockReturnValue(mockStatus);
      mockStatusRepository.save.mockResolvedValue(mockStatus);

      const result = await service.createStatus(username, email, statusText);

      expect(mockUserRepository.findOne).toHaveBeenCalledWith({
        where: { email: email.toLowerCase() },
      });
      expect(mockUserRepository.create).toHaveBeenCalledWith({
        username,
        email: email.toLowerCase(),
        passwordHash: '',
      });
      expect(mockUserRepository.save).toHaveBeenCalledWith(mockUser);
      expect(mockStatusRepository.create).toHaveBeenCalledWith({
        status: statusText,
        user: mockUser,
      });
      expect(result).toEqual({
        username: mockUser.username,
        email: mockUser.email,
        status: mockStatus.status,
        created_at: mockStatus.created_at.toISOString(),
      });
    });
  });

  describe('listByEmail', () => {
    it('should return statuses for user', async () => {
      const email = 'test@example.com';
      const statuses = [mockStatus];

      mockUserRepository.findOne.mockResolvedValue(mockUser);
      mockStatusRepository.find.mockResolvedValue(statuses);

      const result = await service.listByEmail(email);

      expect(mockUserRepository.findOne).toHaveBeenCalledWith({
        where: { email: email.toLowerCase() },
      });
      expect(mockStatusRepository.find).toHaveBeenCalledWith({
        where: { user: { id: mockUser.id } },
        relations: ['user'],
      });
      expect(result).toEqual([
        {
          username: mockUser.username,
          email: mockUser.email,
          status: mockStatus.status,
          created_at: mockStatus.created_at.toISOString(),
        },
      ]);
    });

    it('should return empty array if user does not exist', async () => {
      const email = 'test@example.com';

      mockUserRepository.findOne.mockResolvedValue(null);

      const result = await service.listByEmail(email);

      expect(result).toEqual([]);
      expect(mockStatusRepository.find).not.toHaveBeenCalled();
    });
  });
});
