import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity.js';
import { decimalTransformer } from '../../common/decimal.transformer.js';
import { Sala } from '../../salas/entities/sala.entity.js';
import { Pelicula } from '../../peliculas/entities/pelicula.entity.js';
import { Boleto } from '../../boletos/entities/boleto.entity.js';

@Entity('funciones')
export class Funcion extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'id_funcion', unsigned: true })
  idFuncion: number;

  @Column({ name: 'id_sala', type: 'int', unsigned: true })
  idSala: number;

  @Column({ name: 'id_pelicula', type: 'int', unsigned: true })
  idPelicula: number;

  @Column({ name: 'fecha_hora', type: 'datetime' })
  fechaHora: Date;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    transformer: decimalTransformer,
  })
  precio: number;

  @ManyToOne(() => Sala, (sala) => sala.funciones, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'id_sala' })
  sala: Relation<Sala>;

  @ManyToOne(() => Pelicula, (pelicula) => pelicula.funciones, {
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'id_pelicula' })
  pelicula: Relation<Pelicula>;

  @OneToMany(() => Boleto, (boleto) => boleto.funcion)
  boletos: Relation<Boleto[]>;
}
