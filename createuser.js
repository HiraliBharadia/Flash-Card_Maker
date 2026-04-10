const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config(); // ✅ load .env

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ DB Error:", err));

// ✅ Updated User Schema (matches server.js)
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },       // ✅ added
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["user", "admin"], default: "user" }, // ✅ added
}, { timestamps: true });

const User = mongoose.model("User", userSchema);

// ✅ Create New User
const createUser = async () => {
  try {
    // Delete existing users first
    await User.deleteMany({});
    console.log("🗑️ Old users deleted");

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("123456", salt);

    // Create user
    const user = new User({
      name: "Test User",         // ✅ added
      email: "test@gmail.com",
      password: hashedPassword,
      role: "user",              // ✅ added (change to "admin" if needed)
    });

    await user.save();
    console.log("✅ User created successfully!");
    console.log("📧 Email: test@gmail.com");
    console.log("🔑 Password: 123456");
    console.log("👤 Role: user");

    mongoose.connection.close();
  } catch (err) {
    console.log("❌ Error:", err);
  }
};

createUser();