import { Body, Controller, Get, Param, Post } from '@nestjs/common';

@Controller('users')
export class UsersController {
  private users = [
    {
      id: 1,
      name: 'Rahul',
    },
    {
      id: 2,
      name: 'Hari',
    },
    {
      id: 3,
      name: 'Punit',
    },
    {
      id: 4,
      name: 'Pankaj',
    },
    {
      id: 5,
      name: 'Aman',
    },
  ];

  @Post()
  createUser(@Body() user: any) {
    this.users.push(user);
    console.log('Users: ', JSON.stringify(this.users, null, 2));
  }

  @Get(':id')
  getUser(@Param('id') id: string) {
    const userId = Number(id);
    console.log('id: ', userId);
    return { id: id, name: 'rahul' };
  }

  @Get()
  getUsers() {
    console.log('user-service');
    return this.users;
  }
}
