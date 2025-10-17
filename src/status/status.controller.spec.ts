import { Test, TestingModule } from '@nestjs/testing';
import { StatusController } from './status.controller';
import { StatusService } from './status.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

describe('StatusController', () => {
  let controller: StatusController;
  let statusService: StatusService;

  const mockUser = {
    email: 'test@example.com',
    username: 'testuser',
  };

  const mockStatus = {
    username: 'testuser',
    email: 'test@example.com',
    status: 'Test status',
    created_at: '2023-01-01T00:00:00.000Z',
  };

  const mockStatusService = {
    createStatus: jest.fn(),
    listByEmail: jest.fn(),
  };

  const mockJwtAuthGuard = {
    canActivate: jest.fn().mockReturnValue(true),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [StatusController],
      providers: [
        {
          provide: StatusService,
          useValue: mockStatusService,
        },
      ],
    })
      .overrideGuard(JwtAuthGuard)
      .useValue(mockJwtAuthGuard)
      .compile();

    controller = module.get<StatusController>(StatusController);
    statusService = module.get<StatusService>(StatusService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a new status', () => {
      const statusText = 'Test status';
      const req = { user: mockUser };

      mockStatusService.createStatus.mockReturnValue(mockStatus);

      const result = controller.create(req, statusText);

      expect(mockStatusService.createStatus).toHaveBeenCalledWith(
        mockUser.username,
        mockUser.email,
        statusText,
      );
      expect(result).toEqual(mockStatus);
    });
  });

  describe('list', () => {
    it('should list statuses for user', () => {
      const req = { user: mockUser };
      const statuses = [mockStatus];

      mockStatusService.listByEmail.mockReturnValue(statuses);

      const result = controller.list(req);

      expect(mockStatusService.listByEmail).toHaveBeenCalledWith(mockUser.email);
      expect(result).toEqual(statuses);
    });
  });
});
