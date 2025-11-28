import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Provider } from '../providers/provider.entity';

@Entity()
export class Game {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column()
  externalId: string; // id from provider (optional)

  @Column()
  name: string;

  @Column({ nullable: true })
  category?: string; // Slot, Live, Table, etc.

  @Column({ nullable: true })
  thumbnail?: string;

  @Column({ default: true })
  enabled: boolean; // global enabled at provider level

  @Column({ type: 'json', nullable: true })
  metadata?: any; // RTP, volatility, reels, paytable, etc.

  @ManyToOne(() => Provider, (p) => p.games, { onDelete: 'CASCADE' })
  provider: Provider;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
