const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};

// User Schema (same as in your User.js model)
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, required: true },
  documents: { type: String },
}, { timestamps: true });

const User = mongoose.model("User", userSchema);

// Function to update user role
const updateUserRole = async (email, newRole) => {
  try {
    // Find user by email
    const user = await User.findOne({ email });
    
    if (!user) {
      console.log(`❌ User with email "${email}" not found`);
      return;
    }

    console.log(`📧 Found user: ${user.email}`);
    console.log(`👤 Current role: ${user.role}`);
    console.log(`🔄 Updating role to: ${newRole}`);

    // Update the role
    user.role = newRole;
    await user.save();

    console.log(`✅ Successfully updated role for ${email} to ${newRole}`);
  } catch (error) {
    console.error("❌ Error updating user role:", error.message);
  }
};

// Main function
const main = async () => {
  await connectDB();

  // Get email and new role from command line arguments
  const email = process.argv[2];
  const newRole = process.argv[3];

  if (!email || !newRole) {
    console.log("Usage: node updateUserRole.js <email> <new_role>");
    console.log("Example: node updateUserRole.js user@example.com admin");
    console.log("Valid roles: user, hr, doctor, admin");
    process.exit(1);
  }

  const validRoles = ["user", "hr", "doctor", "admin"];
  if (!validRoles.includes(newRole)) {
    console.log("❌ Invalid role. Valid roles are:", validRoles.join(", "));
    process.exit(1);
  }

  await updateUserRole(email, newRole);
  
  // Close database connection
  await mongoose.connection.close();
  console.log("Database connection closed");
};

main().catch(console.error); 