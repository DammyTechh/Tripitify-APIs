const { EntitySchema } = require("typeorm");

const trip = new EntitySchema({
  name: "trip",
  tableName: "trip",
  columns: {
    id: { type: "uuid", primary: true, generated: "uuid" },
    trip_name: { type: "varchar", length: 100, nullable: true },
    trip_destination: { type: "varchar", length: 100, nullable: true },
    trip_start_date: { type: "date", nullable: true },
    trip_end_date: { type: "date", nullable: true },
    trip_review_text: { type: "varchar", length: 255, nullable: true },
    trip_review_star_number: { type: "int", nullable: true },
    trip_amount: { type: "double", nullable: true },
    trip_currency: { type: "varchar", length: 10, nullable: true },
    created_at: { type: "timestamp", createDate: true },
    updated_at: { type: "timestamp", updateDate: true },
  },

  relations: {
    user: {
      target: "user",
      type: "many-to-one",
      joinColumn: { name: "user_id" },
      onDelete: "CASCADE",
    },

    travel_style: {
      target: "travel_style",
      type: "many-to-one",
      joinColumn: { name: "travel_style_id" },
      onDelete: "SET NULL",
    },

    planned_by_role: {
      target: "user_role",
      type: "many-to-one",
      joinColumn: { name: "planned_by_role_id" },
      nullable: true,
    },

    location: {
      target: "trip_location",
      type: "many-to-one",
      joinColumn: { name: "location_id" },
      onDelete: "SET NULL",
      inverseSide: "trips",
    },

    trip_frequency: {
      target: "trip_frequency",
      type: "many-to-one",
      joinColumn: { name: "trip_frequency_id" },
      nullable: true,
    },

    traveller_type: {
      target: "trip_traveller_type",
      type: "many-to-one",
      joinColumn: { name: "traveller_type_id" },
      nullable: false,
    },

    trip_status: {
      target: "trip_status",
      type: "many-to-one",
      joinColumn: { name: "trip_status_id" },
    },

    transportation_mode: {
      target: "trip_transportation_mode",
      type: "many-to-one",
      joinColumn: { name: "trip_transportation_mode_id" },
    },

    accommodation_preference: {
      target: "accommodation_preference",
      type: "many-to-one",
      joinColumn: { name: "accommodation_preference_id" },
      onDelete: "SET NULL",
    },

    interests: {
      target: "trip_interest",
      type: "many-to-many",
      joinTable: { name: "trip_interest" },
      inverseSide: "trips",
    },

    itineraries: {
      target: "trip_itinerary",
      type: "one-to-many",
      inverseSide: "trip",
      cascade: true,
    },

    activities: {
      target: "trip_activity",
      type: "one-to-many",
      inverseSide: "trip",
    },

    shares: {
      target: "trip_share",
      type: "one-to-many",
      inverseSide: "trip",
    },
  },
});

module.exports = { trip };
