import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsInt, IsNumber, Min } from 'class-validator';

export class CreateFuncionDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  idSala: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  idPelicula: number;

  @ApiProperty({ example: '2026-12-01T20:30:00-04:00' })
  @IsDateString()
  fechaHora: string;

  @ApiProperty({ example: 35.5, minimum: 0 })
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  precio: number;
}
