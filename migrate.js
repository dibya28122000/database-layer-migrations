const fs = require("fs");
const path = require("path");
const db = require("../db");

db.exec(`
  CREATE TABLE IF NOT EXISTS schema_migrations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    filename TEXT NOT NULL UNIQUE,
    applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`);

const migrationsDirectory = path.join(__dirname, "..", "migrations");
const migrationFiles = fs.readdirSync(migrationsDirectory)
  .filter((file) => file.endsWith(".sql"))
  .sort();

for (const filename of migrationFiles) {
  const alreadyApplied = db.prepare(
    "SELECT filename FROM schema_migrations WHERE filename = ?"
  ).get(filename);

  if (alreadyApplied) {
    console.log(`Skipping already applied migration: ${filename}`);
    continue;
  }

  const sql = fs.readFileSync(
    path.join(migrationsDirectory, filename),
    "utf8"
  );

  const applyMigration = db.transaction(() => {
    db.exec(sql);
    db.prepare(
      "INSERT INTO schema_migrations (filename) VALUES (?)"
    ).run(filename);
  });

  applyMigration();
  console.log(`Applied migration: ${filename}`);
}

db.close();
