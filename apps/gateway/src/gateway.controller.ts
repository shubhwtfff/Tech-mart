import { Body, Controller, Get, Inject, Post, UseGuards } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { Observable } from 'rxjs';
import { CreateUserDto } from 'apps/users/dto/create-user.dto';
import { LoginUserDto } from 'apps/users/dto/login-user.dto';
import { AddProductDto } from 'apps/products/dto/add-product.dto';
import { JwtAuthGuard } from 'libs/jwt/jwt-auth/jwt-auth.guard';

@Controller()
export class GatewayController {
  constructor(
    @Inject('USERS_SERVICE') private readonly usersClient: ClientProxy,
    @Inject('PRODUCT_SERVICE') private readonly productClient : ClientProxy
  ) {}

  @Get('users')
  getHello(): Observable<any> {
    return this.usersClient.send({ cmd: 'get_users' }, {})
  }

  @Post('register')
  register(@Body() createUserDto : CreateUserDto) : Observable<any> {
    return this.usersClient.send({ cmd : 'register'}, createUserDto);
  }

  @Post('login')
  login(@Body() loginUserDto : LoginUserDto) {
    return this.usersClient.send({cmd : 'login'}, loginUserDto)
  }

  // @Get('allProducts')

  @UseGuards(JwtAuthGuard)
  @Post('add-product')
  add(@Body() addProductDto : AddProductDto) {
    return this.productClient.send({ cmd : 'blahblahblah'}, {});
  }


}
