import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';
import Token from './token.security';

@Injectable()
export default class AccessRoute implements CanActivate {
  constructor(private readonly token: Token) {}

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const req = context.switchToHttp().getRequest();
    return this.token.verifyToken(this.extractToken(req));
  }

  private extractToken(req: any): string {
    return String(
      req.headers.authorization !== null &&
        req.headers.authorization !== undefined
        ? req.headers.authorization.split(' ')[1]
        : '',
    );
  }
}
