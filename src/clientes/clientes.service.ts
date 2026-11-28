import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cliente } from './entities/cliente.entity.js';
import { CreateClienteDto } from './dto/create-cliente.dto.js';
import { UpdateClienteDto } from './dto/update-cliente.dto.js';

@Injectable()
export class ClientesService {
  constructor(
    @InjectRepository(Cliente)
    private readonly clientesRepository: Repository<Cliente>,
  ) {}

  create(dto: CreateClienteDto) {
    return this.clientesRepository.save(this.clientesRepository.create(dto));
  }

  findAll() {
    return this.clientesRepository.find({ order: { paterno: 'ASC' } });
  }

  async findOne(id: number) {
    const cliente = await this.clientesRepository.findOne({
      where: { idCliente: id },
      relations: { boletos: { funcion: true } },
    });
    if (!cliente)
      throw new NotFoundException(`El cliente con id ${id} no existe`);
    return cliente;
  }

  async update(id: number, dto: UpdateClienteDto) {
    const cliente = await this.findOne(id);
    Object.assign(cliente, dto);
    return this.clientesRepository.save(cliente);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.clientesRepository.softDelete(id);
    return { mensaje: `Cliente con id ${id} eliminado correctamente` };
  }
}
