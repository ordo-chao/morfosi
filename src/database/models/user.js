import { Model } from 'nitromelondb';
import { text, field } from 'nitromelondb/decorators';

export default class User extends Model {
  static table = 'users';

   @text('user_id') user_id;

  @text('first_name') first_name;

  @text('last_name') last_name;

  @text('email') email;

  @text('role') role;

  @text('phone') phone;

  @field('is_active') is_active;

  @field('last_seen') last_seen;

  @field('created_at') created_at;

  @field('updated_at') updated_at;

  @field('deleted_at') deleted_at;
}