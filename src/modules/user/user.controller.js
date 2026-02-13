const service = require("./user.service");

// Signup
const signup = async (req, res) => {
  try {
    const user = await service.createUser(req.body);

    return res.status(201).json({
      message: "User created successfully",
      data: user,
    });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

// Update or Insert
const upsert = async (req, res) => {
  try {
    const user = await service.updateUser(req.params.id, req.body);

    return res.status(200).json({
      message: "User saved successfully",
      data: user,
    });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

// Get by Email
const getByEmail = async (req, res) => {
  try {
    const user = await service.getUserByEmail(req.query.email);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({ data: user });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

// Get by ID
const getById = async (req, res) => {
  try {
    const user = await service.getUserById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({ data: user });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};

module.exports = { signup, upsert, getByEmail, getById };
