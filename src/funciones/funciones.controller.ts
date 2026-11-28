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
import { FuncionesService } from './funciones.service.js';
import { CreateFuncionDto } from './dto/create-funcion.dto.js';
import { UpdateFuncionDto } from './dto/update-funcion.dto.js';
import { MutacionProtegida } from '../common/decorators/mutacion-protegida.decorator.js';

@ApiTags('Funciones')
@Controller('funciones')
export class FuncionesController {
  constructor(private readonly service: FuncionesService) {}

  @Get()
  @ApiOperation({ summary: 'Listar funciones con sala y película' })
  @ApiResponse({ status: 200, description: 'Lista de funciones.' })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener función, sala, película y boletos' })
  @ApiResponse({ status: 200, description: 'Función encontrada.' })
  @ApiResponse({ status: 404, description: 'La función no existe.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()
  @MutacionProtegida()
  @ApiOperation({ summary: 'Programar una función' })
  @ApiResponse({ status: 201, description: 'Función creada.' })
  @ApiResponse({ status: 400, description: 'Datos inválidos.' })
  @ApiResponse({ status: 404, description: 'Sala o película inexistente.' })
  create(@Body() dto: CreateFuncionDto) {
    return this.service.create(dto);
  }

  @Patch(':id')
  @MutacionProtegida()
  @ApiOperation({ summary: 'Actualizar una función' })
  @ApiResponse({ status: 200, description: 'Función actualizada.' })
  @ApiResponse({ status: 400, description: 'Datos inválidos.' })
  @ApiResponse({ status: 404, description: 'Recurso relacionado inexistente.' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateFuncionDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @MutacionProtegida()
  @ApiOperation({ summary: 'Eliminar una función de forma lógica' })
  @ApiResponse({ status: 200, description: 'Función eliminada.' })
  @ApiResponse({ status: 404, description: 'La función no existe.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
