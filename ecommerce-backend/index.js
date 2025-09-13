require('dotenv').config();
const express = require("express");
const cors = require("cors");
const pool = require("./db");
const multer = require("multer");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

// Dossier statique pour servir les images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Configuration multer pour upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname)); // ex: 1694189765432.jpg
  },
});

const upload = multer({ storage });

// Test route
app.get("/", (req, res) => {
  res.send("Backend OK 🚀");
});

// Auth routes
const authRouter = require("./routes/auth");
app.use("/auth", authRouter);

// Récupérer tous les produits (avec filtre par catégorie)
app.get("/products", async (req, res) => {
  try {
    const { category } = req.query; 

    let result;
    if (category && category !== "all") {
      result = await pool.query("SELECT * FROM products WHERE category = $1", [category]);
    } else {
      result = await pool.query("SELECT * FROM products");
    }

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Erreur serveur");
  }
});

//  (upload d'image)
app.post("/products", upload.single("image"), async (req, res) => {
  try {
    const { name, price, category } = req.body;

    if (!name || !price || !req.file || !category) {
      return res.status(400).json({ message: "Tous les champs sont requis (nom, prix, image, catégorie)" });
    }

    const imageUrl = `http://localhost:5000/uploads/${req.file.filename}`;

    const result = await pool.query(
      "INSERT INTO products (name, price, image, category) VALUES ($1, $2, $3, $4) RETURNING *",
      [name, price, imageUrl, category]
    );

    res.status(201).json({ message: "Produit ajouté avec succès", product: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).send("Erreur serveur");
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
