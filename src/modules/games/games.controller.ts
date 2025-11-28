import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Patch,
  Delete,
  UseGuards,
  Req,
} from '@nestjs/common';
import { GamesService } from './games.service';
import { UsersService } from '../users/users.service';
import { CreateGameDto } from './dto/create-game.dto';
import { UpdateGameDto } from './dto/update-game.dto';
import { AuthGuard } from '@nestjs/passport';

@UseGuards(AuthGuard('jwt'))
@Controller('games')
export class GamesController {
  constructor(
    private games: GamesService,
    private users: UsersService,
  ) {}

  /** --------------------------------------------------
   *  ADMIN: Create game in global catalog
   -------------------------------------------------- **/
  @Post()
  create(@Body() dto: CreateGameDto) {
    return this.games.create(dto);
  }

  /** --------------------------------------------------
   *  ADMIN: List all games
   -------------------------------------------------- **/
  @Get()
  findAll() {
    return this.games.findAll();
  }

  /** --------------------------------------------------
   *  ADMIN: Fetch one game
   -------------------------------------------------- **/
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.games.findOne(+id);
  }

  /** --------------------------------------------------
   *  ADMIN: Update game
   -------------------------------------------------- **/
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateGameDto) {
    return this.games.update(+id, dto);
  }

  /** --------------------------------------------------
   *  ADMIN: Remove game
   -------------------------------------------------- **/
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.games.remove(+id);
  }

  /** --------------------------------------------------
   *  CLIENT: Enable game override
   -------------------------------------------------- **/
  @Patch(':id/enable')
  enableForUser(@Req() req, @Param('id') gameId: string) {
    return this.users.setGameEnabledForUser(req.user.userId, +gameId, true);
  }

  /** --------------------------------------------------
   *  CLIENT: Disable game override
   -------------------------------------------------- **/
  @Patch(':id/disable')
  disableForUser(@Req() req, @Param('id') gameId: string) {
    return this.users.setGameEnabledForUser(req.user.userId, +gameId, false);
  }

  /** --------------------------------------------------
   *  CLIENT: Get effective game list
   -------------------------------------------------- **/
  @Get('effective/list')
  getEffective(@Req() req) {
    return this.users.effectiveGamesForUser(req.user.userId);
  }
}
