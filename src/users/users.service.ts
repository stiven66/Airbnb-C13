import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Users } from './users.entity';
import { CreateUsersDto } from './dto/create-users.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(Users) private usuariosRepo: Repository<Users>,
  private readonly jwtService: JwtService,
  ) {}
  
  //Registarar usuario
  async registrar(data: CreateUsersDto) {
    // 1. Validar contraseñas
    if (data.password !== data.confirmPassword) {
      return { mensaje: 'Las contraseñas no coinciden' };
    }

    // 2. Verificar si el email ya existe
    const existe = await this.usuariosRepo.findOne({ where: { email: data.email } });
    if (existe) {
      return { mensaje: 'El email ya está registrado' };
    }

    // 3. Encriptar contraseña
    const hashedPassword = await bcrypt.hash(data.password, 10);

    // 4. Crear usuario
    const nuevoUsuario = this.usuariosRepo.create({
      nombre: data.nombre,
      email: data.email,
      password: hashedPassword,
      rol: 'VIAJERO', // valor por defecto
      telefono: data.telefono || undefined, // opcional
    });

    await this.usuariosRepo.save(nuevoUsuario);

    return { mensaje: 'Usuario registrado con éxito', usuario: nuevoUsuario };
  }

  //Buscamos si el usuario existo por medio del email
  async findByEmail(email: string): Promise<Users | null> {
    return await this.usuariosRepo.findOne({ where: { email } });
  }


  //Login: Validar credenciales
  async login(email: string, password: string): Promise<{ success: boolean; rol?: string; message?: string; access_token?: string }> { 
    const user = await this.findByEmail(email); 
    if (!user) { 
        return { success: false, message: 'Usuario no encontrado' }; 
    } 
    const match = await bcrypt.compare(password, user.password); 
    if (!match) { 
        return { success: false, message: 'Contraseña incorrecta' }; 
    } 
    // ✅ Generar token con id y rol 
    const payload = { sub: user.id, rol: user.rol }; 
    const token = this.jwtService.sign(payload);

    return { success: true, rol: user.rol, access_token: token}; 
    } 
}

