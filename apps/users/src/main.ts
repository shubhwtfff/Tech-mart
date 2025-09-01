// import { NestFactory } from '@nestjs/core';
// import { UsersModule } from './users.module';

// async function bootstrap() {
//   const app = await NestFactory.create(UsersModule);
//   await app.listen(process.env.port ?? 3000);
// }
// bootstrap();


import { NestFactory } from '@nestjs/core';
import { UsersModule } from './users.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    UsersModule,
    {
      transport: Transport.TCP,
      options: {
        host: '127.0.0.1',
        port: 4001,   // 👈 Users service listens on this TCP port
      },
    },
  );
  await app.listen();
}
bootstrap();
