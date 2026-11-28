import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  ArrayUnique,
  IsArray,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreatePeliculaDto {
  @ApiProperty({ example: 'Horizonte de Acero' })
  @IsString()
  @MaxLength(180)
  titulo: string;

  @ApiProperty({ example: 'Una tripulación descubre una señal desconocida.' })
  @IsString()
  sinopsis: string;

  @ApiProperty({ example: 128, minimum: 1 })
  @IsInt()
  @Min(1)
  duracionMin: number;

  @ApiProperty({ example: '+13', enum: ['ATP', '+13', '+18'] })
  @IsString()
  @IsIn(['ATP', '+13', '+18'])
  clasificacion: string;

  @ApiPropertyOptional({ example: [1, 2], type: [Number] })
  @IsOptional()
  @IsArray()
  @ArrayUnique()
  @IsInt({ each: true })
  idGeneros?: number[];
}
