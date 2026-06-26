const express = require("express");
const db = require("../db");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

const mapPost = (row) => {
  if (!row) return null;

  const likes = db.all("SELECT user_id FROM post_likes WHERE post_id = ? ORDER BY created_at ASC", [row.id]);
  const usersLikes = likes.map((like) => like.user_id);

  return {
    id: row.id,
    text: row.text,
    like: usersLikes.length === 0 ? null : usersLikes.length,
    users_likes: usersLikes,
    created_at: new Date(`${row.created_at}Z`).toISOString(),
    user: {
      id: row.user_id,
      username: row.username,
      description: row.description
    }
  };
};

const getPostById = (id) => {
  const row = db.get(
    `SELECT posts.id, posts.text, posts.created_at, users.id AS user_id, users.username, users.description
     FROM posts
     JOIN users ON users.id = posts.user_id
     WHERE posts.id = ?`,
    [id]
  );

  return mapPost(row);
};

router.get("/count", authMiddleware, (req, res) => {
  const row = db.get("SELECT COUNT(*) AS count FROM posts");
  return res.json({ count: row.count });
});

router.get("/", authMiddleware, (req, res) => {
  const conditions = [];
  const params = [];

  if (req.query["user.id"]) {
    conditions.push("posts.user_id = ?");
    params.push(Number(req.query["user.id"]));
  }

  const sort = req.query._sort === "created_at:asc" ? "ASC" : "DESC";
  const limit = Number.parseInt(req.query._limit, 10);
  const limitClause = Number.isInteger(limit) && limit > 0 ? "LIMIT ?" : "";

  if (limitClause) {
    params.push(limit);
  }

  const rows = db.all(
    `SELECT posts.id, posts.text, posts.created_at, users.id AS user_id, users.username, users.description
     FROM posts
     JOIN users ON users.id = posts.user_id
     ${conditions.length ? `WHERE ${conditions.join(" AND ")}` : ""}
     ORDER BY posts.created_at ${sort}, posts.id ${sort}
     ${limitClause}`,
    params
  );

  return res.json(rows.map(mapPost));
});

router.post("/", authMiddleware, (req, res) => {
  const text = String(req.body.text || "").trim();

  if (!text) {
    return res.status(400).json({ error: "text is required" });
  }

  const result = db.run("INSERT INTO posts (text, user_id) VALUES (?, ?)", [text, req.user.id]);
  return res.status(201).json(getPostById(result.lastInsertRowid));
});

router.put("/:id", authMiddleware, (req, res) => {
  const postId = Number(req.params.id);
  const post = getPostById(postId);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  if (!Array.isArray(req.body.users_likes)) {
    return res.status(400).json({ error: "users_likes must be an array" });
  }

  const existing = db.get("SELECT 1 FROM post_likes WHERE post_id = ? AND user_id = ?", [
    postId,
    req.user.id
  ]);

  if (existing) {
    db.run("DELETE FROM post_likes WHERE post_id = ? AND user_id = ?", [postId, req.user.id]);
  } else {
    db.run("INSERT INTO post_likes (post_id, user_id) VALUES (?, ?)", [postId, req.user.id]);
  }

  return res.json(getPostById(postId));
});

router.delete("/:id", authMiddleware, (req, res) => {
  const postId = Number(req.params.id);
  const post = getPostById(postId);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  if (post.user.id !== req.user.id) {
    return res.status(403).json({ error: "You can only delete your own posts" });
  }

  db.run("DELETE FROM posts WHERE id = ?", [postId]);
  return res.status(204).send();
});

module.exports = router;
