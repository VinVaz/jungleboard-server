import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Provider } from './provider.entity';
import { CreateProviderDto } from './dto/create-provider.dto';
import { UpdateProviderDto } from './dto/update-provider.dto';

@Injectable()
export class ProvidersService {
  constructor(
    @InjectRepository(Provider)
    private repo: Repository<Provider>,
  ) {}

  create(dto: CreateProviderDto) {
    const ent = this.repo.create(dto as any);
    return this.repo.save(ent);
  }

  findAll() {
    return this.repo.find({ relations: ['games'] });
  }

  findOne(id: number) {
    return this.repo.findOne({ where: { id }, relations: ['games'] });
  }

  async update(id: number, dto: UpdateProviderDto) {
    const p = await this.repo.preload({ id, ...dto } as any);
    if (!p) throw new NotFoundException('Provider not found');
    return this.repo.save(p);
  }

  async remove(id: number) {
    const p = await this.findOne(id);
    if (!p) throw new NotFoundException();
    return this.repo.remove(p);
  }
}
