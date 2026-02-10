import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Users } from 'src/users/users.entity';
import { UsersModule } from './users/users.module';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './auth/jwt.strategy';
import { Reservas } from './reservation/entity.reservation';
import { ReservasModule } from './reservation/reservation.module';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true,  
    }),
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: '5h'},
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DATABASE_HOST,   
      port: parseInt(process.env.DATABASE_PORT || '5432'),
      username: process.env.DATABASE_USERNAME,  
      password: process.env.DATABASE_PASSWORD, 
      database: process.env.DATABASE_NAME,
      entities: [Users, Reservas],
      synchronize: true, 
    }),
    UsersModule, ReservasModule, AuthModule,
  ],
  providers: [JwtStrategy],
})
export class AppModule {}
