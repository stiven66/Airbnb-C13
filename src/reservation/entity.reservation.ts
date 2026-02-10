import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Users } from '../users/users.entity';

@Entity('reservas') // ✅ asegúrate de que coincida con el nombre real de la tabla
export class Reservas {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'enum', enum: ['single', 'double', 'full'] })
  tipo: string;

  @Column({ type: 'date' })
  fechaInicio: Date;

  @Column({ type: 'date' })
  fechaFin: Date;

  @ManyToOne(() => Users, (user) => user.reservas, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'usuario_id' }) 
  usuario: Users;
}
