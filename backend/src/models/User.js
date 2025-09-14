const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String }, // Optional for Google users
    phone: { type: String },
    gender: { type: String },
    image: { type: String, default: "" },
    googleId: { type: String, unique: true }, // For Google users
  },
  { timestamps: true }
);

userSchema.pre("save", async function (next) {
  if (this.isModified("password") && this.password) {
    this.password = await bcrypt.hash(this.password, 10);
  }
  next();
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  return this.password ? await bcrypt.compare(enteredPassword, this.password) : false;
};

module.exports = mongoose.model("User", userSchema);