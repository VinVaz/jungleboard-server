import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { UserProvider } from './user-provider.entity';
import { UserGame } from './user-game.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ default: 'user' }) // or 'admin'
  role: string;

  @OneToMany(() => UserProvider, (up) => up.user, { cascade: true })
  userProviders: UserProvider[];

  @OneToMany(() => UserGame, (ug) => ug.user, { cascade: true })
  userGames: UserGame[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
