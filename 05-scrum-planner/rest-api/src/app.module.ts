import { Module } from '@nestjs/common';
import { DatabaseService } from './database.service';
import { TasksController, UsersController } from './tasks.controller';

@Module({
  controllers: [TasksController, UsersController],
  providers: [DatabaseService],
})
export class AppModule {}
