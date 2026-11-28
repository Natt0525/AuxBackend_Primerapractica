import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Pelicula } from './entities/pelicula.entity.js';
import { Genero } from '../generos/entities/genero.entity.js';
import { CreatePeliculaDto } from './dto/create-pelicula.dto.js';
import { UpdatePeliculaDto } from './dto/update-pelicula.dto.js';

@Injectable()
export class PeliculasService {
  constructor(
    @InjectRepository(Pelicula)
    private readonly peliculasRepository: Repository<Pelicula>,
    @InjectRepository(Genero)
    private readonly generosRepository: Repository<Genero>,
  ) {}

  private async obtenerGeneros(ids: number[]) {
    if (ids.length === 0) return [];
    const generos = await this.generosRepository.findBy({ idGenero: In(ids) });
    const encontrados = new Set(generos.map((genero) => genero.idGenero));
    const faltantes = ids.filter((id) => !encontrados.has(id));
    if (faltantes.length > 0) {
      throw new NotFoundException(
        `Los géneros con id ${faltantes.join(', ')} no existen`,
      );
    }
    return generos;
  }

  async create(dto: CreatePeliculaDto) {
    const { idGeneros = [], ...datos } = dto;
    const pelicula = this.peliculasRepository.create({
      ...datos,
      generos: await this.obtenerGeneros(idGeneros),
    });
    return this.peliculasRepository.save(pelicula);
  }

  findAll() {
    return this.peliculasRepository.find({
      relations: { generos: true },
      order: { titulo: 'ASC' },
    });
  }

  async findOne(id: number) {
    const pelicula = await this.peliculasRepository.findOne({
      where: { idPelicula: id },
      relations: { generos: true, funciones: true },
    });
    if (!pelicula)
      throw new NotFoundException(`La película con id ${id} no existe`);
    return pelicula;
  }

  async update(id: number, dto: UpdatePeliculaDto) {
    const pelicula = await this.findOne(id);
    const { idGeneros, ...datos } = dto;
    Object.assign(pelicula, datos);
    if (idGeneros !== undefined) {
      pelicula.generos = await this.obtenerGeneros(idGeneros);
    }
    return this.peliculasRepository.save(pelicula);
  }

  async asignarGeneros(id: number, ids: number[]) {
    const pelicula = await this.findOne(id);
    const nuevos = await this.obtenerGeneros(ids);
    const actuales = new Map(
      pelicula.generos.map((genero) => [genero.idGenero, genero]),
    );
    nuevos.forEach((genero) => actuales.set(genero.idGenero, genero));
    pelicula.generos = [...actuales.values()];
    return this.peliculasRepository.save(pelicula);
  }

  async quitarGenero(id: number, idGenero: number) {
    const pelicula = await this.findOne(id);
    await this.obtenerGeneros([idGenero]);
    const asignado = pelicula.generos.some(
      (genero) => genero.idGenero === idGenero,
    );
    if (!asignado) {
      throw new NotFoundException(
        `La película con id ${id} no tiene asignado el género ${idGenero}`,
      );
    }
    pelicula.generos = pelicula.generos.filter(
      (genero) => genero.idGenero !== idGenero,
    );
    return this.peliculasRepository.save(pelicula);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.peliculasRepository.softDelete(id);
    return { mensaje: `Película con id ${id} eliminada correctamente` };
  }
}
