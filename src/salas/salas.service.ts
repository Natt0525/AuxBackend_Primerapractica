import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Sala } from './entities/sala.entity.js';
import { CreateSalaDto } from './dto/create-sala.dto.js';
import { UpdateSalaDto } from './dto/update-sala.dto.js';

@Injectable()
export class SalasService {
  constructor(
    @InjectRepository(Sala)
    private readonly salasRepository: Repository<Sala>,
  ) {}

  create(dto: CreateSalaDto) {
    return this.salasRepository.save(this.salasRepository.create(dto));
  }

  findAll() {
    return this.salasRepository.find({ order: { idSala: 'ASC' } });
  }

  async findOne(id: number) {
    const sala = await this.salasRepository.findOne({
      where: { idSala: id },
      relations: { funciones: true },
    });
    if (!sala) throw new NotFoundException(`La sala con id ${id} no existe`);
    return sala;
  }

  async update(id: number, dto: UpdateSalaDto) {
    const sala = await this.findOne(id);
    Object.assign(sala, dto);
    return this.salasRepository.save(sala);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.salasRepository.softDelete(id);
    return { mensaje: `Sala con id ${id} eliminada correctamente` };
  }
}
