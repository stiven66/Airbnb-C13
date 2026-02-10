import { Module } from '@nestjs/common';
import { MailService } from './mail.service';

@Module({
  providers: [MailService],
  exports: [MailService], // ✅ exporta para usar en otros módulos
})
export class MailModule {}
