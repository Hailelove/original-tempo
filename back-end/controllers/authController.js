const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const Student = require("../models/Student");
const Admin = require("../models/Admin");

// Generate Token
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

// STUDENT REGISTER
exports.registerStudent = async (req, res) => {
  try {
    const { studentId, fullName, grandfatherName, graduationYear, password } =
      req.body;

    // Check existing student
    const studentExists = await Student.findOne({ studentId });

    if (studentExists) {
      return res.status(400).json({
        message: "Student already exists",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create student
    const student = await Student.create({
      studentId,
      fullName,
      grandfatherName,
      graduationYear,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "Student registered successfully",
      token: generateToken(student._id, student.role),
      student,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// STUDENT LOGIN
exports.loginStudent = async (req, res) => {
  try {
    const { studentId, password } = req.body;

    const student = await Student.findOne({ studentId });

    if (!student) {
      return res.status(400).json({
        message: "Student not found",
      });
    }

    const isMatch = await bcrypt.compare(password, student.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    res.status(200).json({
      message: "Login successful",
      token: generateToken(student._id, student.role),
      student,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
