const express = require("express");
const router = express.Router();
const { pool } = require("../db");

// GET all items
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM items ORDER BY created_at DESC"
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single item by id
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM items WHERE id = $1", [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Item not found" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST report a new lost item
router.post("/", async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      location_found,
      reporter_name,
      reporter_email,
    } = req.body;

    if (!title || !reporter_name || !reporter_email) {
      return res
        .status(400)
        .json({ error: "Title, reporter name, and email are required" });
    }

    const result = await pool.query(
      `INSERT INTO items 
        (title, description, category, location_found, reporter_name, reporter_email)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [title, description, category, location_found, reporter_name, reporter_email]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH claim an item (update status to claimed)
router.patch("/:id/claim", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `UPDATE items 
       SET status = 'claimed', updated_at = NOW() 
       WHERE id = $1 
       RETURNING *`,
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Item not found" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE an item
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM items WHERE id = $1", [id]);
    res.json({ message: "Item deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
