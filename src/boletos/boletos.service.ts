import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Not, Repository } from 'typeorm';
import { Boleto } from './entities/boleto.entity.js';
import { Funcion } from '../funciones/entities/funcion.entity.js';
import { Cliente } from '../clientes/entities/cliente.entity.js';
import { CreateBoletoDto } from './dto/create-boleto.dto.js';
import { UpdateBoletoDto } from './dto/update-boleto.dto.js';

@Injectable()
export class BoletosService {
  constructor(
    @InjectRepository(Boleto)
    private readonly boletosRepository: Repository<Boleto>,
    private readonly dataSource: DataSource,
  ) {}

  findAll() {
    return this.boletosRepository.find({
      relations: { funcion: true, cliente: true },
      order: { idBoleto: 'ASC' },
    });
  }

  async findOne(id: number) {
    const boleto = await this.boletosRepository.findOne({
      where: { idBoleto: id },
      relations: { funcion: true, cliente: true },
    });
    if (!boleto)
      throw new NotFoundException(`El boleto con id ${id} no existe`);
    return boleto;
  }

  async create(dto: CreateBoletoDto) {
    return this.dataSource.transaction(async (manager) => {
      const funcion = await manager
        .getRepository(Funcion)
        .createQueryBuilder('funcion')
        .setLock('pessimistic_write')
        .leftJoinAndSelect('funcion.sala', 'sala')
        .where('funcion.idFuncion = :id', { id: dto.idFuncion })
        .getOne();
      if (!funcion) {
        throw new NotFoundException(
          `La función con id ${dto.idFuncion} no existe`,
        );
      }

      const cliente = await manager.getRepository(Cliente).findOneBy({
        idCliente: dto.idCliente,
      });
      if (!cliente) {
        throw new NotFoundException(
          `El cliente con id ${dto.idCliente} no existe`,
        );
      }

      this.validarRangoAsiento(dto.numeroAsiento, funcion.sala.capacidad);
      await this.validarAsientoDisponible(
        manager.getRepository(Boleto),
        dto.idFuncion,
        dto.numeroAsiento,
      );

      const boleto = manager.getRepository(Boleto).create({
        idFuncion: dto.idFuncion,
        idCliente: dto.idCliente,
        numeroAsiento: dto.numeroAsiento,
        precioPagado: dto.precioPagado ?? funcion.precio,
      });
      return manager.getRepository(Boleto).save(boleto);
    });
  }

  async update(id: number, dto: UpdateBoletoDto) {
    return this.dataSource.transaction(async (manager) => {
      const boleto = await manager
        .getRepository(Boleto)
        .createQueryBuilder('boleto')
        .setLock('pessimistic_write')
        .where('boleto.idBoleto = :id', { id })
        .getOne();
      if (!boleto) {
        throw new NotFoundException(`El boleto con id ${id} no existe`);
      }

      const funcion = await manager
        .getRepository(Funcion)
        .createQueryBuilder('funcion')
        .setLock('pessimistic_write')
        .leftJoinAndSelect('funcion.sala', 'sala')
        .where('funcion.idFuncion = :id', { id: boleto.idFuncion })
        .getOne();
      if (!funcion) {
        throw new NotFoundException(
          `La función con id ${boleto.idFuncion} no existe`,
        );
      }

      const numeroAsiento = dto.numeroAsiento ?? boleto.numeroAsiento;
      this.validarRangoAsiento(numeroAsiento, funcion.sala.capacidad);
      await this.validarAsientoDisponible(
        manager.getRepository(Boleto),
        boleto.idFuncion,
        numeroAsiento,
        boleto.idBoleto,
      );

      Object.assign(boleto, dto);
      return manager.getRepository(Boleto).save(boleto);
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.boletosRepository.softDelete(id);
    return { mensaje: `Boleto con id ${id} anulado correctamente` };
  }

  private validarRangoAsiento(numero: number, capacidad: number) {
    if (numero < 1 || numero > capacidad) {
      throw new BadRequestException(
        `El número de asiento debe estar entre 1 y ${capacidad}`,
      );
    }
  }

  private async validarAsientoDisponible(
    repository: Repository<Boleto>,
    idFuncion: number,
    numeroAsiento: number,
    excluirId?: number,
  ) {
    const where = excluirId
      ? { idFuncion, numeroAsiento, idBoleto: Not(excluirId) }
      : { idFuncion, numeroAsiento };
    const ocupado = await repository.findOneBy(where);
    if (ocupado) {
      throw new BadRequestException(
        `El asiento ${numeroAsiento} ya está ocupado para la función ${idFuncion}`,
      );
    }
  }
}
