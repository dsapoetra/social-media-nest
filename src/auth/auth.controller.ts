import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { UsersService } from '../users/users.service';
import { SignupDto } from './dto/signup.dto';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';

@ApiTags('auth')
@Controller('api/v1')
export class AuthController {
  constructor(private readonly usersService: UsersService, private readonly jwtService: JwtService) {}

  @Post('signup')
  @ApiOperation({ summary: 'Signup new user' })
  @ApiResponse({ status: 201 })
  async signup(@Body() body: SignupDto) {
    const user = await this.usersService.createUser(body.username, body.email, body.password);
    return { user };
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Login and get JWT' })
  @ApiResponse({ status: 200 })
  async login(@Body() body: LoginDto) {
    const user = await this.usersService.validateUser(body.email, body.password);
    if (!user) {
      return { message: 'Invalid credentials' };
    }
    const token = this.jwtService.sign({ email: user.email, username: user.username });
    return { access_token: token };
  }
}


