const { bookshelf } = require('../config/bookshelf');

const User = bookshelf.model('User', {
  tableName: 'users'
});

module.exports = User;
