require("dotenv").config();
const app = require("./app");
const { connectDB } = require("./config/db");
const seedData = require("./config/seed");

// Ensure DB is connected
connectDB().then((connected) => {
  if (connected) seedData();
});

if (require.main === module) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`🚀 Sastagram Server running at: http://localhost:${PORT}`);
    console.log(`📡 API Endpoints live at: http://localhost:${PORT}/api/posts`);
  });
}

module.exports = app;
