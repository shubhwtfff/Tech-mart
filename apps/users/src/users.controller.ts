import { Controller, Get } from '@nestjs/common';
import { UsersService } from './users.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { CreateUserDto } from '../dto/create-user.dto';
import { LoginUserDto } from '../dto/login-user.dto';
// @Controller()
// export class UsersController {
//   constructor(private readonly usersService: UsersService) {}

//   @Get()
//   getHello(): string {
//     return this.usersService.getHello();
//   }
// }


@Controller()
export class UsersController {

  constructor(private usersService : UsersService) {}

  @MessagePattern({ cmd: 'get_users' })
  getUsers() {
    return this.usersService.getAllUser();
  }

  @MessagePattern({cmd : 'register'})
  register(@Payload() createUserDto : CreateUserDto) {
    return this.usersService.register(createUserDto);
  }

  @MessagePattern({ cmd : 'login'})
  login(@Payload() loginUserDto : LoginUserDto) {
    return this.usersService.login(loginUserDto);
  }
}

