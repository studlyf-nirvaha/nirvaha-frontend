const express = require("express");
const Companion = require("../models/Companion");
const { verifyToken, checkRole } = require("../middleware/authMiddleware");

const router = express.Router();

// ✅ Get all companions (publicly visible)
router.get("/", async (req, res) => {
  try {
    const search = req.query.search || "";
    const companions = await Companion.find({
      name: { $regex: search, $options: "i" },
    });
    res.json(companions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ Add new companion (admin only)
router.post("/", verifyToken, checkRole("admin"), async (req, res) => {
  try {
    const { name, gender, experience, availability, description, image, specialization, whatsapp, location, rating } = req.body;
    try {
      const companion = new Companion({
        name,
        gender,
        experience,
        availability,
        description,
        image,
        specialization,
        whatsapp,
        location,
        rating,
      });
      await companion.save();
      res.status(201).json(companion);
    } catch (err) {
      res.status(500).json({ error: "Failed to add companion" });
    }
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ✅ Update companion (admin only)
router.put("/:id", verifyToken, checkRole("admin"), async (req, res) => {
  try {
    const { name, gender, experience, availability, description, image, specialization, whatsapp, location, rating } = req.body;
    try {
      const companion = await Companion.findByIdAndUpdate(
        req.params.id,
        {
          name,
          gender,
          experience,
          availability,
          description,
          image,
          specialization,
          whatsapp,
          location,
          rating,
        },
        { new: true }
      );
      res.json(companion);
    } catch (err) {
      res.status(500).json({ error: "Failed to update companion" });
    }
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ✅ Delete companion (admin only)
router.delete("/:id", verifyToken, checkRole("admin"), async (req, res) => {
  try {
    await Companion.findByIdAndDelete(req.params.id);
    res.json({ message: "Companion deleted" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
