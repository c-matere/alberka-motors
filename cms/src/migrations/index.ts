import * as migration_20261123_125134 from './20261123_125134';
import * as migration_20261123_150000_add_bot_publish_fields from './20261123_150000_add_bot_publish_fields';
import * as migration_20261127_125000_add_live_chat from './20261127_125000_add_live_chat';
import * as migration_20261208_144102_make_chassis_model_optional from './20261208_144102_make_chassis_model_optional';
import * as migration_20261214_120000_add_unavailable_at from './20261214_120000_add_unavailable_at';
import * as migration_20261214_130000_add_google_reviews from './20261214_130000_add_google_reviews';

export const migrations = [
  {
    up: migration_20261123_125134.up,
    down: migration_20261123_125134.down,
    name: '20261123_125134',
  },
  {
    up: migration_20261123_150000_add_bot_publish_fields.up,
    down: migration_20261123_150000_add_bot_publish_fields.down,
    name: '20261123_150000_add_bot_publish_fields',
  },
  {
    up: migration_20261127_125000_add_live_chat.up,
    down: migration_20261127_125000_add_live_chat.down,
    name: '20261127_125000_add_live_chat',
  },
  {
    up: migration_20261208_144102_make_chassis_model_optional.up,
    down: migration_20261208_144102_make_chassis_model_optional.down,
    name: '20261208_144102_make_chassis_model_optional'
  },
  {
    up: migration_20261214_120000_add_unavailable_at.up,
    down: migration_20261214_120000_add_unavailable_at.down,
    name: '20261214_120000_add_unavailable_at'
  },
  {
    up: migration_20261214_130000_add_google_reviews.up,
    down: migration_20261214_130000_add_google_reviews.down,
    name: '20261214_130000_add_google_reviews'
  },
];
