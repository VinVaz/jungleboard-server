import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Game } from './game.entity';
import { Provider } from '../providers/provider.entity';
import { CreateGameDto } from './dto/create-game.dto';
import { UpdateGameDto } from './dto/update-game.dto';

@Injectable()
export class GamesService {
  constructor(
    @InjectRepository(Game) private repo: Repository<Game>,
    @InjectRepository(Provider) private providerRepo: Repository<Provider>,
  ) {}

  async create(dto: CreateGameDto) {
    const provider = await this.providerRepo.findOne({
      where: { id: +dto.providerId },
    });
    if (!provider) throw new NotFoundException('Provider not found');
    const g = this.repo.create({ ...dto, provider } as any);
    return this.repo.save(g);
  }

  findAll() {
    return this.repo.find({ relations: ['provider'] });
  }

  findOne(id: number) {
    return this.repo.findOne({ where: { id }, relations: ['provider'] });
  }

  async update(id: number, dto: UpdateGameDto) {
    const g = await this.repo.findOne({
      where: { id },
      relations: ['provider'],
    });
    if (!g) throw new NotFoundException();
    Object.assign(g, dto);
    if ((dto as any).providerId) {
      const provider = await this.providerRepo.findOne({
        where: { id: +(dto as any).providerId },
      });
      if (!provider) throw new NotFoundException('Provider not found');
      g.provider = provider;
    }
    return this.repo.save(g);
  }

  async remove(id: number) {
    const g = await this.findOne(id);
    if (!g) throw new NotFoundException();
    return this.repo.remove(g);
  }
}
