import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from './auth.service';
import type { Response } from 'express'; 
import { Res } from '@nestjs/common';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get('google')
  @UseGuards(AuthGuard('google'))
  async googleLogin() {
    // Redirige a Google automáticamente
  }

  @Get('google/callback')
  @UseGuards(AuthGuard('google'))
  async googleCallback(@Req() req, @Res() res: Response) {
    const googleUser = req.user;
    const user = await this.authService.findOrCreateGoogleUser(googleUser);
    console.log('Google user recibido:', googleUser);

    const token = await this.authService.generateJwt(user);
    console.log('Usuario en BD:', user);


    return res.redirect(`http://127.0.0.1:5501/airbnb-sanja/src/frontend/login.html?token=${token}&rol=${user.rol}`);
  }
}
