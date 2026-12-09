import * as migration_20261201_220605_initial from './20261201_220605_initial';
import * as migration_20261201_225320_content_globals from './20261201_225320_content_globals';
import * as migration_20261201_230000_initial_content from './20261201_230000_initial_content';
import * as migration_20261202_072748_legal_pages from './20261202_072748_legal_pages';
import * as migration_20261202_073000_legal_content from './20261202_073000_legal_content';
import * as migration_20261203_120000_remove_dev_texts from './20261203_120000_remove_dev_texts';
import * as migration_20261203_130000_latest_creations from './20261203_130000_latest_creations';
import * as migration_20261203_150702_creations_page from './20261203_150702_creations_page';
import * as migration_20261203_150800_creations_content from './20261203_150800_creations_content';
import * as migration_20261203_155953_creations_without_title from './20261203_155953_creations_without_title';
import * as migration_20261203_160246_creations_button from './20261203_160246_creations_button';
import * as migration_20261208_191432_creations_drafts from './20261208_191432_creations_drafts';
import * as migration_20261209_130000_localization from './20261209_130000_localization';
import * as migration_20261209_130100_english_content from './20261209_130100_english_content';
import * as migration_20261209_140000_menu_sections from './20261209_140000_menu_sections';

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
    name: '20261202_072748_legal_pages',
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
  {
    up: migration_20261203_130000_latest_creations.up,
    down: migration_20261203_130000_latest_creations.down,
    name: '20261203_130000_latest_creations',
  },
  {
    up: migration_20261203_150702_creations_page.up,
    down: migration_20261203_150702_creations_page.down,
    name: '20261203_150702_creations_page',
  },
  {
    up: migration_20261203_150800_creations_content.up,
    down: migration_20261203_150800_creations_content.down,
    name: '20261203_150800_creations_content',
  },
  {
    up: migration_20261203_155953_creations_without_title.up,
    down: migration_20261203_155953_creations_without_title.down,
    name: '20261203_155953_creations_without_title',
  },
  {
    up: migration_20261203_160246_creations_button.up,
    down: migration_20261203_160246_creations_button.down,
    name: '20261203_160246_creations_button',
  },
  {
    up: migration_20261208_191432_creations_drafts.up,
    down: migration_20261208_191432_creations_drafts.down,
    name: '20261208_191432_creations_drafts',
  },
  {
    up: migration_20261209_130000_localization.up,
    down: migration_20261209_130000_localization.down,
    name: '20261209_130000_localization',
  },
  {
    up: migration_20261209_130100_english_content.up,
    down: migration_20261209_130100_english_content.down,
    name: '20261209_130100_english_content',
  },
  {
    up: migration_20261209_140000_menu_sections.up,
    down: migration_20261209_140000_menu_sections.down,
    name: '20261209_140000_menu_sections',
  },
];
