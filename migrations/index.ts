import * as migration_20261130_161117_initial from './20261130_161117_initial';

export const migrations = [
  {
    up: migration_20261130_161117_initial.up,
    down: migration_20261130_161117_initial.down,
    name: '20261130_161117_initial'
  },
];
