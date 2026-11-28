import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Funcion } from './entities/funcion.entity.js';
import { Sala } from '../salas/entities/sala.entity.js';
import { Pelicula } from '../peliculas/entities/pelicula.entity.js';
import { CreateFuncionDto } from './dto/create-funcion.dto.js';
import { UpdateFuncionDto } from './dto/update-funcion.dto.js';

@Injectable()
export class FuncionesService {
  constructor(
    @InjectRepository(Funcion)
    private readonly funcionesRepository: Repository<Funcion>,
    @InjectRepository(Sala)
    private readonly salasRepository: Repository<Sala>,
    @InjectRepository(Pelicula)
    private readonly peliculasRepository: Repository<Pelicula>,
  ) {}

  private async validarRelaciones(idSala: number, idPelicula: number) {
    const sala = await this.salasRepository.findOneBy({ idSala });
    if (!sala)
      throw new NotFoundException(`La sala con id ${idSala} no existe`);
    const pelicula = await this.peliculasRepository.findOneBy({ idPelicula });
    if (!pelicula) {
      throw new NotFoundException(`La película con id ${idPelicula} no existe`);
    }
  }

  async create(dto: CreateFuncionDto) {
    await this.validarRelaciones(dto.idSala, dto.idPelicula);
    const funcion = this.funcionesRepository.create({
      ...dto,
      fechaHora: new Date(dto.fechaHora),
    });
    return this.funcionesRepository.save(funcion);
  }

  findAll() {
    return this.funcionesRepository.find({
      relations: { sala: true, pelicula: true },
      order: { fechaHora: 'ASC' },
    });
  }

  async findOne(id: number) {
    const funcion = await this.funcionesRepository.findOne({
      where: { idFuncion: id },
      relations: { sala: true, pelicula: true, boletos: true },
    });
    if (!funcion)
      throw new NotFoundException(`La función con id ${id} no existe`);
    return funcion;
  }

  async update(id: number, dto: UpdateFuncionDto) {
    const funcion = await this.findOne(id);
    const idSala = dto.idSala ?? funcion.idSala;
    const idPelicula = dto.idPelicula ?? funcion.idPelicula;
    await this.validarRelaciones(idSala, idPelicula);
    Object.assign(funcion, dto, {
      fechaHora: dto.fechaHora ? new Date(dto.fechaHora) : funcion.fechaHora,
    });
    return this.funcionesRepository.save(funcion);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.funcionesRepository.softDelete(id);
    return { mensaje: `Función con id ${id} eliminada correctamente` };
  }
}
