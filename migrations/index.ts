import * as migration_20261201_220605_initial from './20261201_220605_initial';
import * as migration_20261201_225320_content_globals from './20261201_225320_content_globals';
import * as migration_20261201_230000_initial_content from './20261201_230000_initial_content';
import * as migration_20261202_072748_legal_pages from './20261202_072748_legal_pages';
import * as migration_20261202_073000_legal_content from './20261202_073000_legal_content';
import * as migration_20261203_120000_remove_dev_texts from './20261203_120000_remove_dev_texts';

export const migrations = [
  {
    up: migration_20261201_220605_initial.up,
    down: migration_20261201_220605_initial.down,
    name: '20261201_220605_initial',
  },
  {
    up: migration_20261201_225320_content_globals.up,
    down: migration_20261201_225320_content_globals.down,
    name: '20261201_225320_content_globals',
  },
  {
    up: migration_20261201_230000_initial_content.up,
    down: migration_20261201_230000_initial_content.down,
    name: '20261201_230000_initial_content',
  },
  {
    up: migration_20261202_072748_legal_pages.up,
    down: migration_20261202_072748_legal_pages.down,
    name: '20261202_072748_legal_pages'
  },
  {
    up: migration_20261202_073000_legal_content.up,
    down: migration_20261202_073000_legal_content.down,
    name: '20261202_073000_legal_content',
  },
  {
    up: migration_20261203_120000_remove_dev_texts.up,
    down: migration_20261203_120000_remove_dev_texts.down,
    name: '20261203_120000_remove_dev_texts',
  },
];
