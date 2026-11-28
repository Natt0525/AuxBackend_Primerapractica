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
import { BoletosService } from './boletos.service.js';
import { CreateBoletoDto } from './dto/create-boleto.dto.js';
import { UpdateBoletoDto } from './dto/update-boleto.dto.js';
import { MutacionProtegida } from '../common/decorators/mutacion-protegida.decorator.js';

@ApiTags('Boletos')
@Controller('boletos')
export class BoletosController {
  constructor(private readonly service: BoletosService) {}

  @Get()
  @ApiOperation({ summary: 'Listar boletos con función y cliente' })
  @ApiResponse({ status: 200, description: 'Lista de boletos.' })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un boleto con función y cliente' })
  @ApiResponse({ status: 200, description: 'Boleto encontrado.' })
  @ApiResponse({ status: 404, description: 'El boleto no existe.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()
  @MutacionProtegida()
  @ApiOperation({ summary: 'Vender un boleto' })
  @ApiResponse({ status: 201, description: 'Boleto vendido.' })
  @ApiResponse({ status: 400, description: 'Asiento inválido u ocupado.' })
  @ApiResponse({ status: 404, description: 'Función o cliente inexistente.' })
  create(@Body() dto: CreateBoletoDto) {
    return this.service.create(dto);
  }

  @Patch(':id')
  @MutacionProtegida()
  @ApiOperation({ summary: 'Actualizar asiento o precio pagado' })
  @ApiResponse({ status: 200, description: 'Boleto actualizado.' })
  @ApiResponse({ status: 400, description: 'Asiento inválido u ocupado.' })
  @ApiResponse({ status: 404, description: 'Boleto o función inexistente.' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateBoletoDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @MutacionProtegida()
  @ApiOperation({ summary: 'Anular un boleto mediante borrado lógico' })
  @ApiResponse({ status: 200, description: 'Boleto anulado.' })
  @ApiResponse({ status: 404, description: 'El boleto no existe.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
