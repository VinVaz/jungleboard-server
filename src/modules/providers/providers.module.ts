import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Provider } from './provider.entity';
import { ProvidersService } from './providers.service';
import { ProvidersController } from './providers.controller';
import { Game } from '../games/game.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Provider, Game])],
  providers: [ProvidersService],
  controllers: [ProvidersController],
  exports: [ProvidersService],
})
export class ProvidersModule {}
