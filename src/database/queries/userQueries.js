import User from "../../models/User.js";

// Get all users
export const getAllUsers = async () => {
  return await User.fetchAll();
};

// Get single user
export const getUserById = async (id) => {
  return await User.where({ id }).fetch({ require: false });
};

// Create a new user
export const createUser = async (data) => {
  return await new User(data).save();
};

// Delete user
export const deleteUser = async (id) => {
  const user = await User.where({ id }).fetch({ require: false });
  if (user) await user.destroy();
  return user;
};

exports.findByEmail = async (email) => {
  return await User.where({ email }).fetch({ require: false });
};
