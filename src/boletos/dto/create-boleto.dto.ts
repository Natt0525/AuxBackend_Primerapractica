import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNumber, IsOptional, Min } from 'class-validator';

export class CreateBoletoDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  idFuncion: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  idCliente: number;

  @ApiProperty({ example: 24, minimum: 1 })
  @IsInt()
  @Min(1)
  numeroAsiento: number;

  @ApiPropertyOptional({ example: 35.5, minimum: 0 })
  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  precioPagado?: number;
}
