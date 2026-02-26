import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport'; //Esta importancion sirve para crear estrategias de autenticacion
import { ExtractJwt, Strategy } from 'passport-jwt'; //Importamos las estrategias de JWT desde passport-jwt
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Users } from 'src/users/users.entity';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(private readonly configService: ConfigService,
    @InjectRepository(Users) private userRepository: Repository<Users>
  ) {
    const secret = configService.get<string>('JWT_SECRET');
    if (!secret)
      throw new Error('JWT_SECRET es requerido en las variables de entorno');

    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), //Extraemos el token del encabezado Authorization como Bearer token
      ignoreExpiration: false, //No ignorar la expiración del token porque esta en falso
      secretOrKey: secret, //Clave secreta para verificar la firma del token
    });
  }

  // El método validate se ejecuta automáticamente después de verificar el token. Aquí podemos realizar validaciones adicionales, como verificar que el usuario exista en la base de datos.
  async validate(payload: any) {
    console.log('JWT payload ->', payload);
    const user = await this.userRepository.findOne({ where: { id: payload.sub } });
    if (!user) {
      return null;
    }
    return { userId: user.id, email: user.email, rol: user.rol }; // 👈 clave
  }
}