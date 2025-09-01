import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {

  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: 'abc', // use env variable in real app
    });
  }

  async validate(payload: any) {
    // payload comes from the token { sub: userId, email: string, ... }
    return { userId: payload.sub, email: payload.email };
  }
}
