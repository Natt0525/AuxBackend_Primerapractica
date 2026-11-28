import { ApiProperty } from '@nestjs/swagger';
import { IsString, MaxLength } from 'class-validator';

export class CreateGeneroDto {
  @ApiProperty({ example: 'Ciencia ficción' })
  @IsString()
  @MaxLength(80)
  nombre: string;

  @ApiProperty({ example: 'Historias basadas en ciencia y tecnología.' })
  @IsString()
  descripcion: string;
}
