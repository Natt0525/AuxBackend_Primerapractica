import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';
import type { Relation } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity.js';
import { Pelicula } from '../../peliculas/entities/pelicula.entity.js';

@Entity('generos')
export class Genero extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'id_genero', unsigned: true })
  idGenero: number;

  @Column({ length: 80, unique: true })
  nombre: string;

  @Column({ type: 'text' })
  descripcion: string;

  @ManyToMany(() => Pelicula, (pelicula) => pelicula.generos)
  peliculas: Relation<Pelicula[]>;
}
