import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity.js';
import { decimalTransformer } from '../../common/decimal.transformer.js';
import { Funcion } from '../../funciones/entities/funcion.entity.js';
import { Cliente } from '../../clientes/entities/cliente.entity.js';

@Entity('boletos')
export class Boleto extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'id_boleto', unsigned: true })
  idBoleto: number;

  @Column({ name: 'id_funcion', type: 'int', unsigned: true })
  idFuncion: number;

  @Column({ name: 'id_cliente', type: 'int', unsigned: true })
  idCliente: number;

  @Column({ name: 'numero_asiento', type: 'int', unsigned: true })
  numeroAsiento: number;

  @Column({
    name: 'precio_pagado',
    type: 'decimal',
    precision: 10,
    scale: 2,
    transformer: decimalTransformer,
  })
  precioPagado: number;

  @ManyToOne(() => Funcion, (funcion) => funcion.boletos, {
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'id_funcion' })
  funcion: Relation<Funcion>;

  @ManyToOne(() => Cliente, (cliente) => cliente.boletos, {
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'id_cliente' })
  cliente: Relation<Cliente>;
}
