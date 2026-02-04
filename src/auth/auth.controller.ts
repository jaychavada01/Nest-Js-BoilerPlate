import { Controller, Post, Body, Get, Headers } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignupDto } from './dto/signup.dto';
import { LoginDto } from './dto/login.dto';
import { Public } from 'src/common/decorators/public.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('signup')
  signUp(@Body() dto: SignupDto) {
    return this.authService.signupService(dto);
  }

  @Public()
  @Post('login')
  logIn(@Body() dto: LoginDto) {
    return this.authService.loginService(dto);
  }

  @Public()
  @Post('logout')
  logOut(@Headers('authorization') authHeader: string) {
    return this.authService.logoutService(authHeader);
  }
}
