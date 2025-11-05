exports.seed = async function (knex) {
  await knex('users').del();

  // Inserts seed entries
  await knex('users').insert([
    {
      id: 1,
      name: 'Ritesh Raghuwanshi',
      email: 'ritesh@example.com',
      password: 'hashed_password_123',
      phone: '6263963171',
      created_at: new Date(),
      updated_at: new Date(),
    },
  ]);
};
