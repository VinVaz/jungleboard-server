import { Controller, Get, Param, Patch, Body } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private svc: UsersService) {}

  @Get(':id/effective-games')
  effectiveGames(@Param('id') id: string) {
    return this.svc.effectiveGamesForUser(+id);
  }

  @Patch(':id/providers/:providerId')
  setProvider(
    @Param('id') id: string,
    @Param('providerId') providerId: string,
    @Body() body: { enabled: boolean },
  ) {
    return this.svc.setProviderEnabledForUser(+id, +providerId, body.enabled);
  }

  @Patch(':id/games/:gameId')
  setGame(
    @Param('id') id: string,
    @Param('gameId') gameId: string,
    @Body() body: { enabled: boolean },
  ) {
    return this.svc.setGameEnabledForUser(+id, +gameId, body.enabled);
  }
}
