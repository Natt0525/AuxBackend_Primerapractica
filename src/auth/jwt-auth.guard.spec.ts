import { UnauthorizedException, type ExecutionContext } from '@nestjs/common';
import type { ConfigService } from '@nestjs/config';
import type { JwtService } from '@nestjs/jwt';
import type { Reflector } from '@nestjs/core';
import { JwtAuthGuard } from './jwt-auth.guard.js';

function context(method: string, authorization?: string): ExecutionContext {
  const request = { method, headers: { authorization } };
  return {
    getHandler: () => function handler() {},
    getClass: () => class Controller {},
    switchToHttp: () => ({ getRequest: () => request }),
  } as unknown as ExecutionContext;
}

describe('JwtAuthGuard', () => {
  const reflector = {
    getAllAndOverride: vi.fn(() => false),
  } as unknown as Reflector;
  const config = {
    getOrThrow: vi.fn(() => 'test-secret'),
  } as unknown as ConfigService;

  it('permite los GET sin token', async () => {
    const jwt = { verifyAsync: vi.fn() } as unknown as JwtService;
    const guard = new JwtAuthGuard(jwt, config, reflector);

    await expect(guard.canActivate(context('GET'))).resolves.toBe(true);
  });

  it('rechaza una mutación sin token con 401', async () => {
    const jwt = { verifyAsync: vi.fn() } as unknown as JwtService;
    const guard = new JwtAuthGuard(jwt, config, reflector);

    await expect(guard.canActivate(context('POST'))).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
  });

  it('permite una mutación con un token válido', async () => {
    const jwt = {
      verifyAsync: vi.fn().mockResolvedValue({ sub: 1, username: 'admin' }),
    } as unknown as JwtService;
    const guard = new JwtAuthGuard(jwt, config, reflector);

    await expect(
      guard.canActivate(context('PATCH', 'Bearer token-valido')),
    ).resolves.toBe(true);
  });
});
