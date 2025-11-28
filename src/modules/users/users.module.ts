import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity';
import { UserProvider } from './user-provider.entity';
import { UserGame } from './user-game.entity';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { Provider } from '../providers/provider.entity';
import { Game } from '../games/game.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([User, UserProvider, UserGame, Provider, Game]),
  ],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService], // <-- VERY IMPORTANT for AuthModule
})
export class UsersModule {}
