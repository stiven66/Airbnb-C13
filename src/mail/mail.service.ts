import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com', // o el servidor SMTP que uses
      port: 587,
      secure: false, // true para 465, false para otros puertos
      auth: {
        user: process.env.MAIL_USER, // tu correo
        pass: process.env.MAIL_PASS, // tu contraseña o app password
      },
    });
  }

  async enviarReservaNotificacion(adminEmail: string, reserva: any) {
    const mailOptions = {
      from: `"Sistema de Reservas" <${process.env.MAIL_USER}>`,
      to: adminEmail,
      subject: 'Nueva reserva recibida',
      html: `
        <h3>Detalles de la nueva reserva</h3>
        <p><strong>Usuario:</strong> ${reserva.usuario?.nombre} (${reserva.usuario?.email})</p>
        <p><strong>Teléfono:</strong> ${reserva.usuario?.telefono || 'No registrado'}</p>
        <p><strong>Tipo:</strong> ${reserva.tipo}</p>
        <p><strong>Desde:</strong> ${reserva.fechaInicio}</p>
        <p><strong>Hasta:</strong> ${reserva.fechaFin}</p>
      `,
    };

    await this.transporter.sendMail(mailOptions);
  }
}
