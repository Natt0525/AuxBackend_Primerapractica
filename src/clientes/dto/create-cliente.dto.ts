import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MaxLength } from 'class-validator';

export class CreateClienteDto {
  @ApiProperty({ example: 'María Elena' })
  @IsString()
  @MaxLength(100)
  nombres: string;

  @ApiProperty({ example: 'Flores' })
  @IsString()
  @MaxLength(80)
  paterno: string;

  @ApiProperty({ example: 'Vargas' })
  @IsString()
  @MaxLength(80)
  materno: string;

  @ApiProperty({ example: 'maria@example.com' })
  @IsEmail()
  @MaxLength(160)
  email: string;
}
