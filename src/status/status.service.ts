import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Status } from '../entities/status.entity';
import { User } from '../entities/user.entity';

export interface InMemoryStatus {
  username: string;
  email: string;
  status: string;
  created_at: string; // ISO string
}

@Injectable()
export class StatusService {
  constructor(
    @InjectRepository(Status) private readonly statusRepo: Repository<Status>,
    @InjectRepository(User) private readonly userRepo: Repository<User>,
  ) {}

  async createStatus(username: string, email: string, statusText: string) {
    let user = await this.userRepo.findOne({ where: { email: email.toLowerCase() } });
    if (!user) {
      user = await this.userRepo.save(this.userRepo.create({ username, email: email.toLowerCase(), passwordHash: '' }));
    }
    const status = this.statusRepo.create({ status: statusText, user });
    const saved = await this.statusRepo.save(status);
    return {
      username: user.username,
      email: user.email,
      status: saved.status,
      created_at: saved.created_at.toISOString(),
    };
  }

  async listByEmail(email: string) {
    const user = await this.userRepo.findOne({ where: { email: email.toLowerCase() } });
    if (!user) return [];
    const statuses = await this.statusRepo.find({ where: { user: { id: user.id } }, relations: ['user'] });
    return statuses.map((s) => ({
      username: s.user.username,
      email: s.user.email,
      status: s.status,
      created_at: s.created_at.toISOString(),
    }));
  }
}


