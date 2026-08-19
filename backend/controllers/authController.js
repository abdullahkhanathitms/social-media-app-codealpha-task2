const jwt = require("jsonwebtoken");
const store = require("../services/store");

const JWT_SECRET = process.env.JWT_SECRET || "sastagram_secret_key_2026";

function generateToken(id) {
  return jwt.sign({ id }, JWT_SECRET, { expiresIn: "30d" });
}

exports.register = async (req, res) => {
  try {
    const { username, name, email, password } = req.body;
    if (!username || !name || !email || !password) {
      return res.status(400).json({ message: "Full Name, Username, Email, and Password are required" });
    }

    const user = await store.registerUser({ username, name, email, password });
    const token = generateToken(user.id);

    res.status(201).json({
      message: "Registration successful",
      user,
      token
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { usernameOrEmail, password } = req.body;
    if (!usernameOrEmail || !password) {
      return res.status(400).json({ message: "Please enter your username/email and password" });
    }

    const user = await store.loginUser({ usernameOrEmail, password });
    const token = generateToken(user.id);

    res.json({
      message: "Login successful",
      user,
      token
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getMe = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    let userId = null;

    if (authHeader && authHeader.startsWith("Bearer ")) {
      const rawToken = authHeader.split(" ")[1];
      try {
        const decoded = jwt.verify(rawToken, JWT_SECRET);
        userId = decoded.id;
      } catch (e) {
        userId = rawToken;
      }
    }

    const user = await store.getCurrentUser(userId);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.logout = async (req, res) => {
  res.json({ message: "Logged out successfully" });
};
