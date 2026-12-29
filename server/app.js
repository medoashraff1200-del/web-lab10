// Builds the Express app and exports it. It does NOT call listen(),
// so the tests can import it without starting a server.
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Todo = require("./models/Todo");

const app = express();

// CLIENT_URL is the frontend's address. If it is not set, any origin is allowed.
const clientUrl = process.env.CLIENT_URL?.replace(/\/$/, "");
app.use(cors({ origin: clientUrl || "*" }));
app.use(express.json());

// Used by the CI test. Works even when the database is not connected.
app.get("/api/health", (req, res) => res.json({ status: "ok" }));

// Every todo route needs the database (readyState 1 = connected).
app.use("/api/todos", (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ error: "Database not connected" });
  }
  next();
});

app.get("/api/todos", async (req, res) => {
  res.json(await Todo.find().sort({ createdAt: -1 }));
});

app.post("/api/todos", async (req, res) => {
  const todo = await Todo.create({ title: req.body?.title });
  res.status(201).json(todo);
});

app.patch("/api/todos/:id", async (req, res) => {
  const todo = await Todo.findByIdAndUpdate(
    req.params.id,
    { done: req.body?.done },
    { returnDocument: "after", runValidators: true }
  );
  if (!todo) return res.status(404).json({ error: "Todo not found" });
  res.json(todo);
});

app.delete("/api/todos/:id", async (req, res) => {
  const todo = await Todo.findByIdAndDelete(req.params.id);
  if (!todo) return res.status(404).json({ error: "Todo not found" });
  res.status(204).end();
});

// Express 5 sends errors from async routes here automatically.
app.use((err, req, res, next) => {
  if (err.name === "ValidationError" || err.name === "CastError") {
    return res.status(400).json({ error: err.message });
  }
  if (err.status) return res.status(err.status).json({ error: err.message });
  console.error(err);
  res.status(500).json({ error: "Server error" });
});

module.exports = app;
