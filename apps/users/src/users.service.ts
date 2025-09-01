import { Injectable } from '@nestjs/common';
import { PrismaService } from 'libs/prisma/src/prisma.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { CreateUserDto } from '../dto/create-user.dto';
import { LoginUserDto } from '../dto/login-user.dto';


@Injectable()
export class UsersService {

  constructor(private prisma : PrismaService, private jwt : JwtService) {}


  async register(createUserDto : CreateUserDto) {

    let { name, email, password } = createUserDto;
    password = await bcrypt.hash(password, 10);

    const newUser = await this.prisma.user.create({
      data : {
        name,
        email,
        passsword : password
      }
    });

    return 'New user added successfully'
  }


  async getAllUser() {
    const users = await this.prisma.user.findMany();
    return users;
  }


  async login(loginUserDto : LoginUserDto) {
    const { email, password } = loginUserDto;
      
    const user = await this.prisma.user.findFirst({ where : { email }});
    if(!user)
      throw new Error('user not found');
    const isMatch = await bcrypt.compare(password, user.passsword);
    if(!isMatch)
      throw new Error('password incorrect');

    const token = this.jwt.sign({ name : user.name, email : user.email, id : user.id});
    return { msg : 'logged in successfully', token}
  }

}
