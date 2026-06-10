const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    studentId: {
      type: String,
      required: true,
      unique: true,
    },

    firstName: {
      type: String,
      required: true,
    },

    middleName: {
      type: String,
      required: true,
    },

    lastName: {
      type: String,
      required: true,
    },

    email: {
      type: String,
    },

    phone: {
      type: String,
    },

    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
    },

    college: {
      type: String,
    },

    graduationYear: {
      type: String,
    },

    password: {
      type: String,
      required: true,
    },

    photo: {
      type: String,
    },

    status: {
      type: String,
      enum: ["active", "graduated", "blocked"],
      default: "graduated",
    },

    role: {
      type: String,
      default: "student",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Student", studentSchema);
