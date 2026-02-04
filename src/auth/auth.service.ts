import {
  ConflictException,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';

import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';

import { User } from 'src/database/entities/user.entity';
import { RefreshToken } from 'src/database/entities/refresh-token.entity';

import { SignupDto } from './dto/signup.dto';
import { LoginDto } from './dto/login.dto';

import { getRequiredEnv } from 'src/config/env.helper';
import { HTTP_STATUS_CODE } from 'src/common/constants/app.constants';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);
  private readonly jwtSecret: string;
  private readonly jwtRefreshSecret: string;

  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,

    @InjectRepository(RefreshToken)
    private readonly refreshTokenRepo: Repository<RefreshToken>,

    private readonly configService: ConfigService,
  ) {
    this.jwtSecret = getRequiredEnv(this.configService, 'JWT_SECRET');
    this.jwtRefreshSecret = getRequiredEnv(
      this.configService,
      'JWT_REFRESH_SECRET',
    );
  }

  // SIGNUP
  async signupService(dto: SignupDto) {
    const exists = await this.userRepo.findOne({
      where: { email: dto.email },
    });

    if (exists) {
      throw new ConflictException('Email already registered');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const user = this.userRepo.create({
      email: dto.email,
      password: hashedPassword,
    });

    await this.userRepo.save(user);

    const signupData = {
      id: user.id,
      email: user.email,
    };

    return {
      status: HTTP_STATUS_CODE.CREATED,
      data: signupData,
    };
  }

  // LOGIN
  async loginService(dto: LoginDto) {
    const user = await this.userRepo.findOne({
      where: { email: dto.email },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isValid = await bcrypt.compare(dto.password, user.password);

    if (!isValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const accessToken = jwt.sign(
      { sub: user.id, email: user.email },
      this.jwtSecret,
      { expiresIn: '1d' },
    );

    const refreshToken = jwt.sign({ sub: user.id }, this.jwtRefreshSecret, {
      expiresIn: '7d',
    });

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await this.refreshTokenRepo.save(
      this.refreshTokenRepo.create({
        token: refreshToken,
        user,
        expires_at: expiresAt,
      }),
    );

    const loginData = {
      access_token: accessToken,
      refresh_token: refreshToken,
    };

    return {
      status: HTTP_STATUS_CODE.OK,
      data: loginData,
    };
  }

  // LOGOUT
  async logoutService(authHeader?: string) {
    if (!authHeader) {
      throw new UnauthorizedException('Authorization header missing');
    }

    const [, refreshToken] = authHeader.split(' ');

    if (!refreshToken) {
      throw new UnauthorizedException('Invalid authorization format');
    }

    await this.refreshTokenRepo.delete({ token: refreshToken });

    return {
      status: HTTP_STATUS_CODE.OK,
      message: 'Logged out successfully',
    };
  }
}
