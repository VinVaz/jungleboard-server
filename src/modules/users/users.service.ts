import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { UserProvider } from './user-provider.entity';
import { UserGame } from './user-game.entity';
import { Game } from '../games/game.entity';
import { Provider } from '../providers/provider.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private usersRepo: Repository<User>,
    @InjectRepository(UserProvider)
    private userProviderRepo: Repository<UserProvider>,
    @InjectRepository(UserGame) private userGameRepo: Repository<UserGame>,
    @InjectRepository(Game) private gameRepo: Repository<Game>,
    @InjectRepository(Provider) private providerRepo: Repository<Provider>,
  ) {}

  async findByEmail(email: string) {
    return this.usersRepo.findOne({
      where: { email },
    });
  }

  async effectiveGamesForUser(userId: number) {
    const user = await this.usersRepo.findOne({
      where: { id: userId },
      relations: ['userProviders', 'userGames'],
    });
    if (!user) throw new NotFoundException('User not found');

    // Map of game overrides
    const userGameMap = new Map<number, UserGame>();
    (user.userGames || []).forEach((ug) => userGameMap.set(ug.game.id, ug));

    // Map of provider states
    const enabledProviderIds = new Set<number>();
    const disabledProviderIds = new Set<number>();
    (user.userProviders || []).forEach((up) => {
      if (up.enabled) enabledProviderIds.add(up.provider.id);
      else disabledProviderIds.add(up.provider.id);
    });

    // Load all games with providers
    const allGames = await this.gameRepo.find({ relations: ['provider'] });

    const effective = allGames.filter((g) => {
      // 1) per-game override wins
      const override = userGameMap.get(g.id);
      if (override) return override.enabled;

      // 2) provider-level explicit choice
      if (enabledProviderIds.size > 0 || disabledProviderIds.size > 0) {
        if (disabledProviderIds.has(g.provider.id)) return false;
        if (enabledProviderIds.size > 0)
          return enabledProviderIds.has(g.provider.id);
      }

      // 3) fallback to global flags
      return g.enabled && g.provider.enabled;
    });

    return effective;
  }

  async setProviderEnabledForUser(
    userId: number,
    providerId: number,
    enabled = true,
  ) {
    const user = await this.usersRepo.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');
    const provider = await this.providerRepo.findOne({
      where: { id: providerId },
    });
    if (!provider) throw new NotFoundException('Provider not found');

    let up = await this.userProviderRepo.findOne({
      where: { user: { id: userId }, provider: { id: providerId } },
      relations: ['user', 'provider'],
    });

    if (!up) {
      up = this.userProviderRepo.create({ user, provider, enabled });
      return this.userProviderRepo.save(up);
    }
    up.enabled = enabled;
    return this.userProviderRepo.save(up);
  }

  async setGameEnabledForUser(userId: number, gameId: number, enabled = true) {
    const user = await this.usersRepo.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');
    const game = await this.gameRepo.findOne({
      where: { id: gameId },
      relations: ['provider'],
    });
    if (!game) throw new NotFoundException('Game not found');

    let ug = await this.userGameRepo.findOne({
      where: { user: { id: userId }, game: { id: gameId } },
      relations: ['user', 'game'],
    });

    if (!ug) {
      ug = this.userGameRepo.create({ user, game, enabled });
      return this.userGameRepo.save(ug);
    }
    ug.enabled = enabled;
    return this.userGameRepo.save(ug);
  }
}
