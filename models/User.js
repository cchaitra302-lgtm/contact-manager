const fs = require("fs");
const path = require("path");

const generateObjectId = () => {
  const chars = "abcdef0123456789";
  let id = "";
  for (let i = 0; i < 24; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return id;
};

const dataFile = path.join(__dirname, "../data/users.json");

const readData = () => {
  try {
    if (!fs.existsSync(dataFile)) return [];
    const data = fs.readFileSync(dataFile, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading Users database:", error);
    return [];
  }
};

const writeData = (data) => {
  try {
    fs.writeFileSync(dataFile, JSON.stringify(data, null, 2), "utf-8");
  } catch (error) {
    console.error("Error writing to Users database:", error);
  }
};

const User = {
  findOne: (query) => {
    const data = readData();
    let user;
    if (query.email) {
      user = data.find((item) => item.email === query.email);
    } else if (query._id) {
      user = data.find((item) => item._id === query._id);
    }
    return Promise.resolve(user);
  },
  findById: (id) => {
    const data = readData();
    const user = data.find((item) => item._id === id);
    return Promise.resolve(user);
  },
  create: (userData) => {
    const data = readData();
    const newUser = {
      _id: generateObjectId(),
      ...userData
    };
    data.push(newUser);
    writeData(data);
    return Promise.resolve(newUser);
  }
};

module.exports = User;
