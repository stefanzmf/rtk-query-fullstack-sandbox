const express = require("express");
const cors = require("cors");
const { faker } = require("@faker-js/faker");

const app = express();
const PORT = 5001;

// Allow React dev server (localhost:5173) for CORS
app.use(cors({
  origin: "http://localhost:5173"
}));

// Mock dataset: 100 users
const data = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  firstName: faker.person.firstName(),
  lastName: faker.person.lastName(),
  email: faker.internet.email(),
  createdAt: faker.date.past({ years: 2 }).toISOString(),
}));

// GET /users?after=<id>&before=<id>&limit=<number>
app.get("/users", (req, res) => {
  const limit = parseInt(req.query.limit) || 10;
  const after = req.query.after ? parseInt(req.query.after) : null;
  const before = req.query.before ? parseInt(req.query.before) : null;

  if (after && before) {
    return res.status(400).json({ error: "Use either 'after' or 'before', not both" });
  }

  let users = [];

  if (after) {
    const idx = data.findIndex(u => u.id === after);
    if (idx === -1) return res.status(400).json({ error: "Invalid 'after' cursor" });
    users = data.slice(idx + 1, idx + 1 + limit);
  } else if (before) {
    const idx = data.findIndex(u => u.id === before);
    if (idx === -1) return res.status(400).json({ error: "Invalid 'before' cursor" });
    const start = Math.max(0, idx - limit);
    users = data.slice(start, idx);
  } else {
    // first page
    users = data.slice(0, limit);
  }

  res.json({
    data: users,
    pagination: {
      limit,
      startCursor: users[0]?.id ?? null,
      endCursor: users[users.length - 1]?.id ?? null,
      hasPreviousPage: users[0]?.id > 1,
      hasNextPage: users[users.length - 1]?.id < data[data.length - 1].id,
      totalCount: data.length,
    },
  });
});

app.post("/users/insert", (req, res) => {
  const { index } = req.body;

  if (typeof index !== "number" || index < 0 || index > data.length) {
    return res.status(400).json({ error: "Invalid index" });
  }

  // Generate new unique ID
  const newId = data.length > 0 ? Math.max(...data.map(u => u.id)) + 1 : 1;

  // Generate random user and append [New] to each field
  const newUser = {
    id: newId,
    firstName: faker.person.firstName() + " [New]",
    lastName: faker.person.lastName() + " [New]",
    email: faker.internet.email() + " [New]",
    createdAt: new Date().toISOString(),
  };

  // Insert at the specified index
  data.splice(index, 0, newUser);

  res.json({ message: "Random user inserted", user: newUser });
});


app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
