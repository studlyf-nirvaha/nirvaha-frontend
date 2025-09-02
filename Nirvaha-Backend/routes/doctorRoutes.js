const express = require("express");
const Doctor = require("../models/Doctor");
const User = require("../models/User");
const { verifyToken, checkRole } = require("../middleware/authMiddleware");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const nodemailer = require("nodemailer");

const router = express.Router();

// Nodemailer transporter
const transporter = nodemailer.createTransport({
  service: "Gmail", // or another service
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Generate random password
function generatePassword(length = 12) {
  return crypto.randomBytes(length).toString("base64").slice(0, length);
}

// ✅ Public - Get all doctors (with optional search)
router.get("/", async (req, res) => {
  try {
    const search = req.query.search || "";
    const doctors = await Doctor.find({
      name: { $regex: search, $options: "i" },
    });
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch doctors" });
  }
});

// ✅ Protected - Add doctor
router.post("/", verifyToken, checkRole("admin"), async (req, res) => {
  try {
    const { name, email, specialization, experience, description, image } = req.body;

    console.log("📥 Incoming request to add/upgrade doctor", email);

    // Check if doctor/user already exists
    let existingDoctor = await Doctor.findOne({ email });
    let existingUser = await User.findOne({ email });

    // Case 1: User already exists, but not as doctor
    if (existingUser && !existingDoctor) {
      console.log("🔄 Upgrading existing user to doctor:", email);

      // Update user role and details
      existingUser.role = "doctor";
      existingUser.firstName = name.split(" ")[0];
      existingUser.lastName = name.split(" ").slice(1).join(" ") || "";
      existingUser.specialization = specialization;
      existingUser.experience = experience;
      await existingUser.save();

      // Create doctor record (linked to user)
      const doctor = new Doctor({
        name,
        email,
        specialization,
        experience,
        description,
        image,
        weeklyAvailability: [],
        dateSpecificAvailability: []
      });
      await doctor.save();

      return res.json({ message: "User upgraded to doctor", doctor, user: existingUser });
    }

    // Case 2: User & Doctor both exist → update them instead of rejecting
    if (existingUser && existingDoctor) {
      console.log("✏️ Updating existing doctor & user:", email);

      // Update doctor
      existingDoctor.name = name;
      existingDoctor.specialization = specialization;
      existingDoctor.experience = experience;
      existingDoctor.description = description;
      existingDoctor.image = image;
      await existingDoctor.save();

      // Update user
      existingUser.role = "doctor";
      existingUser.firstName = name.split(" ")[0];
      existingUser.lastName = name.split(" ").slice(1).join(" ") || "";
      existingUser.specialization = specialization;
      existingUser.experience = experience;
      await existingUser.save();

      return res.json({ message: "Existing doctor/user updated", doctor: existingDoctor, user: existingUser });
    }

    // Case 3: New doctor (no existing user/doctor)
    console.log("✨ Creating brand new doctor:", email);

    const doctor = new Doctor({
      name,
      email,
      specialization,
      experience,
      description,
      image,
      weeklyAvailability: [],
      dateSpecificAvailability: []
    });
    await doctor.save();

    // Generate password and hash for new user
    const rawPassword = generatePassword(12);
    const hashedPassword = await bcrypt.hash(rawPassword, 10);

    const user = new User({
      role: "doctor",
      firstName: name.split(" ")[0],
      lastName: name.split(" ").slice(1).join(" ") || "",
      email,
      password: hashedPassword,
      specialization,
      experience,
      timings: []
    });
    await user.save();

    // Send email only for brand new doctor
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Your Doctor Account Credentials",
      html: `
        <h3>Hello ${name},</h3>
        <p>Your doctor account has been created in our system.</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Password:</strong> ${rawPassword}</p>
        <p>Please login and change your password immediately.</p>
      `,
    };
    await transporter.sendMail(mailOptions);

    return res.status(201).json({
      message: "Doctor added, user created, and email sent successfully",
      doctor,
    });

  } catch (err) {
    console.error("❌ Error in doctor creation:", err);
    res.status(400).json({ message: err.message });
  }
});
// ✅ Public/Protected - Get a doctor's availability by ID
router.get("/:id/availability", verifyToken, async (req, res) => {
  try {
    const doctorId = req.params.id;
    const doctor = await Doctor.findById(doctorId, "weeklyAvailability dateSpecificAvailability");
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });

    res.json({
      weeklyAvailability: doctor.weeklyAvailability,
      dateSpecificAvailability: doctor.dateSpecificAvailability
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch availability" });
  }
});
// Update weekly availability
router.put("/:id/availability", verifyToken, checkRole("doctor"), async (req, res) => {
  try {
    const doctorId = req.params.id;
    const { weekly, dateSpecific } = req.body; // weekly and date-specific arrays

    const doctor = await Doctor.findById(doctorId);
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });

    doctor.weeklyAvailability = weekly;
    doctor.dateSpecificAvailability = dateSpecific;

    await doctor.save();
    res.json({ message: "Availability updated", doctor });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to update availability" });
  }
});


// ✅ Protected - Update doctor
router.put("/:id", verifyToken, checkRole("admin"), async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(doctor);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ✅ Protected - Delete doctor
router.delete("/:id", verifyToken, checkRole("admin"), async (req, res) => {
  try {
    await Doctor.findByIdAndDelete(req.params.id);
    res.json({ message: "Doctor deleted" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
