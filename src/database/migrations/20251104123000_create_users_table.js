
exports.up = function (knex) {
  return knex.schema.createTable("users", function (table) {
    table.increments("id").primary(); // Auto-incrementing ID
    table.string("name").notNullable();
    table.string("email").notNullable().unique();
    table.string("password").notNullable();
    table.string("phone").nullable();
    table.string("role").defaultTo("user"); // can be 'admin', 'seller', 'user'
    table.boolean("is_active").defaultTo(true);
    table.timestamps(true, true); // created_at & updated_at
  });
};


exports.down = function (knex) {
  return knex.schema.dropTableIfExists("users");
};
