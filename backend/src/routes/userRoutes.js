const express = require("express");
const db = require("../db");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();
const publicUserFields = "id, username, email, description";

const normalize = (value) => String(value || "").trim();

router.get("/me", authMiddleware, (req, res) => {
  return res.json(req.user);
});

router.get("/by-username/:username", authMiddleware, (req, res) => {
  const username = normalize(req.params.username);
  const user = db.get("SELECT id, username, description FROM users WHERE username = ?", [username]);

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  return res.json(user);
});

router.get("/:id", authMiddleware, (req, res) => {
  const user = db.get("SELECT id, username, description FROM users WHERE id = ?", [
    Number(req.params.id)
  ]);

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  return res.json(user);
});

router.put("/:id", authMiddleware, (req, res) => {
  const requestedId = Number(req.params.id);
  const username = normalize(req.body.username);
  const description = normalize(req.body.description);

  if (requestedId !== req.user.id) {
    return res.status(403).json({ error: "You can only update your own profile" });
  }

  if (!username) {
    return res.status(400).json({ error: "username is required" });
  }

  const duplicate = db.get("SELECT id FROM users WHERE username = ? AND id != ?", [username, req.user.id]);

  if (duplicate) {
    return res.status(400).json({ error: "Username is already used" });
  }

  db.run("UPDATE users SET username = ?, description = ? WHERE id = ?", [username, description, req.user.id]);
  const user = db.get(`SELECT ${publicUserFields} FROM users WHERE id = ?`, [req.user.id]);

  return res.json(user);
});

module.exports = router;
