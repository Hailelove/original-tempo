const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema(
  {
    fullName: String,

    email: {
      type: String,
      unique: true,
    },

    password: String,

    role: {
      type: String,

      enum: ["super_admin", "registrar", "finance"],

      default: "registrar",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Admin", adminSchema);
