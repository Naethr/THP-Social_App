const express = require("express");
const db = require("../db");
const { signToken } = require("../utils/jwt");
const { hashPassword, verifyPassword } = require("../utils/password");

const router = express.Router();

const publicUserFields = "id, username, email, description";

const normalize = (value) => String(value || "").trim();

router.post("/local/register", async (req, res) => {
  const username = normalize(req.body.username);
  const email = normalize(req.body.email).toLowerCase();
  const password = String(req.body.password || "");

  if (!username || !email || !password) {
    return res.status(400).json({ error: "username, email and password are required" });
  }

  const existing = db.get("SELECT username, email FROM users WHERE username = ? OR email = ?", [
    username,
    email
  ]);

  if (existing?.email === email) {
    return res.status(400).json({ error: "Email is already used" });
  }

  if (existing?.username === username) {
    return res.status(400).json({ error: "Username is already used" });
  }

  const passwordHash = await hashPassword(password);
  const result = db.run("INSERT INTO users (username, email, password_hash, description) VALUES (?, ?, ?, '')", [
    username,
    email,
    passwordHash
  ]);
  const user = db.get(`SELECT ${publicUserFields} FROM users WHERE id = ?`, [result.lastInsertRowid]);

  return res.status(201).json({ jwt: signToken(user), user });
});

router.post("/local", async (req, res) => {
  const identifier = normalize(req.body.identifier);
  const password = String(req.body.password || "");

  if (!identifier || !password) {
    return res.status(400).json({ error: "identifier and password are required" });
  }

  const userWithPassword = db.get("SELECT * FROM users WHERE email = ? OR username = ?", [
    identifier.toLowerCase(),
    identifier
  ]);

  if (!userWithPassword) {
    return res.status(400).json({ error: "Invalid identifier or password" });
  }

  const validPassword = await verifyPassword(password, userWithPassword.password_hash);
  if (!validPassword) {
    return res.status(400).json({ error: "Invalid identifier or password" });
  }

  const user = {
    id: userWithPassword.id,
    username: userWithPassword.username,
    email: userWithPassword.email,
    description: userWithPassword.description
  };

  return res.json({ jwt: signToken(user), user });
});

module.exports = router;
