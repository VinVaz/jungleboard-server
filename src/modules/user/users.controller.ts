import { Body, Controller, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import * as bcrypt from 'bcrypt';

@Controller('users')
export class UsersController {
  constructor(private users: UsersService) {}

  @Post()
  async create(@Body() dto: { email: string; password: string }) {
    const hashed = await bcrypt.hash(dto.password, 10);
    return this.users.create({ email: dto.email, password: hashed });
  }
}
