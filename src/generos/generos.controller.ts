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
import { GenerosService } from './generos.service.js';
import { CreateGeneroDto } from './dto/create-genero.dto.js';
import { UpdateGeneroDto } from './dto/update-genero.dto.js';
import { MutacionProtegida } from '../common/decorators/mutacion-protegida.decorator.js';

@ApiTags('Géneros')
@Controller('generos')
export class GenerosController {
  constructor(private readonly service: GenerosService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todos los géneros activos' })
  @ApiResponse({ status: 200, description: 'Lista de géneros.' })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un género con sus películas' })
  @ApiResponse({ status: 200, description: 'Género encontrado.' })
  @ApiResponse({ status: 404, description: 'El género no existe.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()
  @MutacionProtegida()
  @ApiOperation({ summary: 'Crear un género' })
  @ApiResponse({ status: 201, description: 'Género creado.' })
  @ApiResponse({ status: 400, description: 'Datos inválidos.' })
  create(@Body() dto: CreateGeneroDto) {
    return this.service.create(dto);
  }

  @Patch(':id')
  @MutacionProtegida()
  @ApiOperation({ summary: 'Actualizar un género' })
  @ApiResponse({ status: 200, description: 'Género actualizado.' })
  @ApiResponse({ status: 400, description: 'Datos inválidos.' })
  @ApiResponse({ status: 404, description: 'El género no existe.' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateGeneroDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @MutacionProtegida()
  @ApiOperation({ summary: 'Eliminar un género de forma lógica' })
  @ApiResponse({ status: 200, description: 'Género eliminado.' })
  @ApiResponse({ status: 404, description: 'El género no existe.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
