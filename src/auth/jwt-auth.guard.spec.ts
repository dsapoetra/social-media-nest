import { Test, TestingModule } from '@nestjs/testing';
import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { JwtAuthGuard } from './jwt-auth.guard';

describe('JwtAuthGuard', () => {
  let guard: JwtAuthGuard;
  let jwtService: JwtService;

  const mockJwtService = {
    verify: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        JwtAuthGuard,
        {
          provide: JwtService,
          useValue: mockJwtService,
        },
      ],
    }).compile();

    guard = module.get<JwtAuthGuard>(JwtAuthGuard);
    jwtService = module.get<JwtService>(JwtService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(guard).toBeDefined();
  });

  describe('canActivate', () => {
    let mockRequest: any;
    let mockContext: ExecutionContext;

    beforeEach(() => {
      mockRequest = {
        headers: {},
      };

      mockContext = {
        switchToHttp: () => ({
          getRequest: () => mockRequest,
        }),
      } as ExecutionContext;
    });

    it('should return true for valid token', () => {
      const token = 'valid-jwt-token';
      const payload = { email: 'test@example.com', username: 'testuser' };

      mockRequest.headers.authorization = `Bearer ${token}`;
      mockJwtService.verify.mockReturnValue(payload);

      const result = guard.canActivate(mockContext);

      expect(mockJwtService.verify).toHaveBeenCalledWith(token);
      expect(mockRequest.user).toEqual(payload);
      expect(result).toBe(true);
    });

    it('should throw UnauthorizedException when authorization header is missing', () => {
      mockRequest.headers = {};

      expect(() => guard.canActivate(mockContext)).toThrow(UnauthorizedException);
      expect(() => guard.canActivate(mockContext)).toThrow('Missing Bearer token');
    });

    it('should throw UnauthorizedException when authorization header does not start with Bearer', () => {
      mockRequest.headers.authorization = 'Invalid token';

      expect(() => guard.canActivate(mockContext)).toThrow(UnauthorizedException);
      expect(() => guard.canActivate(mockContext)).toThrow('Missing Bearer token');
    });

    it('should throw UnauthorizedException when authorization header is undefined', () => {
      mockRequest.headers.authorization = undefined;

      expect(() => guard.canActivate(mockContext)).toThrow(UnauthorizedException);
      expect(() => guard.canActivate(mockContext)).toThrow('Missing Bearer token');
    });

    it('should throw UnauthorizedException for invalid token', () => {
      const token = 'invalid-jwt-token';
      mockRequest.headers.authorization = `Bearer ${token}`;
      mockJwtService.verify.mockImplementation(() => {
        throw new Error('Invalid token');
      });

      expect(() => guard.canActivate(mockContext)).toThrow(UnauthorizedException);
      expect(() => guard.canActivate(mockContext)).toThrow('Invalid or expired token');
    });

    it('should handle case insensitive Bearer prefix', () => {
      const token = 'valid-jwt-token';
      const payload = { email: 'test@example.com', username: 'testuser' };

      mockRequest.headers.authorization = `bearer ${token}`;
      mockJwtService.verify.mockReturnValue(payload);

      const result = guard.canActivate(mockContext);

      expect(mockJwtService.verify).toHaveBeenCalledWith(token);
      expect(mockRequest.user).toEqual(payload);
      expect(result).toBe(true);
    });

    it('should trim whitespace from token', () => {
      const token = 'valid-jwt-token';
      const payload = { email: 'test@example.com', username: 'testuser' };

      mockRequest.headers.authorization = `Bearer  ${token}  `;
      mockJwtService.verify.mockReturnValue(payload);

      const result = guard.canActivate(mockContext);

      expect(mockJwtService.verify).toHaveBeenCalledWith(token);
      expect(mockRequest.user).toEqual(payload);
      expect(result).toBe(true);
    });
  });
});
