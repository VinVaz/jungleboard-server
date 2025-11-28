import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Game } from './game.entity';
import { Provider } from '../providers/provider.entity';
import { GamesService } from './games.service';
import { GamesController } from './games.controller';
import { UsersModule } from '../users/users.module'; // ← ADD THIS

@Module({
  imports: [TypeOrmModule.forFeature([Game, Provider]), UsersModule],
  providers: [GamesService],
  controllers: [GamesController],
})
export class GamesModule {}
