import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { compare, hash } from 'bcrypt';
import { Repository } from 'typeorm';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';
import { Usuario } from './entities/usuario.entity.js';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarios: Repository<Usuario>,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const username = dto.username.trim();
    const email = dto.email.trim().toLowerCase();
    const existente = await this.usuarios.findOne({
      where: [{ username }, { email }],
      withDeleted: true,
    });

    if (existente) {
      throw new ConflictException('El username o email ya está registrado.');
    }

    const usuario = this.usuarios.create({
      username,
      email,
      password: await hash(dto.password, 12),
    });
    const guardado = await this.usuarios.save(usuario);

    return {
      idUsuario: guardado.idUsuario,
      username: guardado.username,
      email: guardado.email,
      creadoEn: guardado.creadoEn,
      actualizadoEn: guardado.actualizadoEn,
      eliminadoEn: guardado.eliminadoEn,
    };
  }

  async login(dto: LoginDto) {
    const usuario = await this.usuarios
      .createQueryBuilder('usuario')
      .addSelect('usuario.password')
      .where('usuario.username = :username', {
        username: dto.username.trim(),
      })
      .getOne();

    if (!usuario || !(await compare(dto.password, usuario.password))) {
      throw new UnauthorizedException('Usuario o contraseña incorrectos.');
    }

    return {
      access_token: await this.jwtService.signAsync({
        sub: usuario.idUsuario,
        username: usuario.username,
      }),
    };
  }
}
