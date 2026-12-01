import * as migration_20261201_220605_initial from './20261201_220605_initial';

export const migrations = [
  {
    up: migration_20261201_220605_initial.up,
    down: migration_20261201_220605_initial.down,
    name: '20261201_220605_initial'
  },
];
