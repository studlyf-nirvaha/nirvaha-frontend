const express = require("express");
const Hr = require("../models/HR");
const User = require("../models/User");
const { verifyToken, checkRole } = require("../middleware/authMiddleware");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const nodemailer = require("nodemailer");

const router = express.Router();

// Nodemailer transporter
const transporter = nodemailer.createTransport({
  service: "Gmail", // you can replace with other services
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Generate random password
function generatePassword(length = 12) {
  return crypto.randomBytes(length).toString("base64").slice(0, length);
}

// ✅ Public - Get all HRs (with optional search)
router.get("/", async (req, res) => {
  try {
    const search = req.query.search || "";
    const hrs = await Hr.find({
      name: { $regex: search, $options: "i" },
    });
    res.json(hrs);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch HRs" });
  }
});

// ✅ Protected - Add or Update HR
router.post("/", verifyToken, checkRole("admin"), async (req, res) => {
  try {
    const { name, email, department, phone, location, experience, image } = req.body;

    console.log("📥 Incoming request to add/upgrade HR:", email);

    // Check if HR/user already exists
    let existingHr = await Hr.findOne({ email });
    let existingUser = await User.findOne({ email });

    // Case 1: User exists but not HR → upgrade to HR
    if (existingUser && !existingHr) {
      console.log("🔄 Upgrading existing user to HR:", email);

      existingUser.role = "hr";
      existingUser.firstName = name.split(" ")[0];
      existingUser.lastName = name.split(" ").slice(1).join(" ") || "";
      existingUser.department = department;
      existingUser.experience = experience;
      await existingUser.save();

      const newHr = new Hr({
        name,
        email,
        department,
        phone,
        location,
        experience,
        image,
      });
      await newHr.save();

      return res.json({ message: "User upgraded to HR", hr: newHr, user: existingUser });
    }

    // Case 2: Both User & HR exist → update both
    if (existingUser && existingHr) {
      console.log("✏️ Updating existing HR & user:", email);

      existingHr.name = name;
      existingHr.department = department;
      existingHr.experience = experience;
      existingHr.phone = phone;
      existingHr.location = location;
      existingHr.image = image;
      await existingHr.save();

      existingUser.role = "hr";
      existingUser.firstName = name.split(" ")[0];
      existingUser.lastName = name.split(" ").slice(1).join(" ") || "";
      existingUser.department = department;
      existingUser.experience = experience;
      await existingUser.save();

      return res.json({ message: "Existing HR/user updated", hr: existingHr, user: existingUser });
    }

    // Case 3: Brand new HR & user
    console.log("✨ Creating brand new HR:", email);

    const newHr = new Hr({
      name,
      email,
      department,
      experience,
      phone,
      image,
      location,
    });
    await newHr.save();

    // Create user account with random password
    const rawPassword = generatePassword(12);
    const hashedPassword = await bcrypt.hash(rawPassword, 10);

    const newUser = new User({
      role: "hr",
      firstName: name.split(" ")[0],
      lastName: name.split(" ").slice(1).join(" ") || "",
      email,
      password: hashedPassword,
      department,
      phone,
      experience,
      location,
    });
    await newUser.save();

    // Send email with credentials
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Your HR Account Credentials",
      html: `
        <h3>Hello ${name},</h3>
        <p>Your HR account has been created in our system.</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Password:</strong> ${rawPassword}</p>
        <p>Please login and change your password immediately.</p>
      `,
    });

    return res.status(201).json({
      message: "HR added, user created, and email sent successfully",
      hr: newHr,
    });
  } catch (err) {
    console.error("❌ Error in HR creation:", err);
    res.status(400).json({ message: err.message });
  }
});

// ✅ Protected - Update HR by ID
router.put("/:id", verifyToken, checkRole("admin"), async (req, res) => {
  try {
    const updatedHr = await Hr.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(updatedHr);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ✅ Protected - Delete HR by ID
router.delete("/:id", verifyToken, checkRole("admin"), async (req, res) => {
  try {
    await Hr.findByIdAndDelete(req.params.id);
    res.json({ message: "HR deleted" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
