import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

@Injectable()
export class AuthGuard implements CanActivate {
  // Satpam butuh mesin JWT untuk mengecek keaslian tiket
  constructor(private jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const request = context.switchToHttp().getRequest();

    // 1. Satpam meminta tiket dari saku kurir (Header Authorization)
    const token = this.extractTokenFromHeader(request);

    // 2. Kalau kurir tidak bawa tiket, langsung usir!
    if (!token) {
      throw new UnauthorizedException({
        status: false,
        message: 'Akses ditolak! Anda belum login (Tiket tidak ditemukan).',
        data: null,
      });
    }

    try {
      // 3. Satpam mengecek keaslian stempel dan masa berlaku tiket
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      const payload = await this.jwtService.verifyAsync(token, {
        secret: process.env.JWT_SECRET, // Cocokkan dengan tinta rahasia di .env
      });

      // 4. TIKET SAH! Satpam menempelkan data nasabah ke dada kurir (request.user)
      // Ini sangat penting agar fitur CRUD Note nanti tahu catatan ini milik siapa.
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment,@typescript-eslint/no-unsafe-member-access
      request['user'] = payload;
    } catch {
      // Jika stempel palsu atau tiket expired
      throw new UnauthorizedException({
        status: false,
        message:
          'Sesi anda telah habis atau tiket tidak valid. Silakan login ulang.',
        data: null,
      });
    }

    // Buka pintu!
    return true;
  }

  // Fungsi bantuan untuk mengambil tiket dari kantong "Bearer Token"
  private extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}
