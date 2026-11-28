import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { PeliculasService } from './peliculas.service.js';
import { CreatePeliculaDto } from './dto/create-pelicula.dto.js';
import { UpdatePeliculaDto } from './dto/update-pelicula.dto.js';
import { AsignarGenerosDto } from './dto/asignar-generos.dto.js';
import { MutacionProtegida } from '../common/decorators/mutacion-protegida.decorator.js';

@ApiTags('Películas')
@Controller('peliculas')
export class PeliculasController {
  constructor(private readonly service: PeliculasService) {}

  @Get()
  @ApiOperation({ summary: 'Listar películas con sus géneros' })
  @ApiResponse({ status: 200, description: 'Lista de películas.' })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una película, géneros y funciones' })
  @ApiResponse({ status: 200, description: 'Película encontrada.' })
  @ApiResponse({ status: 404, description: 'La película no existe.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()
  @MutacionProtegida()
  @ApiOperation({ summary: 'Crear una película y asignar géneros opcionales' })
  @ApiResponse({ status: 201, description: 'Película creada.' })
  @ApiResponse({ status: 400, description: 'Datos inválidos.' })
  @ApiResponse({ status: 404, description: 'Algún género no existe.' })
  create(@Body() dto: CreatePeliculaDto) {
    return this.service.create(dto);
  }

  @Patch(':id')
  @MutacionProtegida()
  @ApiOperation({ summary: 'Actualizar una película' })
  @ApiResponse({ status: 200, description: 'Película actualizada.' })
  @ApiResponse({ status: 400, description: 'Datos inválidos.' })
  @ApiResponse({ status: 404, description: 'Película o género inexistente.' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePeliculaDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @MutacionProtegida()
  @ApiOperation({ summary: 'Eliminar una película de forma lógica' })
  @ApiResponse({ status: 200, description: 'Película eliminada.' })
  @ApiResponse({ status: 404, description: 'La película no existe.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }

  @Post(':id/generos')
  @MutacionProtegida()
  @ApiOperation({ summary: 'Asignar uno o más géneros a una película' })
  @ApiResponse({ status: 201, description: 'Géneros asignados.' })
  @ApiResponse({ status: 400, description: 'Datos inválidos.' })
  @ApiResponse({ status: 404, description: 'Película o género inexistente.' })
  asignarGeneros(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: AsignarGenerosDto,
  ) {
    return this.service.asignarGeneros(id, dto.idGeneros);
  }

  @Delete(':id/generos/:idGenero')
  @MutacionProtegida()
  @ApiOperation({ summary: 'Quitar un género de una película' })
  @ApiResponse({ status: 200, description: 'Género retirado.' })
  @ApiResponse({ status: 404, description: 'Relación o recurso inexistente.' })
  quitarGenero(
    @Param('id', ParseIntPipe) id: number,
    @Param('idGenero', ParseIntPipe) idGenero: number,
  ) {
    return this.service.quitarGenero(id, idGenero);
  }
}
