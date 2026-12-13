const db = require("../db");

const sampleUsers = [
  { name: "Aarav Sharma", email: "aarav@example.com" },
  { name: "Priya Singh", email: "priya@example.com" },
  { name: "Rahul Verma", email: "rahul@example.com" }
];

const insertUser = db.prepare(
  "INSERT OR IGNORE INTO users (name, email) VALUES (?, ?)"
);

const seedUsers = db.transaction((users) => {
  for (const user of users) {
    insertUser.run(user.name, user.email);
  }
});

seedUsers(sampleUsers);

console.log("Sample data inserted successfully.");
db.close();
