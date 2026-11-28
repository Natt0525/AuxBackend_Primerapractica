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
import { SalasService } from './salas.service.js';
import { CreateSalaDto } from './dto/create-sala.dto.js';
import { UpdateSalaDto } from './dto/update-sala.dto.js';
import { MutacionProtegida } from '../common/decorators/mutacion-protegida.decorator.js';

@ApiTags('Salas')
@Controller('salas')
export class SalasController {
  constructor(private readonly service: SalasService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todas las salas activas' })
  @ApiResponse({ status: 200, description: 'Lista de salas.' })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una sala con sus funciones' })
  @ApiResponse({ status: 200, description: 'Sala encontrada.' })
  @ApiResponse({ status: 404, description: 'La sala no existe.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()
  @MutacionProtegida()
  @ApiOperation({ summary: 'Crear una sala' })
  @ApiResponse({ status: 201, description: 'Sala creada.' })
  @ApiResponse({ status: 400, description: 'Datos inválidos.' })
  create(@Body() dto: CreateSalaDto) {
    return this.service.create(dto);
  }

  @Patch(':id')
  @MutacionProtegida()
  @ApiOperation({ summary: 'Actualizar una sala' })
  @ApiResponse({ status: 200, description: 'Sala actualizada.' })
  @ApiResponse({ status: 400, description: 'Datos inválidos.' })
  @ApiResponse({ status: 404, description: 'La sala no existe.' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateSalaDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @MutacionProtegida()
  @ApiOperation({ summary: 'Eliminar una sala de forma lógica' })
  @ApiResponse({ status: 200, description: 'Sala eliminada.' })
  @ApiResponse({ status: 404, description: 'La sala no existe.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
