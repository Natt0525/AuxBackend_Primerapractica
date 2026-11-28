import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Genero } from './entities/genero.entity.js';
import { CreateGeneroDto } from './dto/create-genero.dto.js';
import { UpdateGeneroDto } from './dto/update-genero.dto.js';

@Injectable()
export class GenerosService {
  constructor(
    @InjectRepository(Genero)
    private readonly generosRepository: Repository<Genero>,
  ) {}

  create(dto: CreateGeneroDto) {
    return this.generosRepository.save(this.generosRepository.create(dto));
  }

  findAll() {
    return this.generosRepository.find({ order: { nombre: 'ASC' } });
  }

  async findOne(id: number) {
    const genero = await this.generosRepository.findOne({
      where: { idGenero: id },
      relations: { peliculas: true },
    });
    if (!genero)
      throw new NotFoundException(`El género con id ${id} no existe`);
    return genero;
  }

  async update(id: number, dto: UpdateGeneroDto) {
    const genero = await this.findOne(id);
    Object.assign(genero, dto);
    return this.generosRepository.save(genero);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.generosRepository.softDelete(id);
    return { mensaje: `Género con id ${id} eliminado correctamente` };
  }
}
