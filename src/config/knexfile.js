require('dotenv').config({ path: require("path").join(__dirname, "../../.env") });
const { DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME, NODE_ENV } = process.env;

const common = {
  client: 'pg',
  pool: { min: 2, max: 10 },
  migrations: {
    tableName: 'knex_migrations',
    directory: '../database/migrations'
  },
  seeds: {
    directory: '../database/seeds'
  }
};

module.exports = {
  development: {
    ...common,
    connection: {
      host: DB_HOST || '127.0.0.1',
      port: DB_PORT ? Number(DB_PORT) : 5432,
      user: DB_USER || 'postgres',
      password: DB_PASSWORD || '',
      database: DB_NAME || 'my_database',
      // optional: searchPath: ['public']
    },
    debug: true
  },

  test: {
    ...common,
    connection: {
      host: process.env.TEST_DB_HOST || DB_HOST || '127.0.0.1',
      port: process.env.TEST_DB_PORT ? Number(process.env.TEST_DB_PORT) : (DB_PORT ? Number(DB_PORT) : 5432),
      user: process.env.TEST_DB_USER || DB_USER || 'postgres',
      password: process.env.TEST_DB_PASSWORD || DB_PASSWORD || '',
      database: process.env.TEST_DB_NAME || `${DB_NAME || 'my_database'}_test`
    },
    debug: false
  },

  production: {
    ...common,
    connection: {
      host: process.env.PROD_DB_HOST || DB_HOST,
      port: process.env.PROD_DB_PORT ? Number(process.env.PROD_DB_PORT) : (DB_PORT ? Number(DB_PORT) : 5432),
      user: process.env.PROD_DB_USER || DB_USER,
      password: process.env.PROD_DB_PASSWORD || DB_PASSWORD,
      database: process.env.PROD_DB_NAME || DB_NAME,
      ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false
    },
    debug: false,
    pool: { min: 2, max: 20 }
  }
};
