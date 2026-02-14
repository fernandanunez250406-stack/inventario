const express = require("express");
const router = express.Router();

const auth = require("./middleware");
const role = require("./permisos");
const Product = require("./product.model");


// VER TODOS (user + admin)
router.get("/", auth, async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// VER POR ID (user + admin)
router.get("/:id", auth, async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.json(product);
});

// CREAR (solo admin)
router.post("/", auth, role("admin"), async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.json(product);
});

// ACTUALIZAR
router.put("/:id", auth, async (req, res) => {
  let updateData = {};

  if (req.user.role === "admin") {
    updateData = req.body; // admin puede todo
  } else if (req.user.role === "user") {
    if (req.body.stock === undefined) {
      return res.status(403).json({
        message: "User solo puede modificar stock"
      });
    }
    updateData.stock = req.body.stock;
  }

  const product = await Product.findByIdAndUpdate(
    req.params.id,
    updateData,
    { new: true }
  );

  res.json(product);
});

// ELIMINAR (solo admin)
router.delete("/:id", auth, role("admin"), async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Producto eliminado" });
});

module.exports = router;
