import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity.js';

@Entity('usuarios')
export class Usuario extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'id_usuario', type: 'int', unsigned: true })
  idUsuario: number;

  @Column({ length: 50, unique: true })
  username: string;

  @Column({ length: 160, unique: true })
  email: string;

  @Column({ length: 60, select: false })
  password: string;
}
