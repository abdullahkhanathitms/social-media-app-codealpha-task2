const mongoose = require("mongoose");
const dns = require("dns");

// Use public DNS to resolve MongoDB Atlas SRV records on Windows networks if default DNS blocks SRV
try {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
} catch (e) {}

let isDbConnected = false;

const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) {
    isDbConnected = true;
    return true;
  }
  const connString = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/sastagram";
  try {
    const conn = await mongoose.connect(connString, {
      serverSelectionTimeoutMS: 10000
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    isDbConnected = true;
    return true;
  } catch (error) {
    console.warn(`⚠️ MongoDB Connection Info: ${error.message}`);
    console.warn(`👉 Server running in Fallback Storage Mode. Set MONGODB_URI in backend/.env to connect MongoDB.`);
    isDbConnected = false;
    return false;
  }
};

module.exports = {
  connectDB,
  isDbConnected: () => isDbConnected && mongoose.connection.readyState === 1
};
