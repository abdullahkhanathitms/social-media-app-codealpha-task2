require("dotenv").config();
const app = require("./app");
const { connectDB } = require("./config/db");
const seedData = require("./config/seed");

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Sastagram Server running at: http://localhost:${PORT}`);
  console.log(`📡 API Endpoints live at: http://localhost:${PORT}/api/posts`);
  
  connectDB().then((connected) => {
    if (connected) seedData();
  });
});
