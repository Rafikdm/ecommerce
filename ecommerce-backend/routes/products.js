const express = require("express");
const router = express.Router();
const pool = require("../db");
const multer = require("multer");
const path = require("path");

// Configuration multer
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// GET /products -> avec pagination, recherche, filtres
router.get("/", async (req, res) => {
  try {
    let { page, limit, search, minPrice, maxPrice, sortBy, order } = req.query;

    page = parseInt(page) || 1;
    limit = parseInt(limit) || 10;
    const offset = (page - 1) * limit;

    let query = "SELECT * FROM products WHERE 1=1";
    const params = [];

    if (search) {
      params.push(`%${search}%`);
      query += ` AND name ILIKE $${params.length}`;
    }
    if (minPrice) {
      params.push(minPrice);
      query += ` AND price >= $${params.length}`;
    }
    if (maxPrice) {
      params.push(maxPrice);
      query += ` AND price <= $${params.length}`;
    }

    if (sortBy) {
      const validSort = ["name", "price", "id"];
      const validOrder = ["asc", "desc"];
      if (validSort.includes(sortBy.toLowerCase())) {
        order = validOrder.includes(order?.toLowerCase()) ? order : "asc";
        query += ` ORDER BY ${sortBy} ${order.toUpperCase()}`;
      }
    } else {
      query += " ORDER BY id DESC";
    }

    query += ` LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
    params.push(limit, offset);

    const result = await pool.query(query, params);
    const countQuery = await pool.query("SELECT COUNT(*) FROM products");
    const total = parseInt(countQuery.rows[0].count);

    res.json({
      products: result.rows,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Erreur serveur");
  }
});

// POST /products -> ajouter produit avec image
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { name, price } = req.body;
    if (!name || !price || !req.file) {
      return res.status(400).json({ message: "Tous les champs sont requis" });
    }

    const imageUrl = `http://localhost:5000/uploads/${req.file.filename}`;
    const result = await pool.query(
      "INSERT INTO products (name, price, image) VALUES ($1, $2, $3) RETURNING *",
      [name, price, imageUrl]
    );

    res
      .status(201)
      .json({ message: "Produit ajouté avec succès", product: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).send("Erreur serveur");
  }
});

module.exports = router;
