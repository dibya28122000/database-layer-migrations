const path = require("path");
const fs = require("fs");
const Database = require("better-sqlite3");

const dataDirectory = path.join(__dirname, "data");
fs.mkdirSync(dataDirectory, { recursive: true });

const databasePath = path.join(dataDirectory, "app.db");
const db = new Database(databasePath);

db.pragma("foreign_keys = ON");

module.exports = db;
