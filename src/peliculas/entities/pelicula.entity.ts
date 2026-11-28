import {
  Column,
  Entity,
  JoinTable,
  ManyToMany,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity.js';
import { Funcion } from '../../funciones/entities/funcion.entity.js';
import { Genero } from '../../generos/entities/genero.entity.js';

@Entity('peliculas')
export class Pelicula extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'id_pelicula', unsigned: true })
  idPelicula: number;

  @Column({ length: 180 })
  titulo: string;

  @Column({ type: 'text' })
  sinopsis: string;

  @Column({ name: 'duracion_min', type: 'int', unsigned: true })
  duracionMin: number;

  @Column({ type: 'enum', enum: ['ATP', '+13', '+18'] })
  clasificacion: string;

  @ManyToMany(() => Genero, (genero) => genero.peliculas)
  @JoinTable({
    name: 'pelicula_genero',
    joinColumn: { name: 'id_pelicula', referencedColumnName: 'idPelicula' },
    inverseJoinColumn: { name: 'id_genero', referencedColumnName: 'idGenero' },
  })
  generos: Relation<Genero[]>;

  @OneToMany(() => Funcion, (funcion) => funcion.pelicula)
  funciones: Relation<Funcion[]>;
}
