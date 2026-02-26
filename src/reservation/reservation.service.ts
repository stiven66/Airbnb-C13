import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Reservas } from './entity.reservation';
import { Users } from '../users/users.entity';
import { MailService } from 'src/mail/mail.service';

@Injectable()
export class ReservasService {
  constructor(
    @InjectRepository(Reservas) private reservasRepo: Repository<Reservas>, private readonly mailService: MailService,
    @InjectRepository(Users) private usersRepo: Repository<Users>,
  ) {}

  //Cada usuario logiado puede generar su propia reserva
  async crear(data: { tipo: string; fechaInicio: string; fechaFin: string }, userId: number) {
    const usuario = await this.usersRepo.findOne({ where: { id: userId } });
    if (!usuario) {
      return { success: false, message: 'Usuario no encontrado' };
    }

    const reserva = this.reservasRepo.create({
      tipo: data.tipo,
      fechaInicio: new Date(data.fechaInicio),
      fechaFin: new Date(data.fechaFin),
      usuario,
    });

    await this.reservasRepo.save(reserva);

    // Notificar al administrador 
    await this.mailService.enviarReservaNotificacion(
        'admin@tuempresa.com', // correo del admin 
        reserva, 
    );

    return { success: true, reserva };
  }

  //Cada usuario puede ver todas sus reservas al logiarse
  async listarPorUsuario(userId: number) {
    return this.reservasRepo.find({
        where: { usuario: { id: userId } }, 
        relations: ['usuario'], 
    });
  }

  // Solo Admin(Rusbell puede ver todas las reservas)
  async listarTodas(filters?: { from?: string; to?: string }) {
    const query = this.reservasRepo.createQueryBuilder('reserva')
    .leftJoinAndSelect('reserva.usuario', 'usuario');

    if (filters?.from) {
        query.andWhere('reserva.fechaInicio >= :from', { from: filters.from });
    }
    if (filters?.to) {
        query.andWhere('reserva.fechaFin <= :to', { to: filters.to });
    }

    return query.getMany();
  }

  //Solo ADMIN puede eliminar cualquier reserva.
  async eliminar(id: number) {
    return this.reservasRepo.delete(id);
  }

  // Función para obtener reservas de un usuario específico
  async getReservasUsuario(userId: number) {
    return await this.reservasRepo.find({
      where: { usuario: { id: userId } },
      relations: ['usuario'],
    });
  }



}
