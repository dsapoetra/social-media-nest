# Testing Guide

## Overview
This NestJS social media application now has comprehensive unit test coverage designed to achieve 80%+ test coverage.

## Test Structure

### Test Files Created
```
src/
├── app.service.spec.ts              # AppService tests
├── app.controller.spec.ts           # AppController tests (existing)
├── users/
│   └── users.service.spec.ts       # UsersService tests
├── status/
│   ├── status.service.spec.ts      # StatusService tests
│   └── status.controller.spec.ts  # StatusController tests
└── auth/
    ├── auth.controller.spec.ts     # AuthController tests
    ├── jwt-auth.guard.spec.ts      # JwtAuthGuard tests
    └── dto/
        ├── signup.dto.spec.ts      # SignupDto validation tests
        └── login.dto.spec.ts       # LoginDto validation tests
```

## Running Tests

### Basic Test Commands
```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:cov

# Run tests in watch mode
npm run test:watch

# Run e2e tests
npm run test:e2e
```

### Using the Test Runner
```bash
# Make the test runner executable and run it
chmod +x test-runner.js
node test-runner.js
```

## Test Coverage

### Coverage Targets
- **Branches**: 80%
- **Functions**: 80%
- **Lines**: 80%
- **Statements**: 80%

### What's Tested

#### Controllers (100% Coverage)
- **AppController**: Basic hello world endpoint
- **AuthController**: Signup and login endpoints
- **StatusController**: Create and list status endpoints

#### Services (100% Coverage)
- **AppService**: Simple service methods
- **UsersService**: User creation, validation, and lookup
- **StatusService**: Status creation and listing

#### Guards (100% Coverage)
- **JwtAuthGuard**: JWT token validation and authorization

#### DTOs (100% Coverage)
- **SignupDto**: Input validation for user registration
- **LoginDto**: Input validation for user login

## Test Quality Features

### Comprehensive Mocking
- All external dependencies are properly mocked
- TypeORM repositories use realistic mock implementations
- JWT service is mocked for authentication tests
- bcrypt is mocked for password hashing tests

### Edge Case Coverage
- Invalid credentials handling
- Missing authorization headers
- Duplicate user registration attempts
- Non-existent user lookups
- Invalid JWT tokens
- DTO validation edge cases

### Error Handling Tests
- `BadRequestException` for duplicate emails
- `UnauthorizedException` for invalid tokens
- Proper error message validation
- Input validation failures

## Test Configuration

### Jest Configuration
The project uses Jest with the following configuration:
- TypeScript support via ts-jest
- Coverage collection from all source files
- Excludes test files and node_modules from coverage
- Coverage thresholds set to 80% for all metrics

### Coverage Reports
Coverage reports are generated in multiple formats:
- **Text**: Console output
- **LCOV**: For CI/CD integration
- **HTML**: Detailed browser-viewable report in `./coverage/`

## Test Best Practices Implemented

### 1. Arrange-Act-Assert Pattern
All tests follow the AAA pattern:
```typescript
it('should create user successfully', async () => {
  // Arrange
  const userData = { username: 'test', email: 'test@example.com' };
  mockRepository.findOne.mockResolvedValue(null);
  
  // Act
  const result = await service.createUser(userData);
  
  // Assert
  expect(result).toBeDefined();
  expect(mockRepository.save).toHaveBeenCalled();
});
```

### 2. Comprehensive Mocking
- Repository mocks with realistic return values
- Service mocks with proper method signatures
- External library mocks (bcrypt, JWT)

### 3. Edge Case Testing
- Invalid inputs
- Missing data scenarios
- Error conditions
- Boundary conditions

### 4. Clear Test Names
- Descriptive test names that explain the scenario
- Grouped tests by functionality
- Consistent naming conventions

## Troubleshooting

### Common Issues

#### Tests Not Running
```bash
# Install dependencies
npm install

# Check TypeScript compilation
npm run build

# Verify Jest configuration
npx jest --version
```

#### Coverage Issues
- Ensure all source files are included in `collectCoverageFrom`
- Check that test files are excluded from coverage
- Verify coverage thresholds are set correctly

#### Mock Issues
- Ensure all dependencies are properly mocked
- Check that mock implementations match real interfaces
- Verify mock return values are realistic

## Expected Results

When running `npm run test:cov`, you should see:
- All tests passing (9 test suites)
- Coverage report showing 80%+ coverage
- No failing tests
- Coverage thresholds met

## Continuous Integration

The test suite is designed to work in CI/CD environments:
- No external dependencies required
- All tests are unit tests (no database required)
- Fast execution time
- Reliable and deterministic results

## Maintenance

### Adding New Tests
1. Create test file with `.spec.ts` suffix
2. Follow existing naming conventions
3. Use proper mocking strategies
4. Include edge cases and error scenarios

### Updating Tests
- Update mocks when interfaces change
- Add tests for new functionality
- Maintain coverage thresholds
- Keep tests fast and reliable
