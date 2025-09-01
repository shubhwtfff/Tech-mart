// import { Module } from '@nestjs/common';
// import { GatewayController } from './gateway.controller';
// import { GatewayService } from './gateway.service';

// @Module({
//   imports: [],
//   controllers: [GatewayController],
//   providers: [GatewayService],
// })
// export class GatewayModule {}


import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { GatewayController } from './gateway.controller';
import { GatewayService } from './gateway.service';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'USERS_SERVICE',   // 👈 identifier for DI
        transport: Transport.TCP,
        options: {
          host: '127.0.0.1',
          port: 4001,            // 👈 must match users microservice
        },
      },
      {
        name : 'PRODUCT_SERVICE',
        transport : Transport.TCP,
        options : {
          host : '127.0.0.1',
          port : 4002
        }
      }
    ]),
  ],
  controllers: [GatewayController],
  providers: [GatewayService],
})
export class GatewayModule{}
