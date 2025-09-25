import { JwtService } from '@nestjs/jwt';
import { Reflector } from '@nestjs/core';
import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

import { Observable } from 'rxjs';

/**
 * Authentication guard
 * Validates if the request has a valid authentication token
 */
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  constructor(
    private reflector: Reflector,
    private jwtService: JwtService,
  ) {
    super();
  }
  /**
   * Determines if the current request is authorized
   * @param context The execution context
   * @returns Boolean indicating if the request can proceed
   */
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    const excludedPaths = ['/auth'];

    const currentPath = request.route?.path || request.url;
    const isExcluded = excludedPaths.some(
      path => currentPath === path || currentPath.includes(path),
    );

    if (isExcluded) {
      return true;
    }
    const token = this.extractTokenFromHeader(request);

    if (!token) {
      throw new UnauthorizedException('No authorization token provided');
    }

    try {
      const payload = await this.jwtService.verifyAsync(token, {
        secret: process.env.JWT_SECRET,
      });

      // if you want more userDetails connect with the USER repo and send along with request
      request.user = {
        phoneNumber: payload.phoneNumber,
        ...payload,
      };

      return true;
    } catch (error) {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }

  /**
   * Extracts the token from the Authorization header
   * @param request The HTTP request object
   * @returns The JWT token or null if not found
   */
  private extractTokenFromHeader(request: any): string | null {
    const authHeader = request.headers.authorization;
    if (!authHeader) {
      return null;
    }

    const [type, token] = authHeader.split(' ') ?? [];
    return type === 'Bearer' ? token : null;
  }
}
