import { Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Role } from '../../common/enums/role.enum';
import { UseGuards } from '@nestjs/common';
import { AdminService } from './admin.service';

@ApiTags('admin')
@ApiBearerAuth('access-token')
@UseGuards(RolesGuard)
@Roles(Role.ADMIN, Role.MODERATOR)
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('stats')
  @ApiOperation({ summary: 'Get platform-wide statistics (admin/moderator only)' })
  getStats() {
    return this.adminService.getStats();
  }

  @Post('users/:id/ban')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Ban a user (admin only)' })
  banUser(@Param('id') id: string) {
    return this.adminService.banUser(id);
  }

  @Post('users/:id/unban')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Unban a user (admin only)' })
  unbanUser(@Param('id') id: string) {
    return this.adminService.unbanUser(id);
  }

  @Delete(':type/:id')
  @ApiOperation({ summary: 'Remove content as a moderation action' })
  removeContent(@Param('type') type: string, @Param('id') id: string) {
    return this.adminService.removeContent(type, id);
  }
}
