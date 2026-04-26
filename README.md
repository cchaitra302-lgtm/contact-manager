# Contact Manager (Local Standalone Edition)

A robust, self-contained, full-stack Contact Management application. 

This project was built using the structure of the MERN stack (React, Express, Node.js) but has been intentionally refactored to use a **Local JSON File System** instead of a formal database like MongoDB. This ensures zero-setup configuration. It works offline and entirely locally—perfect for immediate deployment or local tooling without worrying about database strings, connection pools, or external service outages.

## Highlights & Features

- 🗄️ **Zero-DB Configuration**: Contacts and user profiles are stored efficiently in a local `data` directory as standalone JSON files.
- 🔐 **Authentication built-in**: Multi-tenant authorization. Your contacts are scoped private to the user you register. Uses `bcryptjs` and `jsonwebtoken`.
- 📱 **Complete Contact Profiling**: Track names, emails, and phone numbers natively.
- ⚡ **Concurrent Execution**: Boot both the backend Express server and the React frontend simultaneously with a single command.

---

## 🚀 Quick Start Guide

Follow these simple instructions to run the project.

### 1. Prerequisites
- [Node.js](https://nodejs.org/en/) installed on your local machine (v14+ recommended).
- Git.

### 2. Install Dependencies
There are two sets of dependencies (one for the backend, one for the frontend client). Ensure you are in the root directory, then run:

```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

### 3. Run the Application
From the root directory of the project, execute the development script:

```bash
npm run dev
```

That's it! 
- The backend will start automatically on **`http://localhost:3006`**.
- The React frontend will launch immediately afterward on **`http://localhost:3000`**.

### Usage Flow
1. When you first open the app, you will be prompted to log in. 
2. Click **"Register"** to securely hash a new user profile locally into `data/users.json`.
3. Once logged in, interact with your private directory map cleanly tied to your browser's local storage session.

## Architecture & Project Structure
- **/data**: Auto-generated folder containing `contacts.json` and `users.json`. Do not delete this if you wish to retain your data.
- **/client**: The React application layer (Frontend UI).
- **/routes/api**: The Express API routing.
- **/models**: The translation scripts managing logic between Express APIs and the standard JSON file data manipulation.
