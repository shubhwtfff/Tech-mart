import { CreateUserDto } from './create-user.dto';

export class LoginUserDto implements Pick<CreateUserDto, 'email' | 'password'> {
  email: string;
  password: string;
}
