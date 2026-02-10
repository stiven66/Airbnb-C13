import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { OneToMany } from 'typeorm';
import { Reservas } from '../reservation/entity.reservation';

@Entity('usuarios') 
export class Users {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({
    type: 'enum',
    enum: ['VIAJERO', 'ANFITRION', 'ADMIN'], 
    default: 'VIAJERO',
  })
  rol: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  telefono?: string;


  @OneToMany(() => Reservas, (reserva) => reserva.usuario)
  reservas: Reservas[];
}
