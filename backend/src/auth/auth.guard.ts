import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    // A user is authenticated if they were logged in through the session
    // (UserController#login) or through Passport.
    return (
      Boolean(request.session?.user) || request.isAuthenticated?.() === true
    );
  }
}
