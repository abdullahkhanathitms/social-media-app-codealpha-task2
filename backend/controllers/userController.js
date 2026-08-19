const store = require("../services/store");

exports.getUsers = async (req, res) => {
  try {
    const users = await store.getUsers();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCurrentUser = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    const token = req.query.token || (authHeader ? authHeader.replace("Bearer ", "") : null);
    const user = await store.getCurrentUser(token);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.register = async (req, res) => {
  try {
    const { username, name, email, password } = req.body;
    if (!username || !name || !email || !password) {
      return res.status(400).json({ message: "Full Name, Username, Email, and Password are required" });
    }
    const user = await store.registerUser({ username, name, email, password });
    res.status(201).json({
      message: "Registration successful",
      user,
      token: user.id
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { usernameOrEmail, password } = req.body;
    const user = await store.loginUser({ usernameOrEmail, password });
    res.json({
      message: "Login successful",
      user,
      token: user.id
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.logout = async (req, res) => {
  res.json({ message: "Logged out successfully" });
};

exports.searchUsers = async (req, res) => {
  try {
    const results = await store.searchUsers(req.query.q);
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUserById = async (req, res) => {
  try {
    const user = await store.getUser(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
