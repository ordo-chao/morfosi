import { appSchema, tableSchema } from 'nitromelondb';

const schema = appSchema({
  version: 1,

  tables: [
    tableSchema({
      name: 'users',
      columns: [
        { name: 'user_id', type: 'string' },
    { name: 'first_name', type: 'string' },
    { name: 'last_name', type: 'string' },
    { name: 'email', type: 'string' },
    { name: 'role', type: 'string' },
    { name: 'phone', type: 'string', isOptional: true },
    { name: 'is_active', type: 'boolean' },
    { name: 'last_seen', type: 'string', isOptional: true },
    { name: 'created_at', type: 'number' },
    { name: 'updated_at', type: 'number' },
    { name: 'deleted_at', type: 'string', isOptional: true },
      ],
    }),
  ],
});

export default schema;