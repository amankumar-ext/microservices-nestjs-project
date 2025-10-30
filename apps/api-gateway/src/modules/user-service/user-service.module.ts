import { Module } from '@nestjs/common';
import { UserService } from './user-service.service';
import { UserServiceController } from './user-service.controller';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [HttpModule],
  controllers: [UserServiceController],
  providers: [UserService],
  exports: [UserService],
})
export class UserServiceModule {}
