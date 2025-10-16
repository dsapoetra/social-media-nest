import { Injectable, BadRequestException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';

export interface InMemoryUser {
  username: string;
  email: string;
  passwordHash: string;
}

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepo: Repository<User>,
  ) {}

  async createUser(username: string, email: string, password: string) {
    const existing = await this.usersRepo.findOne({ where: { email: email.toLowerCase() } });
    if (existing) {
      throw new BadRequestException('Email already registered');
    }
    const salt = bcrypt.genSaltSync(10);
    const passwordHash = bcrypt.hashSync(password, salt);
    const user = this.usersRepo.create({ username, email: email.toLowerCase(), passwordHash });
    const saved = await this.usersRepo.save(user);
    const { passwordHash: _, ...safeUser } = saved;
    return safeUser;
  }

  async validateUser(email: string, password: string) {
    const user = await this.usersRepo.findOne({ where: { email: email.toLowerCase() } });
    if (!user) return null;
    const ok = bcrypt.compareSync(password, user.passwordHash);
    if (!ok) return null;
    const { passwordHash: _, ...safeUser } = user;
    return safeUser;
  }

  async findByEmail(email: string) {
    const user = await this.usersRepo.findOne({ where: { email: email.toLowerCase() } });
    if (!user) return null;
    const { passwordHash: _, ...safeUser } = user;
    return safeUser;
  }
}


