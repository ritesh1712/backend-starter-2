const bcrypt = require('bcryptjs');
const userQueries = require('../database/queries/userQueries');

exports.registerUser = async (userData) => {
  const { email, password } = userData;

  const existingUser = await userQueries.findByEmail(email);
  if (existingUser) throw new Error('User already exists');

  const hashedPassword = await bcrypt.hash(password, 10);
  return await userQueries.createUser({ email, password: hashedPassword });
};
