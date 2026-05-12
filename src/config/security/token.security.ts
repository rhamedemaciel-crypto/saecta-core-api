import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export default class Token {
  constructor(private readonly jwtService: JwtService) {}

  async generateToken(code: string): Promise<string> {
    return await this.jwtService.signAsync({ code });
  }

  verifyToken(token: string): boolean {
    try {
      this.jwtService.verify(token);
      return true;
    } catch {
      return false;
    }
  }
}
