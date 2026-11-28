import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import type { Relation } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity.js';
import { Funcion } from '../../funciones/entities/funcion.entity.js';

@Entity('salas')
export class Sala extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'id_sala', unsigned: true })
  idSala: number;

  @Column({ length: 100 })
  nombre: string;

  @Column({ type: 'int', unsigned: true })
  capacidad: number;

  @Column({ type: 'enum', enum: ['2D', '3D', 'IMAX'] })
  tipo: string;

  @OneToMany(() => Funcion, (funcion) => funcion.sala)
  funciones: Relation<Funcion[]>;
}
