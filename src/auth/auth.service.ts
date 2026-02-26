import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Users } from 'src/users/users.entity';
import { JwtService } from '@nestjs/jwt';


@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Users)
    private readonly userRepository: Repository<Users>,
    private readonly jwtService: JwtService) {}

  async findOrCreateGoogleUser(googleUser: any) { 
    let user = await this.userRepository.findOne({ where: { email: googleUser.email } }); 
    
    if (!user) { 
        user = this.userRepository.create({ 
            nombre: googleUser.nombre, 
            email: googleUser.email, 
            password: '', // vacío porque se loguea con Google 
            rol: 'VIAJERO', 
            telefono: undefined, 
        }); 
        await this.userRepository.save(user); 
    } else { 
        // opcional: actualizar datos 
    user.nombre = googleUser.nombre; 
    await this.userRepository.save(user);
  } 
  return user; 
  }
    
  async generateJwt(user: any) {
    const payload = { sub: user.id, email: user.email, rol: user.rol };
    return this.jwtService.sign(payload);
  }
}
