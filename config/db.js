const fs = require("fs");
const path = require("path");

const dataDir = path.join(__dirname, "../data");
const dataFile = path.join(dataDir, "contacts.json");

const connectDB = async () => {
  try {
    // Check if data directory exists, create if not
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    // Check if contacts.json exists, create empty array if not
    if (!fs.existsSync(dataFile)) {
      fs.writeFileSync(dataFile, "[]", "utf-8");
    }
    const usersFile = path.join(dataDir, "users.json");
    // Check if users.json exists, create empty array if not
    if (!fs.existsSync(usersFile)) {
      fs.writeFileSync(usersFile, "[]", "utf-8");
    }
    console.log("Local JSON Database initialized...");
  } catch (err) {
    console.error("Error initializing local JSON database:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
