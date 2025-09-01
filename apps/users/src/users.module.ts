import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { PrismaModule } from 'libs/prisma/src/prisma.module';
import { JwtModule } from '@nestjs/jwt'
import { JwtStrategy } from 'libs/jwt/jwt-auth/jwt.strategy';


@Module({
  imports : [
    PrismaModule,
    JwtModule.register({
      secret : 'abc',
      signOptions : { expiresIn : '1h' }
    })
  ],
  controllers: [UsersController],
  providers: [UsersService, JwtStrategy],
})
export class UsersModule {}
