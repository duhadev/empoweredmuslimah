import * as migration_20261130_161117_initial from './20261130_161117_initial';
import * as migration_20261203_211226_redesign from './20261203_211226_redesign';

export const migrations = [
  {
    up: migration_20261130_161117_initial.up,
    down: migration_20261130_161117_initial.down,
    name: '20261130_161117_initial',
  },
  {
    up: migration_20261203_211226_redesign.up,
    down: migration_20261203_211226_redesign.down,
    name: '20261203_211226_redesign'
  },
];
