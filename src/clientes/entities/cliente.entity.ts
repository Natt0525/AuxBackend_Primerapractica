import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import type { Relation } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity.js';
import { Boleto } from '../../boletos/entities/boleto.entity.js';

@Entity('clientes')
export class Cliente extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'id_cliente', unsigned: true })
  idCliente: number;

  @Column({ length: 100 })
  nombres: string;

  @Column({ length: 80 })
  paterno: string;

  @Column({ length: 80 })
  materno: string;

  @Column({ length: 160, unique: true })
  email: string;

  @OneToMany(() => Boleto, (boleto) => boleto.cliente)
  boletos: Relation<Boleto[]>;
}
