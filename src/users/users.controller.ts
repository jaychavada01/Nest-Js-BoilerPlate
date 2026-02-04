import { Body, Controller, Get, Put, Req } from '@nestjs/common';
import { UsersService } from './users.service';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // GET /users/profile
  @Get('profile')
  getMyProfile(@Req() req: any) {
    return this.usersService.getMyProfile(req.user.sub);
  }

  // PUT /users/me
  @Put('profile')
  updateMyProfile(@Req() req: any, @Body() dto: UpdateProfileDto) {
    return this.usersService.updateMyProfile(req.user.sub, dto);
  }
}
