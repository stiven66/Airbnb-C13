import { Controller, Post, Body, UseGuards, Req, Get, Query, Param, Delete } from '@nestjs/common';
import { ReservasService } from './reservation.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('reservas')
export class ReservasController {
  constructor(private readonly reservasService: ReservasService) {}

  //Cada usuario logiado puede generar su propia reserva
  @UseGuards(JwtAuthGuard)
  @Post('crear')
  async crearReserva(@Body() body: { tipo: string; fechaInicio: string; fechaFin: string }, @Req() req) {
    return this.reservasService.crear(body, req.user.userId);
  }

  //Cada usuario puede ver todas sus reservas al logiarse
  @UseGuards(JwtAuthGuard)
  @Get('mis-reservas')
  async misReservas(@Req() req) {
    return this.reservasService.listarPorUsuario(req.user.userId);
  }

  // Solo Admin(Rusbell puede ver todas las reservas)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Get('todas')
  async todasReservas(@Query('from') from?: string, @Query('to') to?: string) {
    return this.reservasService.listarTodas({ from, to });
  }

  //Solo ADMIN puede eliminar cualquier reserva.
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Delete(':id')
  async eliminarReserva(@Param('id') id: number) {
    return this.reservasService.eliminar(id);
  }

}
