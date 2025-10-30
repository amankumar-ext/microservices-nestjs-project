import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { UserService } from './user-service.service';

@Controller('users')
export class UserServiceController {
  constructor(private readonly userService: UserService) {}

  @Get(':id')
  getUser(@Param('id', ParseIntPipe) id: number) {
    return this.userService.getUser(id);
  }

  @Get()
  getUsers() {
    console.log('api gateway');
    return this.userService.getUsers();
  }
}
