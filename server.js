const express = require("express");
const db = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Database Layer API is running",
    database: "SQLite"
  });
});

// Read all users
app.get("/api/users", (req, res) => {
  const users = db.prepare(
    "SELECT id, name, email, created_at FROM users ORDER BY id"
  ).all();

  res.json({ success: true, users });
});

// Add a user using a parameterized query
app.post("/api/users", (req, res) => {
  const { name, email } = req.body || {};

  if (
    typeof name !== "string" || name.trim().length < 2 ||
    typeof email !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return res.status(400).json({
      success: false,
      error: "A name (at least 2 characters) and valid email are required"
    });
  }

  try {
    const result = db.prepare(
      "INSERT INTO users (name, email) VALUES (?, ?)"
    ).run(name.trim(), email.trim());

    const newUser = db.prepare(
      "SELECT id, name, email, created_at FROM users WHERE id = ?"
    ).get(result.lastInsertRowid);

    res.status(201).json({ success: true, user: newUser });
  } catch (error) {
    if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
      return res.status(409).json({
        success: false,
        error: "A user with this email already exists"
      });
    }

    res.status(500).json({
      success: false,
      error: "Internal server error"
    });
  }
});

// JSON 404 response
app.use((req, res) => {
  res.status(404).json({ success: false, error: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
