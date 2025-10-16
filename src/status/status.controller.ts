import { Controller, Get, Post, Query, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { StatusService } from './status.service';

@ApiTags('status')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/v1/status')
export class StatusController {
  constructor(private readonly statusService: StatusService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new status' })
  @ApiQuery({ name: 'status', required: true })
  @ApiResponse({ status: 201 })
  create(@Req() req: any, @Query('status') status: string) {
    const { email, username } = req.user;
    return this.statusService.createStatus(username, email, status);
  }

  @Get()
  @ApiOperation({ summary: 'List statuses for current user' })
  @ApiResponse({ status: 200 })
  list(@Req() req: any) {
    const { email } = req.user;
    return this.statusService.listByEmail(email);
  }
}


