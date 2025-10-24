const { EntitySchema } = require('typeorm');

const trip_transportation_mode = new EntitySchema({
  name: 'trip_transportation_mode',
  tableName: 'trip_transportation_mode',
  columns: {
    id: { type: 'uuid', primary: true, generated: 'uuid' },
    name: { type: 'varchar', length: 100, nullable: false },
    created_at: { type: 'timestamp', createDate: true },
    updated_at: { type: 'timestamp', updateDate: true },
    created_by: { type: 'uuid', nullable: true },
  },
  relations: {
    created_by_user: {
      target: 'user',
      type: 'many-to-one',
      joinColumn: { name: 'created_by' },
      nullable: true,
    },
    trips: {
      type: 'one-to-many',
      target: 'trip',
      inverseSide: 'transportation_mode',
    },
  },
});

module.exports = { trip_transportation_mode };
