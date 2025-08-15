const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());

// Mock dataset with numeric IDs
const data = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  name: `Item ${i + 1}`,
}));

/**
 * GET /items?cursor=<id>&limit=<number>
 * cursor = last seen item's ID
 */
app.get("/items", (req, res) => {
  const limit = parseInt(req.query.limit) || 10;
  const cursor = parseInt(req.query.cursor) || 0; // 0 means start

  let startIndex = 0;

  if (cursor) {
    const cursorIndex = data.findIndex(item => item.id === cursor);
    if (cursorIndex === -1) {
      return res.status(400).json({ error: "Invalid cursor" });
    }
    startIndex = cursorIndex + 1;
  }

  const items = data.slice(startIndex, startIndex + limit);
  const nextCursor = items.length ? items[items.length - 1].id : null;

  res.json({
    items,
    nextCursor,
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
