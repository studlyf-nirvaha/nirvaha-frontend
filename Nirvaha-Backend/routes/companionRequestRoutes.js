const express = require("express");
const CompanionRequest = require("../models/CompanionRequest");
const Companion = require("../models/Companion");
const { verifyToken, checkRole } = require("../middleware/authMiddleware");

const router = express.Router();

// User submits a companion registration request
router.post("/", async (req, res) => {
  try {
    const request = new CompanionRequest(req.body);
    await request.save();
    res.json(request);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Admin: get all requests
router.get("/", verifyToken, checkRole("admin"), async (req, res) => {
  try {
    const requests = await CompanionRequest.find();
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: review a request (see details)
router.get("/:id", verifyToken, checkRole("admin"), async (req, res) => {
  try {
    const request = await CompanionRequest.findById(req.params.id);
    res.json(request);
  } catch (err) {
    res.status(404).json({ message: "Request not found" });
  }
});

// Admin: accept a request
router.post("/:id/accept", verifyToken, checkRole("admin"), async (req, res) => {
  try {
    const request = await CompanionRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ message: "Request not found" });
    request.status = "accepted";
    request.reviewedBy = req.user.email;
    request.reviewedAt = new Date();
    await request.save();
    // Create Companion from request
    const companion = new Companion({
      name: request.name,
      gender: request.gender,
      specialization: request.specialization,
      availability: request.availability,
      description: request.description,
      image: request.image,
      whatsapp: request.whatsapp, // Assuming email is used for WhatsApp contact
      rating: 4
    });
    await companion.save();
    await CompanionRequest.findByIdAndDelete(req.params.id);
    res.json({ companion });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Admin: reject a request
router.post("/:id/reject", verifyToken, checkRole("admin"), async (req, res) => {
  try {
    const request = await CompanionRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ message: "Request not found" });
    request.status = "rejected";
    request.reviewedBy = req.user.email;
    request.reviewedAt = new Date();
    await request.save();
    res.json(request);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
