const fs = require("fs");
const path = require("path");

// Helper to generate a 24-char hex string as ObjectId imitation
const generateObjectId = () => {
  const chars = "abcdef0123456789";
  let id = "";
  for (let i = 0; i < 24; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return id;
};

const dataFile = path.join(__dirname, "../data/contacts.json");

const readData = () => {
  try {
    const data = fs.readFileSync(dataFile, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading JSON database:", error);
    return [];
  }
};

const writeData = (data) => {
  try {
    fs.writeFileSync(dataFile, JSON.stringify(data, null, 2), "utf-8");
  } catch (error) {
    console.error("Error writing to JSON database:", error);
  }
};

const Contact = {
  find: (query = {}) => {
    const data = readData();
    let result = data;
    if (query.user) {
      result = data.filter((item) => item.user === query.user);
    }
    return Promise.resolve(result);
  },
  findById: (id) => {
    const data = readData();
    const contact = data.find((item) => item._id === id);
    return Promise.resolve(contact);
  },
  findOne: (query) => {
    const data = readData();
    const contact = data.find((item) => item._id === query._id && item.user === query.user);
    return Promise.resolve(contact);
  },
  create: (contactData) => {
    const data = readData();
    const newContact = {
      _id: generateObjectId(),
      ...contactData
    };
    data.push(newContact);
    writeData(data);
    return Promise.resolve(newContact);
  },
  findOneAndUpdate: (query, updateData) => {
    const data = readData();
    const index = data.findIndex((item) => item._id === query._id && item.user === query.user);
    if (index !== -1) {
      data[index] = { ...data[index], ...updateData };
      writeData(data);
      return Promise.resolve(data[index]);
    }
    return Promise.reject(new Error("Contact not found"));
  },
  findOneAndDelete: (query) => {
    const data = readData();
    const index = data.findIndex((item) => item._id === query._id && item.user === query.user);
    if (index !== -1) {
      const deletedContact = data.splice(index, 1)[0];
      writeData(data);
      return Promise.resolve(deletedContact);
    }
    return Promise.resolve(null);
  }
};

module.exports = Contact;
