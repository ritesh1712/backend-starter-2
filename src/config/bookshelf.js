require('dotenv').config({ path: require("path").join(__dirname, "../../.env") });
const knexConfig = require('./knexfile');
const env = process.env.NODE_ENV || 'development';
const knex = require('knex')(knexConfig[env]);

// Bookshelf
const bookshelf = require('bookshelf')(knex);

// Optional plugins that are commonly useful:
bookshelf.plugin('registry');     // avoids circular requires for models
bookshelf.plugin('pagination');   // pagination helpers if you want
// bookshelf.plugin('visibility');
// bookshelf.plugin('virtuals');

module.exports = { knex, bookshelf };
