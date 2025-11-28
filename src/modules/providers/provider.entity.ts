import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Game } from '../games/game.entity';

@Entity()
export class Provider {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ unique: true })
  name: string;

  @Column({ nullable: true })
  slug?: string;

  @Column({ nullable: true })
  logoUrl?: string;

  @Column({ default: true })
  enabled: boolean;

  @Column({ nullable: true })
  apiHealth?: string; // ok / warning / down

  @Column({ nullable: true })
  lastSync?: Date;

  @OneToMany(() => Game, (g) => g.provider, { cascade: true })
  games: Game[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
