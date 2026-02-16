
const express = require("express");
const multer = require("multer");
const Product = require("../models/Product");
const path = require("path");
const fs = require("fs");

const router = express.Router();

// Create upload folders
["uploads", "uploads/images", "uploads/videos"].forEach((dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir);
});

// Multer Storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.mimetype.startsWith("video")) {
      cb(null, "uploads/videos");
    } else {
      cb(null, "uploads/images");
    }
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// ================= ADD PRODUCT =================
router.post(
  "/add",
  upload.fields([
    { name: "images", maxCount: 20 },
    { name: "video", maxCount: 1 }
  ]),
  async (req, res) => {
    try {
      const {
        name,
        description,
        price,
        duration,
        type,
        categories,
        previewLink
      } = req.body;

      if (!name || !type) {
        return res.status(400).json({ message: "Name & Type required" });
      }

      const images = req.files["images"]?.map(
        (file) => `/uploads/images/${file.filename}`
      );

      const video = req.files["video"]
        ? `/uploads/videos/${req.files["video"][0].filename}`
        : null;

      const product = await Product.create({
        name,
        description,
        price,
        duration,
        type,
        categories: JSON.parse(categories),
        previewLink,
        images,
        video
      });

      res.status(201).json({
        message: "Product Added Successfully ✅",
        product
      });

    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Product upload failed ❌" });
    }
  }
);

// ================= GET ALL PRODUCTS =================
router.get("/", async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.json(products);
});

// ================= GET SPECIAL PRODUCTS ONLY =================
router.get("/special", async (req, res) => {
  try {
    const products = await Product.find({ type: "special" }).sort({
      createdAt: -1,
    });

    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
