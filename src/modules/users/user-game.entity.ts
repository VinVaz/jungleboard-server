import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  Column,
  Unique,
} from 'typeorm';
import { User } from './user.entity';
import { Game } from '../games/game.entity';

@Entity()
@Unique(['user', 'game'])
export class UserGame {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @ManyToOne(() => User, (u) => u.userGames, { onDelete: 'CASCADE' })
  user: User;

  @ManyToOne(() => Game, { eager: true, onDelete: 'CASCADE' })
  game: Game;

  @Column({ default: true })
  enabled: boolean;

  @Column({ type: 'json', nullable: true })
  config?: any;
}
