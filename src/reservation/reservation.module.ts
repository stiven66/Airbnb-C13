import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Reservas } from './entity.reservation';
import { ReservasService } from './reservation.service';
import { ReservasController } from './reservation.controller';
import { Users } from '../users/users.entity';
import { MailModule } from '../mail/mail.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Reservas, Users]), MailModule // ✅ entidades que usa este módulo
  ],
  controllers: [ReservasController],
  providers: [ReservasService],
  exports: [ReservasService], // opcional, si quieres usarlo en otros módulos
})
export class ReservasModule {}
