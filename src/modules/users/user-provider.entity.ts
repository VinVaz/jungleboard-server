import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  Column,
  Unique,
} from 'typeorm';
import { User } from './user.entity';
import { Provider } from '../providers/provider.entity';

@Entity()
@Unique(['user', 'provider'])
export class UserProvider {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @ManyToOne(() => User, (u) => u.userProviders, { onDelete: 'CASCADE' })
  user: User;

  @ManyToOne(() => Provider, { eager: true, onDelete: 'CASCADE' })
  provider: Provider;

  @Column({ default: true })
  enabled: boolean;

  @Column({ type: 'json', nullable: true })
  config?: any;
}
