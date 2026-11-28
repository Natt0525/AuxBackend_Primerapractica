import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import {
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { Public } from '../common/decorators/public.decorator.js';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';

@ApiTags('Autenticación')
@Public()
@Controller('auth')
export class AuthController {
  constructor(private readonly service: AuthService) {}

  @Post('register')
  @ApiOperation({ summary: 'Registrar un usuario del personal del cine' })
  @ApiCreatedResponse({
    description: 'Usuario registrado sin exponer su contraseña.',
  })
  @ApiConflictResponse({
    description: 'El username o email ya está registrado.',
  })
  register(@Body() dto: RegisterDto) {
    return this.service.register(dto);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Iniciar sesión y obtener un access_token JWT' })
  @ApiOkResponse({
    description: 'Inicio de sesión correcto; devuelve access_token.',
  })
  @ApiUnauthorizedResponse({ description: 'Usuario o contraseña incorrectos.' })
  login(@Body() dto: LoginDto) {
    return this.service.login(dto);
  }
}
