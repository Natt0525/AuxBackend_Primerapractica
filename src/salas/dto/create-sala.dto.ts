import { ApiProperty } from '@nestjs/swagger';
import { IsIn, IsInt, IsString, MaxLength, Min } from 'class-validator';

export class CreateSalaDto {
  @ApiProperty({ example: 'Sala Central' })
  @IsString()
  @MaxLength(100)
  nombre: string;

  @ApiProperty({ example: 80, minimum: 1 })
  @IsInt()
  @Min(1)
  capacidad: number;

  @ApiProperty({ example: '2D', enum: ['2D', '3D', 'IMAX'] })
  @IsString()
  @IsIn(['2D', '3D', 'IMAX'])
  tipo: string;
}
