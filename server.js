require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const mongoose = require("mongoose");

const Project = require("./models/Project");
const Message = require("./models/Message");
const seedProjects = require("./seed");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/portfolio";

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// ---- API ----

// All projects (stored in MongoDB)
app.get("/api/projects", async (req, res) => {
  try {
    const projects = await Project.find().sort({ order: 1 });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: "Could not fetch projects" });
  }
});

// Contact form
app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, email and message are required." });
  }
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailOk) return res.status(400).json({ error: "Please enter a valid email." });

  try {
    await Message.create({ name, email, message });
    res.status(201).json({ ok: true, message: "Thanks! Your message has been received." });
  } catch (err) {
    res.status(500).json({ error: "Could not save message" });
  }
});

// Health check (useful on hosting platforms)
app.get("/api/health", (req, res) => res.json({ status: "ok" }));

// ---- Start ----
mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log("MongoDB connected");
    await seedProjects();
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });
