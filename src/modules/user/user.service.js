const { User } = require("../../DB");

// Create User
const createUser = async (data) => {
  // Basic validation
  if (!data.email || !data.password) {
    throw new Error("Email and password are required");
  }
  // Check for existing email
  const exists = await User.findOne({ where: { email: data.email } });
  if (exists) {
    throw new Error("Email already exists");
  }
  // Create user
  const user = await User.create(data);
  return user;
};

// Update or Insert (Upsert)
const updateUser = async (id, data) => {
  // Basic validation
  if (!id || isNaN(id)) {
    throw new Error("Invalid user ID");
  }
  // Check if user exists
  const user = await User.findByPk(id);

  if (!user) {
    // Create new user with this ID
    return await User.create({ id: Number(id), ...data });
  }
  // Update existing user
  await user.update(data);
  return user;
};

// Get by Email
const getUserByEmail = async (email) => {
  // Basic validation
  if (!email) throw new Error("Email query is required");
  // Find user by email
  return await User.findOne({ where: { email } });
};

// Get by ID
const getUserById = async (id) => {
  if (!id || isNaN(id)) {
    throw new Error("Invalid user ID");
  }
  // Find user by ID, excluding role
  return await User.findByPk(id, {
    attributes: { exclude: ["role"] },
  });
};

module.exports = { createUser, updateUser, getUserByEmail, getUserById };
