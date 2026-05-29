const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { createTables } = require("./db");
const itemsRouter = require("./routes/items");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api/items", itemsRouter);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

const start = async () => {
  await createTables();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

start();
