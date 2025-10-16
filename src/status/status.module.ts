import { Module } from '@nestjs/common';
import { StatusController } from './status.controller';
import { StatusService } from './status.service';
import { AuthModule } from '../auth/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Status } from '../entities/status.entity';
import { User } from '../entities/user.entity';

@Module({
  imports: [AuthModule, TypeOrmModule.forFeature([Status, User])],
  controllers: [StatusController],
  providers: [StatusService],
})
export class StatusModule {}


