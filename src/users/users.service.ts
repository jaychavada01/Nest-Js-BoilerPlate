import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from 'src/database/entities/user.entity';

import { UpdateProfileDto } from './dto/update-profile.dto';
import { UserProfile } from 'src/database/entities/user-profile.entity';
import { HTTP_STATUS_CODE } from 'src/common/constants/app.constants';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,

    @InjectRepository(UserProfile)
    private readonly profileRepo: Repository<UserProfile>,
  ) {}

  // GET MY PROFILE
  async getMyProfile(userId: string) {
    // fetch user (auth-level data)
    const user = await this.userRepo.findOne({
      where: { id: userId },
      select: ['id', 'email', 'created_at'],
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    // fetch profile (optional)
    const profile = await this.profileRepo.findOne({
      where: { user: { id: userId } },
    });

    return {
      status: HTTP_STATUS_CODE.OK,
      data: {
        user,
        profile: profile ?? null,
      },
    };
  }

  // UPDATE MY PROFILE
  async updateMyProfile(userId: string, dto: UpdateProfileDto) {
    let profile = await this.profileRepo.findOne({
      where: { user: { id: userId } },
      relations: ['user'],
    });

    if (!profile) {
      profile = this.profileRepo.create({
        user: { id: userId } as User,
      });
    }

    Object.assign(profile, dto);

    return {
      status: HTTP_STATUS_CODE.OK,
      data: {},
    };
  }
}
