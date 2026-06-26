require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { initDb } = require("./db");
const { ensureJwtSecret } = require("./utils/jwt");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const postRoutes = require("./routes/postRoutes");

const app = express();
const port = Number(process.env.PORT) || 1337;

try {
  ensureJwtSecret();
} catch (error) {
  console.error(`Configuration error: ${error.message}`);
  console.error("Create backend/.env from backend/.env.example and set JWT_SECRET.");
  process.exit(1);
}

app.use(cors({ origin: true }));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Backend API is running",
    health: "/api/health"
  });
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

initDb()
  .then(() => {
    app.listen(port, () => {
      console.log(`Backend listening on http://localhost:${port}`);
    });
  })
  .catch((error) => {
    console.error("Failed to initialize database", error);
    process.exit(1);
  });
